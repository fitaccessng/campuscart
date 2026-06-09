import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { useOrders, useUpdateOrder } from "@/features/orders/hooks";
import { EmptyState, ErrorState, LoadingState } from "@/components";
import { formatCurrency } from "@/data/mvp";

type OrderTab = "recent" | "history";

const recentStatuses = ["pending", "confirmed", "shipped"];
const historyStatuses = ["completed", "cancelled"];

export default function OrdersPage() {
  const navigate = useNavigate();
  const { data: orders, isLoading, isError } = useOrders();
  const updateOrder = useUpdateOrder();
  
  const [activeTab, setActiveTab] = useState<OrderTab>("recent");
  const [subStatusFilter, setSubStatusFilter] = useState<string>("all");

  const sortedOrders = useMemo(() => {
    return [...(orders ?? [])].sort(
      (left, right) => new Date(right.created_at ?? 0).getTime() - new Date(left.created_at ?? 0).getTime(),
    );
  }, [orders]);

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

  // Premium, unified palette maps for order status badges
  const getStatusBadgeStyles = (status: string) => {
    const s = status.toLowerCase();
    if (s === "pending") return "bg-amber-50 text-amber-700 border-amber-200/60";
    if (s === "confirmed") return "bg-indigo-50 text-indigo-700 border-indigo-200/60";
    if (s === "shipped") return "bg-blue-50 text-blue-700 border-blue-200/60";
    if (s === "completed") return "bg-emerald-50 text-emerald-700 border-emerald-200/60";
    return "bg-slate-50 text-slate-600 border-slate-200";
  };

  if (isLoading) return <LoadingState message="Loading your orders..." />;
  if (isError) return <ErrorState message="Unable to load transaction records." />;

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white text-slate-900 pb-32 overflow-x-hidden">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:opsz,wght@14..32,300;14..32,400;14..32,500;14..32,600;14..32,700;14..32,800&display=swap');
        * { font-family: 'Inter', sans-serif; }
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>

      {/* STICKY APP HEADER NAVIGATION */}
      <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-xl border-b border-slate-100 shadow-xs">
        <div className="flex items-center justify-between px-4 sm:px-6 w-full max-w-7xl mx-auto h-14 sm:h-16">
          <div className="flex items-center gap-2.5 sm:gap-3">
            <button
              onClick={() => navigate("/dashboard")}
              className="p-1.5 sm:p-2 rounded-xl hover:bg-slate-100 transition-all active:scale-95 text-slate-600 flex items-center justify-center border border-slate-100"
              aria-label="Go back"
              type="button"
            >
              <span className="material-symbols-outlined text-xl sm:text-2xl">arrow_back</span>
            </button>
            <div>
              <h1 className="text-sm sm:text-base font-black text-slate-900 tracking-tight">Order</h1>
              <p className="text-[10px] sm:text-xs text-slate-400 font-medium hidden xs:block">Track and fulfill native marketplace sales metrics</p>
            </div>
          </div>

          <Link 
            to="/dashboard/notifications" 
            className="flex items-center gap-1.5 border border-slate-100 bg-white hover:bg-slate-50 text-slate-600 font-bold text-xs px-3 py-1.5 sm:py-2 rounded-xl transition-all active:scale-95"
          >
            <span className="material-symbols-outlined text-sm">notifications</span>
          </Link>
        </div>

        {/* PRIMARY OPERATIONAL VIEW CONTROL TOGGLES */}
        {/* <div className="px-4 pb-3 max-w-xs sm:max-w-md mx-auto pt-1">
          <div className="flex items-center gap-1 rounded-xl bg-slate-100/80 p-1 border border-slate-200/40">
            {[
              { key: "recent", label: "Active", count: recentOrders.length },
              { key: "history", label: "History", count: historyOrders.length },
            ].map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => {
                  setActiveTab(tab.key as OrderTab);
                  setSubStatusFilter("all");
                }}
                className={`flex-grow flex items-center justify-center gap-1.5 rounded-lg py-1.5 text-[11px] sm:text-xs font-bold transition-all ${
                  activeTab === tab.key
                    ? "bg-slate-900 text-white shadow-xs"
                    : "text-slate-500 hover:text-slate-800 hover:bg-slate-200/50"
                }`}
              >
                <span>{tab.label}</span>
                <span className={`inline-flex items-center justify-center px-1.5 py-0.2 text-[9px] font-extrabold rounded-md ${
                  activeTab === tab.key ? "bg-white/15 text-white" : "bg-slate-200 text-slate-600"
                }`}>
                  {tab.count}
                </span>
              </button>
            ))}
          </div>
        </div> */}

        {/* SECONDARY FILTER BAR */}
        <div className="w-full border-t border-slate-100/80 bg-slate-50/50">
          <div className="px-4 py-2 flex items-center gap-2 overflow-x-auto no-scrollbar max-w-7xl mx-auto">
            <button
              onClick={() => setSubStatusFilter("all")}
              className={`px-3 py-1 rounded-lg text-[11px] font-bold whitespace-nowrap transition-all border ${
                subStatusFilter === "all"
                  ? "bg-slate-900 text-white border-transparent shadow-xs"
                  : "bg-white text-slate-500 border-slate-200/60 hover:border-slate-300"
              }`}
            >
              All {activeTab === "recent" ? "Active" : "Archived"} ({currentTabGroupOrders.length})
            </button>
            
            {standardStatuses.map((status) => {
              const count = currentTabGroupOrders.filter(o => o.status === status).length;
              return (
                <button
                  key={status}
                  onClick={() => setSubStatusFilter(status)}
                  className={`px-3 py-1 rounded-lg text-[11px] font-bold capitalize whitespace-nowrap transition-all border ${
                    subStatusFilter === status
                      ? "bg-slate-900 text-white border-transparent shadow-xs"
                      : "bg-white text-slate-500 border-slate-200/60 hover:border-slate-300"
                  }`}
                >
                  {status} ({count})
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* MAIN CONTAINER WORKSPACE */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        
        {/* BENTO ANALYTICS STRIP */}
        <section className="grid grid-cols-3 gap-3">
          <div className="bg-white border border-slate-100 p-3 sm:p-4 rounded-2xl shadow-xs">
            <span className="text-[9px] font-extrabold tracking-wider text-slate-400 uppercase block">Viewing</span>
            <h2 className="text-lg sm:text-2xl font-black text-slate-900 mt-0.5 tracking-tight">{filteredOrders.length}</h2>
          </div>
          <div className="bg-white border border-slate-100 p-3 sm:p-4 rounded-2xl shadow-xs">
            <span className="text-[9px] font-extrabold tracking-wider text-indigo-500 uppercase block">Active</span>
            <h2 className="text-lg sm:text-2xl font-black text-indigo-600 mt-0.5 tracking-tight">{recentOrders.length}</h2>
          </div>
          <div className="bg-white border border-slate-100 p-3 sm:p-4 rounded-2xl shadow-xs">
            <span className="text-[9px] font-extrabold tracking-wider text-emerald-500 uppercase block">Archived</span>
            <h2 className="text-lg sm:text-2xl font-black text-emerald-600 mt-0.5 tracking-tight">{historyOrders.length}</h2>
          </div>
        </section>

        {/* ORDER CARDS PIPELINE RENDERING */}
        {!orders?.length ? (
          <EmptyState
            title="No orders found"
            description="New customer marketplace transactions will display here."
          />
        ) : !filteredOrders.length ? (
          <div className="pt-8">
            <EmptyState
              title={subStatusFilter === "all" ? "Queue segment empty" : `No orders matching "${subStatusFilter}"`}
              description="Fulfillment indices in this category have been fully executed or sorted."
            />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredOrders.map((order) => (
              <article 
                key={order.id} 
                className="bg-white rounded-2xl border border-slate-100 p-4 sm:p-5 shadow-xs space-y-4 hover:border-slate-200 transition-all duration-200"
              >
                {/* Meta Header */}
                <div className="flex items-start justify-between gap-4 border-b border-slate-50 pb-3">
                  <div className="space-y-0.5 flex-1 min-w-0">
                    <div className="text-[10px] font-mono font-bold tracking-wider text-slate-400 uppercase">
                      ID: #{order.id.slice(-6)}
                    </div>
                    <div className="text-lg sm:text-xl font-black text-slate-900 tracking-tight">
                      {formatCurrency(order.total_amount)}
                    </div>
                    {order.customer_note ? (
                      <p className="text-[11px] text-slate-400 line-clamp-2 italic pt-1 leading-relaxed">
                        "{order.customer_note}"
                      </p>
                    ) : (
                      <p className="text-[11px] text-slate-300 italic pt-1">No custom layout delivery notes captured.</p>
                    )}
                  </div>
                  <span className={`px-2.5 py-0.5 rounded-md text-[10px] font-black uppercase tracking-wider border ${getStatusBadgeStyles(order.status)}`}>
                    {order.status}
                  </span>
                </div>

                {/* Grid Products Layer mapping */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                  {order.items.map((item) => (
                    <div 
                      key={item.id} 
                      className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/50 px-3 py-2 text-xs text-slate-700"
                    >
                      <span className="font-semibold truncate flex-1 pr-2">
                        Product #{item.product_id.slice(-6)}
                      </span>
                      <span className="font-extrabold text-slate-400 bg-slate-200/50 px-1.5 py-0.2 rounded-md shrink-0 font-mono text-[10px]">
                        ×{item.quantity}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Actions Operation Controls */}
                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-50">
                  <div className="flex items-center gap-1">
                    {activeTab === "recent" && recentStatuses.map((status) => (
                      <button
                        key={status}
                        type="button"
                        disabled={updateOrder.isPending || order.status === status}
                        onClick={() =>
                          updateOrder.mutate(
                            { orderId: order.id, status },
                            { onSuccess: () => navigate(`/dashboard/orders/${order.id}`) }
                          )
                        }
                        className={`text-[11px] font-bold px-2.5 py-1 rounded-lg border transition-all active:scale-97 ${
                          order.status === status
                            ? "bg-slate-50 text-slate-300 border-transparent cursor-not-allowed"
                            : "bg-white hover:bg-slate-50 text-slate-700 border-slate-200 shadow-2xs"
                        }`}
                      >
                        {updateOrder.isPending && order.status !== status ? "..." : status}
                      </button>
                    ))}
                  </div>

                  <Link 
                    to={`/dashboard/orders/${order.id}`} 
                    className="inline-flex items-center gap-0.5 text-[11px] bg-slate-900 hover:bg-slate-800 text-white font-bold px-3 py-1.5 rounded-xl shadow-xs transition-all active:scale-95 ml-auto"
                  >
                    <span>Track</span>
                    <span className="material-symbols-outlined text-xs">arrow_forward</span>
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
