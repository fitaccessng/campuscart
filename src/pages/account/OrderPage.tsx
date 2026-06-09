import { useMemo } from "react";
import { Link, useParams } from "react-router-dom";

import { EmptyState, ErrorState, LoadingState } from "@/components";
import { useOrder } from "@/features/orders/hooks";
import { useVendorById, useVendorBySlug } from "@/features/vendors/hooks";
import { formatCurrency } from "@/data/mvp";

const orderSteps = ["pending", "confirmed", "shipped", "completed"];

export default function OrderPage() {
  const { slug, orderId } = useParams();
  const { data: order, isLoading, isError } = useOrder(orderId);
  const { data: storeVendor, isLoading: vendorLoading, isError: vendorError } = useVendorBySlug(slug);
  const { data: orderVendor } = useVendorById(order?.vendor_id);

  const vendor = storeVendor ?? orderVendor;
  const currentStep = useMemo(() => orderSteps.indexOf(order?.status ?? "pending"), [order?.status]);

  if (isLoading || (slug && vendorLoading)) return <LoadingState message="Loading order details..." />;
  if (isError) return <ErrorState message="Unable to load this order." />;
  if (slug && vendorError && !storeVendor) {
    return <EmptyState title="Store not found" description="The selected storefront could not be loaded." />;
  }
  if (!order) {
    return <EmptyState title="Order not found" description="The order may have been removed or the link is invalid." />;
  }
  if (slug && storeVendor && storeVendor.id !== order.vendor_id) {
    return <EmptyState title="Order mismatch" description="This order does not belong to the selected store." />;
  }

  return (
    <div className="space-y-6 pb-28">
      <section className="panel space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <Link
              to={slug ? `/shop/${slug}/orders` : "/account/orders"}
              className="secondary-button h-12 w-12 p-0"
              aria-label="Back to orders"
            >
              <span className="material-symbols-outlined">arrow_back</span>
            </Link>
            <div>
              <p className="section-kicker">{slug ? "Store order" : "Order detail"}</p>
              <h1 className="section-title">#{order.id.slice(-8)}</h1>
              <p className="section-copy">
                {vendor?.store_name ?? "Store"} · {new Date(order.created_at ?? Date.now()).toLocaleString()}
              </p>
            </div>
          </div>
          <span className="chip">{order.status}</span>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <div className="metric-card">
            <div className="text-xs uppercase tracking-[0.24em] text-black/45">Total</div>
            <div className="mt-2 text-3xl font-semibold">{formatCurrency(order.total_amount)}</div>
          </div>
          <div className="metric-card">
            <div className="text-xs uppercase tracking-[0.24em] text-black/45">Items</div>
            <div className="mt-2 text-3xl font-semibold">{order.items.length}</div>
          </div>
          <div className="metric-card">
            <div className="text-xs uppercase tracking-[0.24em] text-black/45">Vendor</div>
            <div className="mt-2 text-lg font-semibold">{vendor?.store_name ?? "Unknown"}</div>
          </div>
          <div className="metric-card">
            <div className="text-xs uppercase tracking-[0.24em] text-black/45">Tracking</div>
            <div className="mt-2 text-sm font-semibold">Public order lookup available</div>
          </div>
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="panel space-y-4">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="section-kicker">Timeline</p>
              <h2 className="section-title">Order progress</h2>
            </div>
            <span className="chip">Read only</span>
          </div>

          <div className="space-y-3">
            {orderSteps.map((step, index) => {
              const isComplete = index <= currentStep;
              return (
                <div
                  key={step}
                  className={`rounded-[22px] border px-4 py-3 text-sm font-semibold ${
                    isComplete ? "border-black/10 bg-black/5" : "border-black/5 bg-white/70"
                  }`}
                >
                  {index + 1}. {step}
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap gap-3">
            <Link to={slug ? `/shop/${slug}/orders` : "/account/orders"} className="primary-button">
              Back to orders
            </Link>
            <Link to={`/track-order?orderId=${order.id}`} className="secondary-button">
              Open public tracker
            </Link>
            {vendor?.slug ? (
              <Link to={`/shop/${vendor.slug}`} className="secondary-button">
                Back to store
              </Link>
            ) : null}
          </div>
        </div>

        <aside className="panel space-y-4">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="section-kicker">Items</p>
              <h2 className="section-title">What was ordered</h2>
            </div>
            <span className="chip">{order.items.length} line items</span>
          </div>

          <div className="grid gap-3">
            {order.items.map((item) => (
              <article key={item.id} className="rounded-[24px] border border-black/5 bg-white/80 p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="text-sm font-semibold">Product #{item.product_id.slice(-8)}</div>
                    <div className="mt-1 text-sm text-black/55">
                      Quantity {item.quantity} · {formatCurrency(item.unit_price)}
                    </div>
                  </div>
                  <div className="text-sm font-semibold">{formatCurrency(item.unit_price * item.quantity)}</div>
                </div>
              </article>
            ))}
          </div>

          <div className="rounded-[24px] bg-[#f7f4ef] p-4 text-sm leading-7 text-black/75">
            {order.customer_note ? order.customer_note : "No customer note was attached to this order."}
          </div>
        </aside>
      </section>
    </div>
  );
}
