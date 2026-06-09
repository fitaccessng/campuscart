import { useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

import { api } from "@/api/client";
import { EmptyState, ErrorState, LoadingState, StorefrontShell } from "@/components";
import { useInitPayment } from "@/features/payments/hooks";
import { useVendorBySlug } from "@/features/vendors/hooks";
import { formatCurrency, getThemeById, storeThemes } from "@/data/mvp";
import { clearCart } from "@/lib/cart";
import { buildWhatsAppCheckoutLink } from "@/lib/whatsappCheckout";
import { useAuthStore } from "@/store/auth";
import { getStorefrontJourneyTone } from "./journeyTone";

import { getStoreSlug, useStoreCart } from "./shared";

type PublicOrder = {
  id: string;
  status: string;
  total_amount: number;
};

export default function StorePaymentPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { data: vendor, isLoading, isError } = useVendorBySlug(slug);
  const { storeCart, setCart } = useStoreCart(slug);
  const store = vendor as any;
  const accessToken = useAuthStore((state) => state.accessToken);
  const initPayment = useInitPayment();
  const [customerName, setCustomerName] = useState("");
  const [contact, setContact] = useState("");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [customerNote, setCustomerNote] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"card" | "transfer" | "whatsapp">("card");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const theme = getThemeById(store?.theme_id ?? storeThemes[0].id);
  const tone = getStorefrontJourneyTone("payment", store?.selectedTemplate ?? store?.template_id ?? "asos-marketplace");
  const storeSlug = getStoreSlug(store, slug ?? "");
  const subtotal = useMemo(() => storeCart.reduce((sum, item) => sum + item.price * item.quantity, 0), [storeCart]);
  const whatsappLink = useMemo(() => {
    if (!store?.whatsapp_number) return "#";
    return buildWhatsAppCheckoutLink({
      storeName: store?.store_name ?? "Store",
      phoneNumber: store.whatsapp_number,
      items: storeCart,
      customerName,
      deliveryAddress,
      customerNote: [
        customerNote,
        contact ? `Contact: ${contact}` : "",
        paymentMethod ? `Preferred payment: ${paymentMethod}` : "",
      ]
        .filter(Boolean)
        .join(" | "),
    });
  }, [contact, customerName, customerNote, deliveryAddress, paymentMethod, store?.store_name, store?.whatsapp_number, storeCart]);

  const createOrderAndPay = async () => {
    if (!accessToken) {
      navigate(`/store/${storeSlug}/account?tab=login&from=/store/${storeSlug}/payment`);
      return;
    }
    if (!storeCart.length || !vendor) return;
    setIsSubmitting(true);
    setError(null);

    try {
      const response = await api.post<PublicOrder>("/orders", {
        items: storeCart.map((item) => ({ product_id: item.productId, quantity: item.quantity })),
        customer_note: [
          customerNote,
          customerName ? `Customer: ${customerName}` : "",
          contact ? `Contact: ${contact}` : "",
          paymentMethod ? `Payment preference: ${paymentMethod}` : "",
        ]
          .filter(Boolean)
          .join("\n"),
      });

      const paymentResponse = await initPayment.mutateAsync(response.data.id);
      if (paymentResponse.authorization_url) {
        window.open(paymentResponse.authorization_url, "_blank", "noreferrer");
      } else {
        navigate(`/track-order?orderId=${response.data.id}`);
      }

      clearCart(slug);
      setCart([]);
    } catch (mutationError) {
      setError(mutationError instanceof Error ? mutationError.message : "Unable to start payment.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) return <LoadingState message="Loading payment..." />;
  if (isError) return <ErrorState message="Unable to load the store payment page." />;
  if (!vendor) return <EmptyState title="Store not found" description="The selected storefront could not be loaded." />;
  if (!storeCart.length) {
    return (
      <StorefrontShell
        vendor={store}
        slug={storeSlug}
        theme={theme}
        tone={tone}
        showHero={false}
        showBottomNav
        activeNav="products"
        title={store?.store_name ?? "Store"}
        description={tone.copy}
      >
        <section className={`px-0 pb-4 pt-1 ${tone.heroClass}`}>
          <p className={`text-[10px] font-black uppercase tracking-[0.24em] ${tone.mode === "dense" ? "text-slate-500" : "text-white/80"}`}>
            {tone.eyebrow}
          </p>
          <h1 className={`mt-2 text-3xl font-black ${theme.headlineFont}`} style={{ fontFamily: theme.headlineFontFamily }}>
            {tone.title}
          </h1>
          <p className={`mt-2 text-sm leading-7 ${tone.mode === "dense" ? "text-slate-700" : "text-white/80"}`}>
            {tone.copy}
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link to={`/store/${storeSlug}/products`} className="rounded-full px-5 py-3 text-sm font-black text-white" style={{ backgroundColor: theme.accent }}>
              Browse products
            </Link>
            <Link to={`/store/${storeSlug}/cart`} className="rounded-full border px-5 py-3 text-sm font-black" style={{ borderColor: theme.border }}>
              Open cart
            </Link>
          </div>
        </section>
      </StorefrontShell>
    );
  }

  return (
    <StorefrontShell
      vendor={store}
      slug={storeSlug}
      theme={theme}
      tone={tone}
      showHero={false}
      showBottomNav
      activeNav="products"
      title={store?.store_name ?? "Store"}
      description={tone.copy}
    >
      <section className={`px-0 pb-4 pt-1 ${tone.heroClass}`}>
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl">
            <p className={`text-[10px] font-black uppercase tracking-[0.24em] ${tone.mode === "dense" ? "text-slate-500" : "text-white/80"}`}>
              {tone.eyebrow}
            </p>
            <h1 className={`mt-2 text-3xl font-black ${theme.headlineFont}`} style={{ fontFamily: theme.headlineFontFamily }}>
              {tone.title}
            </h1>
            <p className={`mt-2 text-sm leading-7 ${tone.mode === "dense" ? "text-slate-700" : "text-white/80"}`}>
              {tone.copy}
            </p>
          </div>
          <span className="rounded-full border px-3 py-2 text-[10px] font-black uppercase tracking-[0.22em]" style={{ borderColor: theme.border, color: theme.muted }}>
            {storeCart.length} items
          </span>
        </div>
      </section>

      <section className={`grid gap-4 pb-28 pt-4 ${tone.gridClass}`}>
          <div className="space-y-4">
            <div className={tone.panelClass} style={{ borderColor: theme.border, backgroundColor: theme.surface }}>
              <div className="text-[10px] font-black uppercase tracking-[0.24em]" style={{ color: theme.muted }}>
                Payment method
              </div>
              <div className={`mt-3 ${tone.methodGridClass}`}>
                {[
                  { value: "card", label: "Paystack card" },
                  { value: "transfer", label: "Bank transfer" },
                  { value: "whatsapp", label: "WhatsApp" },
                ].map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    className="rounded-[18px] border px-4 py-3 text-sm font-black"
                    style={{
                      borderColor: paymentMethod === option.value ? theme.accent : theme.border,
                      backgroundColor: paymentMethod === option.value ? `${theme.accent}14` : theme.surface,
                      color: paymentMethod === option.value ? theme.accent : theme.text,
                    }}
                    onClick={() => setPaymentMethod(option.value as typeof paymentMethod)}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            <div className={tone.panelClass} style={{ borderColor: theme.border, backgroundColor: theme.surface }}>
              <div className="text-[10px] font-black uppercase tracking-[0.24em]" style={{ color: theme.muted }}>
                Checkout details
              </div>
              <div className={tone.mode === "compact" ? "mt-4 grid gap-4" : "mt-4 grid gap-4 sm:grid-cols-2"}>
                <div>
                  <label className="text-xs font-black uppercase tracking-[0.22em]" style={{ color: theme.muted }}>
                    Customer name
                  </label>
                  <input
                    className="mt-2 w-full rounded-[18px] border bg-white px-4 py-3 text-sm outline-none"
                    style={{ borderColor: theme.border }}
                    value={customerName}
                    onChange={(event) => setCustomerName(event.target.value)}
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="text-xs font-black uppercase tracking-[0.22em]" style={{ color: theme.muted }}>
                    Contact
                  </label>
                  <input
                    className="mt-2 w-full rounded-[18px] border bg-white px-4 py-3 text-sm outline-none"
                    style={{ borderColor: theme.border }}
                    value={contact}
                    onChange={(event) => setContact(event.target.value)}
                    placeholder="Phone number or email"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label className="text-xs font-black uppercase tracking-[0.22em]" style={{ color: theme.muted }}>
                  Note
                </label>
                <textarea
                  className="mt-2 min-h-[120px] w-full rounded-[20px] border bg-white px-4 py-3 text-sm outline-none"
                  style={{ borderColor: theme.border }}
                  value={customerNote}
                  onChange={(event) => setCustomerNote(event.target.value)}
                  placeholder="Delivery time, colors, or any special request..."
                />
              </div>

              <div className="mt-4">
                <label className="text-xs font-black uppercase tracking-[0.22em]" style={{ color: theme.muted }}>
                  Delivery address
                </label>
                <textarea
                  className="mt-2 min-h-[120px] w-full rounded-[20px] border bg-white px-4 py-3 text-sm outline-none"
                  style={{ borderColor: theme.border }}
                  value={deliveryAddress}
                  onChange={(event) => setDeliveryAddress(event.target.value)}
                  placeholder="Street, hostel, block, and nearest landmark"
                />
              </div>
            </div>

            {error ? <div className="rounded-[20px] border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</div> : null}

            <div className={tone.actionStackClass}>
              <button
                type="button"
                className="rounded-full px-5 py-3 text-sm font-black text-white"
                style={{ backgroundColor: theme.accent }}
                onClick={createOrderAndPay}
                disabled={isSubmitting || initPayment.isPending}
              >
                {isSubmitting || initPayment.isPending ? "Starting payment..." : "Pay now"}
              </button>
                {store.whatsapp_number ? (
                  <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border px-5 py-3 text-sm font-black"
                  style={{ borderColor: theme.border }}
                >
                  Continue on WhatsApp
                </a>
              ) : null}
            </div>
          </div>

          <aside className={tone.railClass}>
            <div className={tone.summaryClass} style={{ borderColor: theme.border, backgroundColor: theme.surface }}>
              <div className="text-[10px] font-black uppercase tracking-[0.24em]" style={{ color: theme.muted }}>
                Order summary
              </div>
              <div className="mt-2 text-3xl font-black font-mono" style={{ color: theme.accent }}>
                {formatCurrency(subtotal)}
              </div>
              <div className="mt-1 text-sm" style={{ color: theme.muted }}>
                {store.store_name ?? "Store"} · {paymentMethod === "whatsapp" ? "WhatsApp handoff" : "Website payment"}
              </div>
            </div>

            <div className="space-y-3">
              {storeCart.map((item) => (
                <article key={item.productId} className={`${tone.cardClass} p-4`} style={{ borderColor: theme.border, backgroundColor: theme.surface }}>
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="truncate text-sm font-black">{item.title}</div>
                      <div className="mt-1 text-sm" style={{ color: theme.muted }}>
                        Qty {item.quantity}
                      </div>
                    </div>
                    <div className="text-sm font-black font-mono" style={{ color: theme.accent }}>
                      {formatCurrency(item.price * item.quantity)}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </aside>
      </section>
    </StorefrontShell>
  );
}
