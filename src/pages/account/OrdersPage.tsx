import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";

import { EmptyState, ErrorState, LoadingState } from "@/components";
import { useOrders } from "@/features/orders/hooks";
import { useVendorBySlug } from "@/features/vendors/hooks";
import { formatCurrency } from "@/data/mvp";

type OrderTab = "recent" | "history";

const recentStatuses = ["pending", "confirmed", "shipped"];
const historyStatuses = ["completed", "cancelled"];

export default function OrdersPage() {
  const { slug } = useParams();
  const { data: vendor, isLoading: vendorLoading, isError: vendorError } = useVendorBySlug(slug);
  const { data: orders, isLoading, isError } = useOrders();
  const [activeTab, setActiveTab] = useState<OrderTab>("recent");
  const [subStatusFilter, setSubStatusFilter] = useState<string>("all");

  const sortedOrders = useMemo(
    () =>
      [...(orders ?? [])]
        .filter((order) => (slug ? order.vendor_id === vendor?.id : true))
        .sort((left, right) => new Date(right.created_at ?? 0).getTime() - new Date(left.created_at ?? 0).getTime()),
    [orders, slug, vendor?.id],
  );

  const recentOrders = useMemo(
    () => sortedOrders.filter((order) => recentStatuses.includes(order.status)),
    [sortedOrders],
  );

  const historyOrders = useMemo(
    () => sortedOrders.filter((order) => historyStatuses.includes(order.status)),
    [sortedOrders],
  );

  const currentTabGroupOrders = activeTab === "recent" ? recentOrders : historyOrders;
  const standardStatuses = activeTab === "recent" ? recentStatuses : historyStatuses;

  const filteredOrders = useMemo(() => {
    if (subStatusFilter === "all") return currentTabGroupOrders;
    return currentTabGroupOrders.filter((order) => order.status === subStatusFilter);
  }, [currentTabGroupOrders, subStatusFilter]);

  const getStatusBadgeStyles = (status: string) => {
    const s = status.toLowerCase();
    if (s === "pending") return "bg-orange-500/10 text-orange-600 border-orange-500/20";
    if (s === "confirmed") return "bg-primary/10 text-primary border-primary/20";
    if (s === "shipped") return "bg-blue-500/10 text-blue-600 border-blue-500/20";
    if (s === "completed") return "bg-emerald-500/10 text-emerald-600 border-emerald-500/20";
    return "bg-slate-500/10 text-slate-600 border-slate-500/20";
  };

  if (isLoading || (slug && vendorLoading)) return <LoadingState message="Loading orders..." />;
  if (isError || vendorError) return <ErrorState message="Unable to load orders." />;
  if (slug && !vendor) return <EmptyState title="Store not found" description="This store link no longer points to a valid vendor." />;

  if (!orders?.length) {
    return (
      <EmptyState
        title="No orders yet"
        description="New customer orders will appear here."
        action={{ label: "Continue shopping", to: slug ? `/shop/${slug}` : "/search" }}
      />
    );
  }

  return (
    <div className="min-h-screen bg-background text-on-background pb-24">
      <header className="sticky top-0 z-40 bg-surface/80 backdrop-blur-md border-b border-outline-variant shadow-sm">
        <div className="flex items-center justify-between px-4 py-4 max-w-7xl mx-auto">
          <div className="flex items-center gap-3">
            <Link
              to={slug ? `/shop/${slug}` : "/account/profile"}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-outline-variant bg-white text-on-surface-variant transition hover:text-on-surface hover:bg-surface-container active:scale-95"
              aria-label="Go back"
            >
              <span className="material-symbols-outlined text-xl">arrow_back</span>
            </Link>
            <div>
              <h1 className="font-sans text-xl font-bold text-on-surface">{slug ? "Store Orders" : "Order History"}</h1>
              <p className="text-[11px] text-on-surface-variant hidden sm:block">
                {slug ? "Track store sales fulfillment pipelines instantly." : "Review your customer order pipeline instantly."}
              </p>
            </div>
          </div>

          <Link
            to={slug ? `/shop/${slug}` : "/search"}
            className="inline-flex items-center gap-1 border border-outline-variant bg-white hover:bg-surface-container text-on-surface-variant font-semibold text-xs px-3 py-2 rounded-lg transition-transform active:scale-95 shadow-sm"
          >
            <span className="material-symbols-outlined text-[16px]">storefront</span>
            <span>Continue Shopping</span>
          </Link>
        </div>

        <div className="px-4 pb-2 max-w-md mx-auto">
          <div className="flex items-center gap-1 rounded-xl bg-surface-container p-1 border border-outline-variant/60">
            {[
              { key: "recent", label: "Active Queue", count: recentOrders.length },
              { key: "history", label: "Completed History", count: historyOrders.length },
            ].map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => {
                  setActiveTab(tab.key as OrderTab);
                  setSubStatusFilter("all");
                }}
                className={`flex-grow flex items-center justify-center gap-2 rounded-lg py-2 text-xs font-bold transition-all ${
                  activeTab === tab.key
                    ? "bg-primary text-on-primary shadow-sm"
                    : "text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high"
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`inline-flex items-center justify-center px-1.5 py-0.5 text-[10px] font-bold rounded-md ${
                    activeTab === tab.key ? "bg-on-primary/15 text-on-primary" : "bg-surface-container-highest text-on-surface-variant"
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="px-4 pb-3 flex items-center gap-1.5 overflow-x-auto no-scrollbar max-w-7xl mx-auto border-t border-outline-variant/30 pt-2">
          <button
            onClick={() => setSubStatusFilter("all")}
            className={`px-3 py-1 rounded-full text-xs font-bold whitespace-nowrap transition-all border ${
              subStatusFilter === "all"
                ? "bg-primary-container/20 text-primary border-primary/30"
                : "bg-surface-container text-on-surface-variant border-transparent hover:bg-surface-container-high"
            }`}
          >
            All {activeTab === "recent" ? "Active" : "Archived"} ({currentTabGroupOrders.length})
          </button>

          {standardStatuses.map((status) => {
            const count = currentTabGroupOrders.filter((item) => item.status === status).length;
            return (
              <button
                key={status}
                onClick={() => setSubStatusFilter(status)}
                className={`px-3 py-1 rounded-full text-xs font-bold capitalize whitespace-nowrap transition-all border ${
                  subStatusFilter === status
                    ? "bg-primary-container/20 text-primary border-primary/30"
                    : "bg-surface-container text-on-surface-variant border-transparent hover:bg-surface-container-high"
                }`}
              >
                {status} ({count})
              </button>
            );
          })}
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 mt-4 space-y-4">
        <section className="grid grid-cols-3 gap-2.5">
          <div className="bg-surface-container-lowest border border-outline-variant/80 p-3 rounded-xl shadow-sm">
            <p className="text-[10px] font-bold tracking-wider text-on-surface-variant uppercase">Viewing</p>
            <h2 className="text-xl font-black text-on-surface mt-0.5">{filteredOrders.length}</h2>
          </div>
          <div className="bg-surface-container-lowest border border-outline-variant/80 p-3 rounded-xl shadow-sm">
            <p className="text-[10px] font-bold tracking-wider text-primary uppercase">Open</p>
            <h2 className="text-xl font-black text-primary mt-0.5">{recentOrders.length}</h2>
          </div>
          <div className="bg-surface-container-lowest border border-outline-variant/80 p-3 rounded-xl shadow-sm">
            <p className="text-[10px] font-bold tracking-wider text-secondary uppercase">Closed</p>
            <h2 className="text-xl font-black text-secondary mt-0.5">{historyOrders.length}</h2>
          </div>
        </section>

        {!filteredOrders.length ? (
          <div className="pt-6">
            <EmptyState
              title={subStatusFilter === "all" ? "No orders found" : `No orders marked as ${subStatusFilter}`}
              description="Customer records matching this fulfillment state are empty or have been fully processed."
            />
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {filteredOrders.map((order) => (
              <article
                key={order.id}
                className="bg-surface-container-lowest rounded-2xl border border-outline-variant p-4 shadow-sm space-y-4 hover:border-outline transition-colors"
              >
                <div className="flex items-start justify-between gap-4 border-b border-outline-variant/40 pb-3">
                  <div className="space-y-0.5 flex-1 min-w-0">
                    <div className="text-[11px] font-bold tracking-wider text-on-surface-variant/70 uppercase">ID: #{order.id.slice(-6)}</div>
                    <div className="text-xl font-black text-on-surface">{formatCurrency(order.total_amount)}</div>
                    <p className="text-xs text-on-surface-variant line-clamp-2 italic pt-0.5">
                      "{order.customer_note ?? "No customer instructions provided"}"
                    </p>
                  </div>
                  <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider border ${getStatusBadgeStyles(order.status)}`}>
                    {order.status}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {order.items.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between rounded-xl border border-outline-variant/40 bg-surface/50 px-3 py-2 text-xs text-on-surface"
                    >
                      <span className="font-semibold truncate flex-1 pr-2">Product #{item.product_id.slice(-6)}</span>
                      <span className="font-bold text-on-surface-variant bg-surface-container px-1.5 py-0.5 rounded-md flex-shrink-0">
                        × {item.quantity}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-end gap-2 pt-1">
                  <Link
                    to={`${slug ? `/shop/${slug}` : "/account"}/orders/${order.id}`}
                    className="text-xs font-bold px-3 py-1.5 rounded-lg border transition-all active:scale-95 bg-white hover:bg-surface-container text-on-surface border-outline-variant shadow-sm"
                  >
                    Open
                  </Link>
                  <Link
                    to={`/track-order?orderId=${order.id}`}
                    className="inline-flex items-center gap-0.5 text-xs bg-primary hover:bg-primary-container text-on-primary font-bold px-3 py-1.5 rounded-lg shadow-md transition-all active:scale-95"
                  >
                    <span>Track</span>
                    <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
