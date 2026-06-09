import { useMemo } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { useOrder, useUpdateOrder } from "@/features/orders/hooks";
import { EmptyState, ErrorState, LoadingState } from "@/components";
import { formatCurrency } from "@/data/mvp";

const timeline = ["pending", "confirmed", "shipped", "completed"];

export default function OrderTrackingPage() {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const { data: order, isLoading, isError } = useOrder(orderId);
  const updateOrder = useUpdateOrder();

  const currentIndex = useMemo(() => timeline.indexOf(order?.status ?? "pending"), [order?.status]);

  if (isLoading) return <LoadingState message="Loading order tracking..." />;
  if (isError) return <ErrorState message="Unable to load order tracking." />;
  if (!order) {
    return (
      <EmptyState 
        title="Order not found" 
        description="This order may have been archived or removed from the system." 
        action={{ label: "Back to orders", to: "/dashboard/orders" }} 
      />
    );
  }

  const nextStatus = timeline[Math.min(currentIndex + 1, timeline.length - 1)];

  // Dynamic status icon mapper to render unique visuals across step milestones
  const getStageIcon = (stage: string) => {
    switch(stage) {
      case "pending": return "hourglass_empty";
      case "confirmed": return "verified";
      case "shipped": return "local_shipping";
      case "completed": return "check_circle";
      default: return "radio_button_checked";
    }
  };

  return (
    <div className="min-h-screen bg-background text-on-background pb-24">
      {/* Sticky Top Interactive App Navigation Header */}
      <header className="sticky top-0 z-40 flex items-center justify-between px-4 w-full bg-surface/80 backdrop-blur-md border-b border-outline-variant py-4 shadow-sm">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate("/dashboard/orders")}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-outline-variant bg-white text-on-surface-variant transition hover:text-on-surface hover:bg-surface-container active:scale-95"
            aria-label="Go back"
            type="button"
          >
            <span className="material-symbols-outlined text-xl">arrow_back</span>
          </button>
          <div>
            <h1 className="font-sans text-xl font-bold text-on-surface">Order Tracking</h1>
            <p className="text-[11px] text-on-surface-variant hidden sm:block">Update milestones and sync buyer updates.</p>
          </div>
        </div>

        <div className={`px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase border bg-surface-container-lowest text-primary border-primary/20 shadow-sm`}>
          {order.status}
        </div>
      </header>

      {/* Primary Layout Workspace Grid System */}
      <main className="max-w-7xl mx-auto px-4 mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Core Tracking Operations Feed */}
        <section className="lg:col-span-7 bg-surface-container-lowest border border-outline-variant rounded-2xl p-5 shadow-sm space-y-6">
          <div className="space-y-1">
            <span className="text-[11px] font-bold tracking-wider text-primary uppercase">Fulfillment Status</span>
            <h2 className="text-2xl font-black text-on-surface tracking-tight">Order #{order.id.slice(-6)}</h2>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              Advance the status milestones sequentially to keep external sales channels and automated customer alerts in direct alignment.
            </p>
          </div>

          {/* Value Display Box Panel */}
          <div className="rounded-xl border border-outline-variant/60 bg-surface-container/30 p-4 flex items-center justify-between">
            <div>
              <div className="text-[10px] uppercase tracking-wider font-bold text-on-surface-variant/70">Total Receivable Gross</div>
              <div className="mt-0.5 text-2xl font-black text-primary">{formatCurrency(order.total_amount)}</div>
            </div>
            <span className="material-symbols-outlined text-3xl text-outline-variant">payments</span>
          </div>

          {/* Premium Vertical Line Timeline Tracker Component */}
          <div className="relative pl-1 pr-1 space-y-4">
            {timeline.map((stage, index) => {
              const isPast = index < currentIndex;
              const isCurrent = index === currentIndex;
              const isActive = isPast || isCurrent;

              return (
                <div key={stage} className="flex gap-4 relative group">
                  {/* Decorative Interconnecting Track Line Pillar */}
                  {index !== timeline.length - 1 && (
                    <div className={`absolute top-10 left-5 bottom-[-20px] w-[2px] z-0 transition-colors duration-300 ${
                      isPast ? "bg-primary" : "bg-outline-variant/60"
                    }`} />
                  )}

                  {/* Bullet Node Indicator Circle Box */}
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center z-10 transition-all shadow-sm flex-shrink-0 ${
                    isCurrent ? "bg-primary text-on-primary ring-4 ring-primary/20 scale-105" :
                    isPast ? "bg-primary/10 text-primary border border-primary/30" :
                    "bg-surface-container border border-outline-variant text-outline"
                  }`}>
                    <span className="material-symbols-outlined text-[20px]">
                      {getStageIcon(stage)}
                    </span>
                  </div>

                  {/* Card Content Block Wrapper */}
                  <div className={`flex-1 rounded-xl border p-3 flex items-center justify-between transition-all ${
                    isCurrent ? "border-primary/40 bg-white ring-1 ring-primary/5 shadow-sm" :
                    isPast ? "border-outline-variant bg-surface/30 opacity-85" :
                    "border-outline-variant/50 bg-surface-container-lowest opacity-60"
                  }`}>
                    <div>
                      <span className="text-[11px] font-bold text-outline block mb-0.5">STEP 0{index + 1}</span>
                      <h4 className={`text-sm font-bold tracking-tight capitalize ${isActive ? 'text-on-surface' : 'text-on-surface-variant'}`}>
                        {stage}
                      </h4>
                    </div>
                    {isCurrent && (
                      <span className="text-[10px] bg-primary/10 text-primary font-bold uppercase tracking-wider px-2 py-0.5 rounded-md animate-pulse">
                        Current Stage
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Action Management Button Layout Strip */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-3 border-t border-outline-variant/40">
            {currentIndex < timeline.length - 1 ? (
              <button
                type="button"
                className="flex-1 inline-flex items-center justify-center gap-1.5 text-xs bg-primary hover:bg-primary-container text-on-primary font-bold px-4 py-3 rounded-xl shadow-md transition-all active:scale-[0.98]"
                onClick={() => updateOrder.mutate({ orderId: order.id, status: nextStatus })}
                disabled={updateOrder.isPending}
              >
                <span className="material-symbols-outlined text-[16px]">double_arrow</span>
                <span>{updateOrder.isPending ? "Updating Stage..." : `Advance to ${nextStatus}`}</span>
              </button>
            ) : null}
            <button 
              type="button" 
              className="inline-flex items-center justify-center gap-1 text-xs border border-outline-variant bg-white text-on-surface-variant hover:bg-surface-container hover:text-on-surface font-semibold px-4 py-3 rounded-xl transition-all active:scale-[0.98]"
              onClick={() => navigate("/dashboard/orders")}
            >
              <span>Return to Workspace</span>
            </button>
          </div>
        </section>

        {/* Right Column: Order Items, Quantities & Customer Instructions Details Panel */}
        <aside className="lg:col-span-5 bg-surface-container-lowest border border-outline-variant rounded-2xl p-5 shadow-sm space-y-4 h-fit">
          <div className="flex items-center gap-1.5 border-b border-outline-variant/40 pb-2">
            <span className="material-symbols-outlined text-on-surface-variant text-[20px]">inventory_2</span>
            <h3 className="font-sans text-sm font-bold tracking-tight text-on-surface">Line Item Cart Details</h3>
          </div>

          <div className="space-y-2.5">
            {order.items.map((item) => (
              <div 
                key={item.id} 
                className="rounded-xl border border-outline-variant/60 bg-surface/40 p-3.5 flex items-center justify-between gap-4 shadow-sm hover:bg-surface-container/20 transition-colors"
              >
                <div className="space-y-0.5 min-w-0 flex-1">
                  <div className="text-xs font-bold text-on-surface truncate">
                    Product Reference #{item.product_id.slice(-6)}
                  </div>
                  <div className="text-[11px] text-on-surface-variant font-medium">
                    Unit cost: {formatCurrency(item.unit_price)}
                  </div>
                </div>
                <div className="text-right flex-shrink-0">
                  <span className="inline-block text-xs font-bold bg-surface-container text-on-surface-variant px-2 py-1 rounded-lg border border-outline-variant/60">
                    Qty {item.quantity}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Nested Memo Box Section */}
          <div className="rounded-xl border border-outline-variant/50 bg-amber-500/5 p-3.5 space-y-1">
            <div className="flex items-center gap-1 text-amber-800 dark:text-amber-400">
              <span className="material-symbols-outlined text-[16px]">sticky_note_2</span>
              <span className="text-[11px] font-bold uppercase tracking-wider">Buyer Requirements Note</span>
            </div>
            <p className="text-xs text-on-surface-variant italic leading-relaxed break-words pl-5">
              {order.customer_note ? `"${order.customer_note}"` : "No custom packing layout or delivery notes specified by the customer."}
            </p>
          </div>
        </aside>

      </main>
    </div>
  );
}