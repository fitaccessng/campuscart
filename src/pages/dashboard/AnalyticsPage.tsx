import React, { useMemo, useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

// Backend architecture hook injections
import { useOrders } from "@/features/orders/hooks";
import { useProducts } from "@/features/products/hooks";
import { useVendor } from "@/features/vendors/hooks";
import { formatCurrency } from "@/data/mvp";
import { EmptyState, ErrorState, LoadingState } from "@/components";

export default function AnalyticsPage() {
  const navigate = useNavigate();

  // 1. Data Subscriptions & Backend Hook instances
  const { data: vendor } = useVendor();
  const productsQuery = useProducts(undefined, vendor?.id);
  const ordersQuery = useOrders();

  const products = productsQuery.data ?? [];
  const orders = ordersQuery.data ?? [];

  // Floating Action Button/Scroll Tracking
  const [lastScrollTop, setLastScrollTop] = useState(0);
  const [fabTransform, setFabTransform] = useState('translateY(0)');
  const [fabOpacity, setFabOpacity] = useState('1');

  useEffect(() => {
    const handleScroll = () => {
      const st = window.pageYOffset || document.documentElement.scrollTop;
      if (st > lastScrollTop) {
        setFabTransform('translateY(120%)');
        setFabOpacity('0');
      } else {
        setFabTransform('translateY(0)');
        setFabOpacity('1');
      }
      setLastScrollTop(st <= 0 ? 0 : st);
    };

    window.addEventListener('scroll', handleScroll, false);
    return () => window.removeEventListener('scroll', handleScroll, false);
  }, [lastScrollTop]);

  const totalRevenue = useMemo(() => orders.reduce((sum, order) => sum + (Number(order.total_amount) || 0), 0), [orders]);
  const activeProducts = useMemo(
    () => products.filter((product) => ["published", "active"].includes(product.status?.toLowerCase())).length,
    [products],
  );
  const lowStockProducts = useMemo(
    () => products.filter((product) => Number(product.stock) > 0 && Number(product.stock) <= 5).length,
    [products],
  );
  const latestProducts = useMemo(
    () =>
      [...products].sort(
        (left, right) =>
          new Date(right.created_at ?? 0).getTime() - new Date(left.created_at ?? 0).getTime(),
      ),
    [products],
  );
  const weeklyOrderData = useMemo(() => {
    const today = new Date();
    const dayLabels = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    return Array.from({ length: 7 }, (_, index) => {
      const date = new Date(today);
      date.setDate(today.getDate() - (6 - index));
      const key = date.toDateString();
      const value = orders.filter((order) => new Date(order.created_at ?? 0).toDateString() === key).length;
      return {
        label: dayLabels[date.getDay()],
        value,
      };
    });
  }, [orders]);
  const maxDailyOrders = useMemo(
    () => Math.max(...weeklyOrderData.map((day) => day.value), 1),
    [weeklyOrderData],
  );

  const metrics = [
    { label: "Total Orders", value: String(orders.length), detail: "Customer orders captured in the dashboard", icon: "shopping_bag", color: "from-blue-500 to-indigo-600", growth: `${orders.length > 0 ? "+" : ""}${orders.length}` },
    { label: "Revenue", value: formatCurrency(totalRevenue), detail: "Total gross value of all orders", icon: "payments", color: "from-emerald-500 to-teal-600", growth: totalRevenue > 0 ? "+ live" : "0" },
    { label: "Active Products", value: String(activeProducts), detail: "Products currently published in store", icon: "inventory_2", color: "from-purple-500 to-pink-600", growth: `${activeProducts}` },
    { label: "Low Stock Alerts", value: String(lowStockProducts), detail: "Items at or below five units remaining", icon: "warning", color: "from-amber-500 to-orange-600", growth: lowStockProducts > 0 ? "watch" : "ok" },
  ];

  // 3. Structural Operational Exception Gates
  if (productsQuery.isLoading || ordersQuery.isLoading) return <LoadingState message="Loading analytics..." />;
  if (productsQuery.isError || ordersQuery.isError) {
    return (
      <ErrorState 
        title="Analytics unavailable" 
        message="One of the backend data sources could not be verified." 
        retry={() => void productsQuery.refetch()} 
      />
    );
  }

  return (
    <div className="bg-gradient-to-br from-slate-50 via-white to-blue-50/30 min-h-screen pb-32 overflow-x-hidden">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:opsz,wght@14..32,300;14..32,400;14..32,500;14..32,600;14..32,700;14..32,800&display=swap');
        
        * {
          font-family: 'Inter', sans-serif;
        }
        
        .material-symbols-outlined {
          font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
        }
        
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}</style>

      {/* Top Header App Bar Navigation */}
      <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-xl border-b border-gray-100 shadow-sm">
        <div className="flex items-center justify-between px-4 sm:px-6 w-full max-w-7xl mx-auto h-14 sm:h-16">
          <div className="flex items-center gap-2 sm:gap-3">
            <button 
              onClick={() => navigate("/dashboard")}
              className="p-1.5 sm:p-2 rounded-xl hover:bg-gray-100 transition-all duration-200 active:scale-95 text-gray-600 flex items-center justify-center"
            >
              <span className="material-symbols-outlined text-xl sm:text-2xl">arrow_back</span>
            </button>
            <div>
              <h1 className="text-sm sm:text-lg font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Store Analytics
              </h1>
              <p className="text-[10px] sm:text-xs text-gray-500 font-medium">Track orders, revenue, and catalog health</p>
            </div>
          </div>
          
          <div className="flex items-center gap-1.5 bg-slate-50 border border-gray-100 px-3 py-1.5 rounded-xl text-[11px] sm:text-xs font-semibold text-gray-600">
            <span className="material-symbols-outlined text-sm">calendar_month</span>
            <span>Last 7 Days</span>
          </div>
        </div>
      </header>

      {/* Main Structural Core Grid layout */}
      <main className="px-4 sm:px-6 py-4 sm:py-6 space-y-4 sm:space-y-6 max-w-7xl mx-auto">
        
        {/* Summary High Density Metric Card Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {metrics.map((metric, idx) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              whileHover={{ y: -2 }}
              className="group relative bg-white rounded-xl sm:rounded-2xl p-3.5 sm:p-5 shadow-xs border border-gray-100 flex flex-col justify-between"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${metric.color} opacity-0 group-hover:opacity-[0.03] rounded-xl sm:rounded-2xl transition-opacity duration-300`} />
              <div>
                <div className="flex justify-between items-start mb-2">
                  <div className={`w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-br ${metric.color} flex items-center justify-center shadow-xs`}>
                    <span className="material-symbols-outlined text-white text-base sm:text-lg">{metric.icon}</span>
                  </div>
                  <span className="text-[9px] sm:text-xs font-bold text-green-600 bg-green-50 px-1.5 sm:px-2 py-0.5 rounded-full">
                    {metric.growth}
                  </span>
                </div>
                <p className="text-gray-400 text-[10px] sm:text-xs font-bold uppercase tracking-wider mb-0.5">{metric.label}</p>
                <p className="text-xl sm:text-2xl font-black text-gray-900 tracking-tight">{metric.value}</p>
              </div>
              <p className="text-[9px] sm:text-[11px] text-gray-400 mt-2 border-t border-slate-50 pt-1.5 truncate">
                {metric.detail}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Dense Analytics Visual Graphs/Lists Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 sm:gap-6 items-start">
          
          {/* WEEKLY TRAFFIC TIMELINE BAR CHART */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-3 bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-xs border border-gray-100 space-y-4"
          >
            <div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-blue-600" />
                <span className="text-[10px] font-extrabold text-gray-400 uppercase tracking-wider">Traffic Metrics</span>
              </div>
              <h2 className="text-base sm:text-lg font-black text-gray-900 mt-0.5">Orders by Day</h2>
              <p className="text-xs text-gray-400 leading-relaxed">A simple seven-day view of incoming customer orders.</p>
            </div>

            <div className="h-52 sm:h-64 flex items-end justify-between gap-2 sm:gap-4 pt-4 px-2">
              {weeklyOrderData.map((day, idx) => (
                <div key={day.label} className="flex-1 flex flex-col items-center gap-2 group">
                  <div className="w-full relative flex items-end justify-center h-full">
                    {/* Micro value tooltip indicator on hover */}
                    <span className="absolute -top-6 bg-slate-900 text-white text-[9px] font-bold px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 shadow-sm pointer-events-none z-10">
                      {day.value}
                    </span>
                    <motion.div 
                      initial={{ height: 0 }}
                      animate={{ height: `${day.value > 0 ? Math.max((day.value / maxDailyOrders) * 100, 12) : 4}%` }}
                      transition={{ delay: 0.3 + (idx * 0.05), duration: 0.7, ease: "easeOut" }}
                      className={`w-full rounded-t-lg transition-all duration-300 group-hover:brightness-105 ${
                        day.value > 0 ? 'bg-gradient-to-t from-blue-600 to-purple-600' : 'bg-gradient-to-t from-slate-200 to-slate-300'
                      }`}
                    />
                  </div>
                  <span className={`text-[11px] font-extrabold ${day.value > 0 ? 'text-blue-600' : 'text-gray-400'}`}>
                    {day.label}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* TOP POPULAR CATALOG ITEMS LIST */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="lg:col-span-2 bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-xs border border-gray-100 space-y-4"
          >
            <div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-purple-600" />
                <span className="text-[10px] font-extrabold text-gray-400 uppercase tracking-wider">Inventory Hotlist</span>
              </div>
              <h2 className="text-base sm:text-lg font-black text-gray-900 mt-0.5">Latest Products</h2>
              <p className="text-xs text-gray-400 leading-relaxed">Recent catalog items with live pricing and stock values.</p>
            </div>

            <div className="space-y-2.5">
              {latestProducts.length > 0 ? (
                latestProducts.slice(0, 4).map((product, idx) => {
                  const isPublished = ["published", "active"].includes(product.status?.toLowerCase());
                  return (
                    <div 
                      key={product.id || idx} 
                      className="group flex items-center justify-between gap-4 p-3 bg-slate-50/50 hover:bg-slate-50 rounded-xl border border-gray-100 transition-all duration-200"
                    >
                      <div className="min-w-0 flex items-center gap-3">
                        <div className="w-7 h-7 rounded-lg bg-white shadow-xs border border-slate-100 flex items-center justify-center text-xs font-bold text-gray-400 shrink-0">
                          #{idx + 1}
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs sm:text-sm font-bold text-gray-800 truncate group-hover:text-blue-600 transition-colors">
                            {product.title}
                          </div>
                          <div className="flex items-center gap-1.5 mt-0.5">
                            <span className={`w-1.5 h-1.5 rounded-full ${isPublished ? 'bg-emerald-500' : 'bg-gray-400'}`} />
                            <span className="text-[9px] uppercase font-bold tracking-wider text-gray-400">
                              {product.status || 'Draft'}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="text-xs sm:text-sm font-black text-gray-900">
                          {formatCurrency(Number(product.price))}
                        </span>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="text-center py-8 border border-dashed border-gray-200 rounded-xl">
                  <span className="material-symbols-outlined text-gray-300 text-3xl block mb-1">inventory</span>
                  <p className="text-xs text-gray-400 font-medium">Add products to see live catalog data</p>
                  <Link to="/dashboard/products/new" className="text-[10px] text-blue-600 font-bold hover:underline mt-1 inline-block">
                    Create Product →
                  </Link>
                </div>
              )}
            </div>
          </motion.div>

        </div>

      </main>

      {/* Mobile Floating Trigger Button */}
      <Link 
        to="/dashboard/products/new"
        style={{ transform: fabTransform, opacity: fabOpacity, transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.2s ease' }}
        className="fixed bottom-20 sm:bottom-24 right-4 sm:right-6 w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full shadow-lg flex items-center justify-center hover:scale-110 active:scale-95 z-50 group sm:hidden"
      >
        <span className="material-symbols-outlined text-xl sm:text-2xl group-hover:rotate-90 transition-transform duration-300">add</span>
      </Link>

      {/* Persistent Mobile Bottom Grid Layout Navigation Navbar */}
      <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-2 py-1.5 sm:py-2 bg-white/95 backdrop-blur-xl border-t border-gray-100 shadow-lg md:hidden">
        {[
          { to: "/dashboard", icon: "dashboard", label: "Home", active: false },
          { to: "/dashboard/products", icon: "storefront", label: "Products", active: false },
          { to: "/dashboard/orders", icon: "shopping_bag", label: "Orders", active: false },
          { to: "/dashboard/analytics", icon: "leaderboard", label: "Stats", active: true },
          { to: "/dashboard/settings", icon: "settings", label: "Settings", active: false },
        ].map((item) => (
          <button
            key={item.label}
            onClick={() => navigate(item.to)}
            className={`flex flex-col items-center justify-center px-2 sm:px-3 py-1 rounded-lg sm:rounded-xl transition-all duration-200 ${
              item.active 
                ? 'text-blue-600 bg-blue-50' 
                : 'text-gray-500 hover:text-blue-600 hover:bg-gray-50'
            }`}
          >
            <span className="material-symbols-outlined text-lg sm:text-xl">{item.icon}</span>
            <span className="text-[9px] sm:text-[11px] font-medium mt-0.5">{item.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}
