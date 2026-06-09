import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";

import { EmptyState, ErrorState, LoadingState, StorefrontShell } from "@/components";
import { StorefrontMediaFrame } from "@/components/storefront/StorefrontChrome";
import { useVendorBySlug } from "@/features/vendors/hooks";
import { formatCurrency, getThemeById, storeThemes } from "@/data/mvp";
import { clearCart, removeFromCart, updateCartQuantity } from "@/lib/cart";
import { buildWhatsAppCheckoutLink } from "@/lib/whatsappCheckout";
import { getStorefrontJourneyTone } from "./journeyTone";

import { getStoreSlug, useStoreCart } from "./shared";

export default function StoreCartPage() {
  const { slug } = useParams();
  const { data: vendor, isLoading, isError } = useVendorBySlug(slug);
  const { storeCart, setCart } = useStoreCart(slug);
  const store = vendor as any;
  const [customerNote, setCustomerNote] = useState("");

  const theme = getThemeById(store?.theme_id ?? storeThemes[0].id);
  const tone = getStorefrontJourneyTone("cart", store?.selectedTemplate ?? store?.template_id ?? "asos-marketplace");
  const storeSlug = getStoreSlug(store, slug ?? "");
  const subtotal = useMemo(() => storeCart.reduce((sum, item) => sum + item.price * item.quantity, 0), [storeCart]);
  const [customerName, setCustomerName] = useState("");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const whatsappLink = useMemo(() => {
    if (!store?.whatsapp_number) return "#";
    return buildWhatsAppCheckoutLink({
      storeName: store?.store_name ?? "Store",
      phoneNumber: store.whatsapp_number,
      items: storeCart,
      customerName,
      deliveryAddress,
      customerNote,
    });
  }, [customerName, customerNote, deliveryAddress, store?.store_name, store?.whatsapp_number, storeCart]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    window.dispatchEvent(new Event("storage"));
  }, [storeCart.length]);

  if (isLoading) return <LoadingState message="Loading cart..." />;
  if (isError) return <ErrorState message="Unable to load this store." />;
  if (!vendor) return <EmptyState title="Store not found" description="Check the store link and try again." />;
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
              0 items
            </span>
          </div>
        </section>

        <section className={tone.summaryClass} style={{ borderColor: theme.border, backgroundColor: theme.surface }}>
          <div className="text-[10px] font-black uppercase tracking-[0.24em]" style={{ color: theme.muted }}>
            Cart empty
          </div>
          <div className={`mt-2 text-2xl font-black ${theme.headlineFont}`} style={{ fontFamily: theme.headlineFontFamily }}>
            Add products to continue
          </div>
          <p className="mt-2 text-sm leading-7" style={{ color: theme.muted }}>
            Browse the catalog and the cart will come alive here as soon as you add something.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link to={`/store/${storeSlug}/products`} className="rounded-full px-5 py-3 text-sm font-black text-white" style={{ backgroundColor: theme.accent }}>
              Browse products
            </Link>
            <Link to={`/store/${storeSlug}/payment`} className="rounded-full border px-5 py-3 text-sm font-black" style={{ borderColor: theme.border }}>
              Go to payment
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

      <section className={`grid gap-4 pb-4 pt-4 ${tone.gridClass}`}>
          <div className="space-y-3">
            {storeCart.map((item) => (
              <article key={item.productId} className={`${tone.cardClass} p-3`} style={{ borderColor: theme.border, backgroundColor: theme.surface }}>
                <div className="flex items-start gap-3">
                  <div className="h-20 w-20 shrink-0 overflow-hidden rounded-[18px] bg-black/5">
                    <StorefrontMediaFrame src={item.image ?? null} alt={item.title} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <div className={`truncate text-lg font-black ${theme.headlineFont}`} style={{ fontFamily: theme.headlineFontFamily }}>
                          {item.title}
                        </div>
                        <div className="mt-1 text-sm" style={{ color: theme.muted }}>
                          {formatCurrency(item.price)} each
                        </div>
                      </div>
                      <button
                        type="button"
                        className="rounded-full border px-3 py-2 text-[10px] font-black uppercase tracking-[0.22em]"
                        style={{ borderColor: theme.border, color: theme.muted }}
                        onClick={() => {
                          removeFromCart(item.productId, slug);
                          setCart((current) => current.filter((entry) => entry.productId !== item.productId));
                        }}
                      >
                        Remove
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          className="h-10 w-10 rounded-full border text-lg font-black"
                          style={{ borderColor: theme.border }}
                          onClick={() => {
                            updateCartQuantity(item.productId, Math.max(1, item.quantity - 1), slug);
                            setCart((current) =>
                              current.map((entry) => (entry.productId === item.productId ? { ...entry, quantity: Math.max(1, item.quantity - 1) } : entry)),
                            );
                          }}
                        >
                          -
                        </button>
                        <div className="w-10 text-center text-sm font-black">{item.quantity}</div>
                        <button
                          type="button"
                          className="h-10 w-10 rounded-full border text-lg font-black"
                          style={{ borderColor: theme.border }}
                          onClick={() => {
                            updateCartQuantity(item.productId, item.quantity + 1, slug);
                            setCart((current) =>
                              current.map((entry) => (entry.productId === item.productId ? { ...entry, quantity: item.quantity + 1 } : entry)),
                            );
                          }}
                        >
                          +
                        </button>
                      </div>
                      <div className="text-right">
                        <div className="text-[10px] font-black uppercase tracking-[0.22em]" style={{ color: theme.muted }}>
                          Line total
                        </div>
                        <div className="text-lg font-black font-mono" style={{ color: theme.accent }}>
                          {formatCurrency(item.price * item.quantity)}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <aside className={tone.railClass}>
            <div className={tone.summaryClass} style={{ borderColor: theme.border, backgroundColor: theme.surface }}>
              <div className="text-[10px] font-black uppercase tracking-[0.24em]" style={{ color: theme.muted }}>
                Summary
              </div>
              <div className="mt-2 text-3xl font-black font-mono" style={{ color: theme.accent }}>
                {formatCurrency(subtotal)}
              </div>
              <div className="mt-2 text-sm" style={{ color: theme.muted }}>
                {store.store_name ?? "Store"} · {store.whatsapp_number ? "WhatsApp ready" : "Card payment only"}
              </div>
              <label className="mt-5 block text-sm font-black uppercase tracking-[0.18em]" style={{ color: theme.muted }}>
                Delivery note
              </label>
              <textarea
                className="mt-2 min-h-[120px] w-full rounded-[20px] border bg-white px-4 py-3 text-sm outline-none"
                style={{ borderColor: theme.border }}
                value={customerNote}
                onChange={(event) => setCustomerNote(event.target.value)}
                placeholder="Drop-off instructions, size, color, or any note..."
              />

              <label className="mt-5 block text-sm font-black uppercase tracking-[0.18em]" style={{ color: theme.muted }}>
                Customer name
              </label>
              <input
                className="mt-2 w-full rounded-[20px] border bg-white px-4 py-3 text-sm outline-none"
                style={{ borderColor: theme.border }}
                value={customerName}
                onChange={(event) => setCustomerName(event.target.value)}
                placeholder="Your name"
              />

              <label className="mt-5 block text-sm font-black uppercase tracking-[0.18em]" style={{ color: theme.muted }}>
                Delivery address
              </label>
              <textarea
                className="mt-2 min-h-[110px] w-full rounded-[20px] border bg-white px-4 py-3 text-sm outline-none"
                style={{ borderColor: theme.border }}
                value={deliveryAddress}
                onChange={(event) => setDeliveryAddress(event.target.value)}
                placeholder="Street, hostel, block, and nearest landmark"
              />
            </div>

            <div className={tone.actionStackClass}>
              <Link
                to={`/store/${storeSlug}/payment`}
                className="rounded-full px-5 py-3 text-center text-sm font-black text-white"
                style={{ backgroundColor: theme.accent }}
              >
                Continue to payment
              </Link>
              {store.whatsapp_number ? (
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border px-5 py-3 text-center text-sm font-black"
                  style={{ borderColor: theme.border }}
                >
                  Continue on WhatsApp
                </a>
              ) : null}
              <button
                type="button"
                className="rounded-full border px-5 py-3 text-sm font-black"
                style={{ borderColor: theme.border }}
                onClick={() => {
                  clearCart(slug);
                  setCart([]);
                }}
              >
                Clear cart
              </button>
            </div>
          </aside>
      </section>
    </StorefrontShell>
  );
}
