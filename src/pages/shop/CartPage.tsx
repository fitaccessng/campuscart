import { useMemo, useState, useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

import { api } from "@/api/client";
import { useInitPayment } from "@/features/payments/hooks";
import { useVendorBySlug } from "@/features/vendors/hooks";
import { EmptyState, ErrorState, LoadingState, PublicBottomNav } from "@/components";
import { formatCurrency, getThemeById, storeThemes } from "@/data/mvp";
import { cartTotal, getCart, removeFromCart, updateCartQuantity } from "@/lib/cart";
import { buildWhatsAppCheckoutLink } from "@/lib/whatsappCheckout";
import { useAuthStore } from "@/store/auth";

type PublicOrder = {
  id: string;
  status: string;
  total_amount: number;
};

export default function CartPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { data: vendor, isLoading, isError } = useVendorBySlug(slug);
  const [cart, setCart] = useState(getCart(slug));
  const [customerNote, setCustomerNote] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [isCreating, setIsCreating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const initPayment = useInitPayment();
  const accessToken = useAuthStore((state) => state.accessToken);
  const theme = getThemeById(vendor?.theme_id ?? storeThemes[0].id);

  useEffect(() => {
    const sync = () => setCart(getCart(slug));
    sync();
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, [slug]);

  const storeCart = useMemo(
    () => cart.filter((item) => !slug || item.vendorSlug === slug),
    [cart, slug],
  );

  const subtotal = cartTotal(storeCart);
  const firstItem = storeCart[0];
  const whatsappLink = useMemo(() => {
    if (!vendor?.whatsapp_number) return "#";
    return buildWhatsAppCheckoutLink({
      storeName: vendor?.store_name ?? "Store",
      phoneNumber: vendor.whatsapp_number,
      items: storeCart,
      customerName: customerName || undefined,
      deliveryAddress: deliveryAddress || undefined,
      customerNote,
    });
  }, [customerName, customerNote, deliveryAddress, storeCart, vendor?.store_name, vendor?.whatsapp_number]);

  const createWebsiteOrder = async () => {
    if (!accessToken) {
      navigate("/login", { state: { from: slug ? `/shop/${slug}/cart` : "/checkout" } });
      return;
    }
    if (!storeCart.length || !vendor) return;
    setIsCreating(true);
    setError(null);
    try {
      const response = await api.post<PublicOrder>("/orders", {
        items: storeCart.map((item) => ({ product_id: item.productId, quantity: item.quantity })),
        customer_note: customerNote || undefined,
      });
      const paymentResponse = await initPayment.mutateAsync(response.data.id);
      if (paymentResponse.authorization_url) {
        window.open(paymentResponse.authorization_url, "_blank", "noreferrer");
      } else {
        navigate(`/track-order?orderId=${response.data.id}`);
      }
      storeCart.forEach((item) => removeFromCart(item.productId, slug));
      setCart(getCart(slug));
    } catch (createError) {
      setError(createError instanceof Error ? createError.message : "Unable to continue on the website.");
    } finally {
      setIsCreating(false);
    }
  };

  if (isLoading) return <LoadingState message="Loading cart..." />;
  if (isError) return <ErrorState message="Unable to load this store." />;
  if (!vendor) return <EmptyState title="Store not found" description="Check the store link and try again." />;
  if (!storeCart.length) {
    return (
      <div className="space-y-6 pb-28">
        <section className="panel" style={{ background: theme.background, color: theme.text, borderColor: theme.border }}>
          <p className="section-kicker" style={{ color: theme.muted }}>Your cart</p>
          <h1 className="section-title">No items added yet</h1>
          <p className="section-copy" style={{ color: theme.muted }}>
            Add products from the store page and come back here to choose WhatsApp or website payment.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link to={`/shop/${slug}`} className="primary-button">Browse products</Link>
            <Link to={`/shop/${slug}/orders`} className="secondary-button">Order history</Link>
          </div>
        </section>
        <PublicBottomNav slug={slug} active="cart" accent={theme.accent} />
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-28">
      <section className="panel overflow-hidden" style={{ background: theme.background, color: theme.text, borderColor: theme.border }}>
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="section-kicker" style={{ color: theme.muted }}>Cart</p>
            <h1 className="section-title">Checkout options</h1>
            <p className="section-copy" style={{ color: theme.muted }}>
              Choose whether to continue through WhatsApp or finish on the website.
            </p>
          </div>
          <span className="chip" style={{ background: theme.surface }}>{storeCart.length} items</span>
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="space-y-3">
            {storeCart.map((item) => (
              <article key={item.productId} className="rounded-[24px] border p-4" style={{ background: theme.surface, borderColor: theme.border }}>
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <div className="text-lg font-semibold">{item.title}</div>
                    <div className="mt-1 text-sm" style={{ color: theme.muted }}>{formatCurrency(item.price)}</div>
                  </div>
                  <button type="button" className="ghost-button" onClick={() => { removeFromCart(item.productId, slug); setCart(getCart(slug)); }}>
                    Remove
                  </button>
                </div>
                <div className="mt-3 flex items-center justify-between gap-3">
                  <div className="text-sm" style={{ color: theme.muted }}>Quantity</div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      className="secondary-button h-10 w-10 p-0"
                      onClick={() => {
                        updateCartQuantity(item.productId, Math.max(1, item.quantity - 1), slug);
                        setCart(getCart(slug));
                      }}
                    >
                      -
                    </button>
                    <div className="w-10 text-center font-bold">{item.quantity}</div>
                    <button
                      type="button"
                      className="secondary-button h-10 w-10 p-0"
                      onClick={() => {
                        updateCartQuantity(item.productId, item.quantity + 1, slug);
                        setCart(getCart(slug));
                      }}
                    >
                      +
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="space-y-4">
            <div className="rounded-[28px] border p-5" style={{ background: theme.surface, borderColor: theme.border }}>
              <div className="text-xs uppercase tracking-[0.24em]" style={{ color: theme.muted }}>Summary</div>
              <div className="mt-2 text-3xl font-semibold">{formatCurrency(subtotal)}</div>
              <div className="mt-2 text-sm" style={{ color: theme.muted }}>
                {vendor?.store_name ?? "Store"} · {vendor?.whatsapp_number ? "WhatsApp ready" : "Website checkout only"}
              </div>
              <label className="field-label mt-5 block">Customer note</label>
              <textarea
                className="input-field mt-2 min-h-[110px]"
                value={customerNote}
                onChange={(event) => setCustomerNote(event.target.value)}
                placeholder="Delivery preference, color choice, or any special note..."
              />

              <label className="field-label mt-5 block">Customer name</label>
              <input
                className="input-field mt-2"
                value={customerName}
                onChange={(event) => setCustomerName(event.target.value)}
                placeholder="Your name"
              />

              <label className="field-label mt-5 block">Delivery address</label>
              <textarea
                className="input-field mt-2 min-h-[110px]"
                value={deliveryAddress}
                onChange={(event) => setDeliveryAddress(event.target.value)}
                placeholder="Street, hostel, block, and nearest landmark"
              />
            </div>

            {error ? <ErrorState message={error} /> : null}

            <div className="grid gap-3">
              <a href={whatsappLink} target="_blank" rel="noreferrer" className="primary-button">
                Continue on WhatsApp
              </a>
              <button type="button" className="secondary-button" onClick={createWebsiteOrder} disabled={isCreating || initPayment.isPending}>
                {isCreating || initPayment.isPending ? "Processing..." : "Continue on website"}
              </button>
            </div>
          </div>
        </div>
      </section>

      <PublicBottomNav slug={slug} active="cart" accent={theme.accent} />
    </div>
  );
}
