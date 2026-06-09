import { Link, useParams } from "react-router-dom";

import { EmptyState, ErrorState, LoadingState, StorefrontShell } from "@/components";
import { useMe } from "@/features/auth/hooks";
import { useOrders } from "@/features/orders/hooks";
import { useVendorBySlug } from "@/features/vendors/hooks";
import { formatCurrency, getThemeById, storeThemes } from "@/data/mvp";
import { getStorefrontJourneyTone } from "./journeyTone";

import { getStoreSlug } from "./shared";

const orderSteps = ["pending", "confirmed", "shipped", "completed"];

export default function StoreOrdersPage() {
  const { slug } = useParams();
  const { data: vendor, isLoading, isError } = useVendorBySlug(slug);
  const { data: me } = useMe();
  const ordersQuery = useOrders();
  const store = vendor as any;
  const theme = getThemeById(vendor?.theme_id ?? storeThemes[0].id);
  const tone = getStorefrontJourneyTone("orders", (vendor as any)?.selectedTemplate ?? vendor?.template_id ?? "asos-marketplace");
  const storeSlug = getStoreSlug(vendor, slug ?? "");

  if (isLoading) return <LoadingState message="Loading order history..." />;
  if (isError) return <ErrorState message="Unable to load this store." />;
  if (!vendor) return <EmptyState title="Store not found" description="The selected storefront could not be loaded." />;
  if (!me) {
    return (
      <StorefrontShell
        vendor={store}
        slug={storeSlug}
        theme={theme}
        tone={tone}
        activeNav="orders"
        title={store.store_name}
        description={tone.copy}
        subcopy="Sign in to view order history, shipping updates, and tracking shortcuts."
        heroActions={
          <>
            <Link to={`/store/${storeSlug}/account?tab=login`} className="rounded-full px-5 py-3 text-sm font-black text-white" style={{ backgroundColor: theme.accent }}>
              Log in
            </Link>
            <Link to={`/store/${storeSlug}/products`} className="rounded-full border px-5 py-3 text-sm font-black" style={{ borderColor: theme.border }}>
              Browse products
            </Link>
          </>
        }
        heroCard={
          <>
            <div className={`text-[10px] font-black uppercase tracking-[0.24em] ${tone.mode === "dense" ? "text-slate-500" : "text-white/60"}`}>Vendor profile</div>
            <div className="mt-1 text-xl font-black">{store.store_name}</div>
            <div className={`mt-1 text-sm ${tone.mode === "dense" ? "text-slate-600" : "text-white/75"}`}>{store.location ?? "Online store"}</div>
            <div className="mt-3 flex flex-wrap gap-2">
              <span className={`rounded-full border px-2.5 py-1 text-[8px] font-black uppercase tracking-[0.22em] ${tone.mode === "dense" ? "border-slate-200 bg-white text-slate-700" : "border-white/15 bg-white/10 text-white"}`}>
                {store.category ?? "Store"}
              </span>
              <span className={`rounded-full border px-2.5 py-1 text-[8px] font-black uppercase tracking-[0.22em] ${tone.mode === "dense" ? "border-slate-200 bg-white text-slate-700" : "border-white/15 bg-white/10 text-white"}`}>
                {store.whatsapp_number ?? "No WhatsApp"}
              </span>
            </div>
          </>
        }
        children={<section className="px-0 pb-4 pt-1" />}
      />
    );
  }

  const orders = ordersQuery.data ?? [];

  return (
    <StorefrontShell
      vendor={store}
      slug={storeSlug}
      theme={theme}
      tone={tone}
      activeNav="orders"
      title={store.store_name}
      description={tone.copy}
      subcopy="Your order history stays in the same visual language as the catalog and checkout."
      heroCard={
        <>
          <div className={`text-[10px] font-black uppercase tracking-[0.24em] ${tone.mode === "dense" ? "text-slate-500" : "text-white/60"}`}>Vendor profile</div>
          <div className="mt-1 text-xl font-black">{store.store_name}</div>
          <div className={`mt-1 text-sm ${tone.mode === "dense" ? "text-slate-600" : "text-white/75"}`}>{store.location ?? "Online store"}</div>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <div className="rounded-[18px] border px-3 py-3" style={{ borderColor: tone.mode === "dense" ? theme.border : "rgba(255,255,255,0.15)", backgroundColor: tone.mode === "dense" ? theme.surface : "rgba(255,255,255,0.10)" }}>
              <div className={`text-[9px] font-black uppercase tracking-[0.22em] ${tone.mode === "dense" ? "text-slate-500" : "text-white/60"}`}>Owner</div>
              <div className={`mt-1 text-sm font-black ${tone.mode === "dense" ? "text-slate-900" : "text-white"}`}>{store.owner_name ?? store.store_name}</div>
            </div>
            <div className="rounded-[18px] border px-3 py-3" style={{ borderColor: tone.mode === "dense" ? theme.border : "rgba(255,255,255,0.15)", backgroundColor: tone.mode === "dense" ? theme.surface : "rgba(255,255,255,0.10)" }}>
              <div className={`text-[9px] font-black uppercase tracking-[0.22em] ${tone.mode === "dense" ? "text-slate-500" : "text-white/60"}`}>Orders</div>
              <div className={`mt-1 text-sm font-black ${tone.mode === "dense" ? "text-slate-900" : "text-white"}`}>{orders.length}</div>
            </div>
          </div>
        </>
      }
    >
      <section className={`grid gap-4 ${tone.gridClass}`}>
          <div className="space-y-3">
            {ordersQuery.isLoading ? <LoadingState message="Fetching your orders..." /> : null}
            {orders.length ? (
              <div className="grid gap-4">
                {orders.map((order) => {
                  const currentStep = Math.max(0, orderSteps.indexOf(order.status));
                  return (
                    <article key={order.id} className={`${tone.cardClass} p-4`} style={{ borderColor: theme.border, backgroundColor: theme.surface }}>
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div className="min-w-0">
                          <div className="text-[10px] font-black uppercase tracking-[0.22em]" style={{ color: theme.muted }}>
                            Order #{order.id.slice(-8)}
                          </div>
                          <h2 className={`mt-1 text-xl font-black ${theme.headlineFont}`} style={{ fontFamily: theme.headlineFontFamily }}>
                            {order.status}
                          </h2>
                          <p className="mt-1 text-sm" style={{ color: theme.muted }}>
                            {new Date(order.created_at ?? Date.now()).toLocaleString()}
                          </p>
                        </div>
                        <div className="text-right">
                          <div className="text-[10px] font-black uppercase tracking-[0.22em]" style={{ color: theme.muted }}>
                            Total
                          </div>
                          <div className="text-xl font-black font-mono" style={{ color: theme.accent }}>
                            {formatCurrency(order.total_amount)}
                          </div>
                        </div>
                      </div>

                      <div className="mt-4 grid gap-2 sm:grid-cols-4">
                        {orderSteps.map((step, index) => (
                          <div
                            key={step}
                            className="rounded-[18px] border px-3 py-3 text-center text-[11px] font-black uppercase tracking-[0.2em]"
                            style={{
                              borderColor: index <= currentStep ? theme.accent : theme.border,
                              backgroundColor: index <= currentStep ? `${theme.accent}14` : theme.surface,
                              color: index <= currentStep ? theme.accent : theme.muted,
                            }}
                          >
                            {step}
                          </div>
                        ))}
                      </div>

                      <div className="mt-4 flex flex-wrap gap-3">
                        <Link to={`/store/${storeSlug}/orders/${order.id}`} className="rounded-full px-4 py-3 text-sm font-black text-white" style={{ backgroundColor: theme.accent }}>
                          View details
                        </Link>
                        <Link to={`/track-order?orderId=${order.id}`} className="rounded-full border px-4 py-3 text-sm font-black" style={{ borderColor: theme.border }}>
                          Track order
                        </Link>
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : (
              <EmptyState title="No orders yet" description="Once you place an order, it will appear here with tracking shortcuts." />
            )}
          </div>

          <aside className={tone.railClass}>
            <section className={tone.summaryClass} style={{ borderColor: theme.border, backgroundColor: theme.surface }}>
              <div className="text-[10px] font-black uppercase tracking-[0.24em]" style={{ color: theme.muted }}>
                Store summary
              </div>
              <div className={`mt-2 text-2xl font-black ${theme.headlineFont}`} style={{ fontFamily: theme.headlineFontFamily }}>
                {store.store_name}
              </div>
              {store.description ? (
                <div className="mt-2 text-sm leading-7" style={{ color: theme.muted }}>
                  {store.description}
                </div>
              ) : null}
              <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
                <div className="rounded-[18px] border px-3 py-3" style={{ borderColor: theme.border }}>
                  <div className="text-[9px] font-black uppercase tracking-[0.22em]" style={{ color: theme.muted }}>Location</div>
                  <div className="mt-1 text-sm font-black">{store.location ?? "Online store"}</div>
                </div>
                <div className="rounded-[18px] border px-3 py-3" style={{ borderColor: theme.border }}>
                  <div className="text-[9px] font-black uppercase tracking-[0.22em]" style={{ color: theme.muted }}>Contact</div>
                  <div className="mt-1 text-sm font-black">{store.whatsapp_number ?? "No WhatsApp"}</div>
                </div>
              </div>
            </section>
          </aside>
      </section>
    </StorefrontShell>
  );
}
