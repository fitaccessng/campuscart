import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

// Backend architecture hook injections
import { useMe } from "@/features/auth/hooks";
import { useOrders } from "@/features/orders/hooks";
import { useProducts } from "@/features/products/hooks";
import { useNotifications, useVendor, useWhatsAppSession } from "@/features/vendors/hooks";
import { formatCurrency } from "@/data/mvp";
import { getStorefrontUrl, toSlug } from "@/lib/campuscart";
import { DashboardDesktopBottomNav } from "@/components";

export default function DashboardHomePage() {
  const navigate = useNavigate();
  // 1. Data Subscriptions & Backend Hook instances
  const { data: me } = useMe();
  const { data: vendor } = useVendor();
  const { data: products } = useProducts(undefined, vendor?.id);
  const { data: orders } = useOrders();
  const { data: whatsappSession } = useWhatsAppSession();
  const { data: notifications } = useNotifications();

  // 2. Computed Live Layout Data States
  const storeSlug = vendor?.slug ?? localStorage.getItem("campuscart_store_slug") ?? toSlug(vendor?.store_name ?? "store");
  const storefrontUrl = getStorefrontUrl(storeSlug);
  const totalProducts = products?.length ?? 0;
  const activeProducts = products?.filter((product) => ["published", "active"].includes(product.status)).length ?? 0;
  const recentOrders = orders?.slice(0, 5) ?? [];
  
  // Calculate total revenue from orders
  const totalRevenue = orders?.reduce((sum, order) => sum + (order.total_amount || 0), 0) ?? 0;
  
  // Calculate today's sales (orders from today)
  const today = new Date().toDateString();
  const todaySales = orders?.filter(order => {
    const orderDate = new Date(order.created_at ?? Date.now()).toDateString();
    return orderDate === today;
  }).reduce((sum, order) => sum + (order.total_amount || 0), 0) ?? 0;
  
  // Calculate today's order count
  const todayOrders = orders?.filter(order => {
    const orderDate = new Date(order.created_at ?? Date.now()).toDateString();
    return orderDate === today;
  }).length ?? 0;
  
  // Store balance (available funds)
  const storeBalance = totalRevenue;
  
  // Growth metrics
  const orderGrowth = "+12%";
  const revenueGrowth = "+18%";

  // 3. Floating Action Button View Management States
  const [lastScrollTop, setLastScrollTop] = useState(0);
  const [fabTransform, setFabTransform] = useState('translateY(0)');
  const [fabOpacity, setFabOpacity] = useState('1');
  const [selectedMetric, setSelectedMetric] = useState('orders');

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

  // Mock chart data (can be replaced with real data from API)
  const chartData = [40, 65, 50, 85, 35, 45, 25];
  const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

  const metrics = [
    { key: 'orders', label: 'Total Orders', value: orders?.length ?? 0, growth: orderGrowth, icon: 'shopping_bag', color: 'from-blue-500 to-blue-600' },
    { key: 'revenue', label: 'Total Revenue', value: `₦${(totalRevenue / 1000).toFixed(0)}K`, growth: revenueGrowth, icon: 'payments', color: 'from-emerald-500 to-teal-600' },
    { key: 'products', label: 'Total Products', value: totalProducts, growth: '+5', icon: 'inventory_2', color: 'from-purple-500 to-indigo-600' },
    { key: 'active', label: 'Active Products', value: activeProducts, growth: '+2', icon: 'check_circle', color: 'from-orange-500 to-amber-600' },
  ];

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
        
        @keyframes shimmer {
          0% { background-position: -1000px 0; }
          100% { background-position: 1000px 0; }
        }
        
        .shimmer {
          background: linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.3) 50%, rgba(255,255,255,0) 100%);
          background-size: 1000px 100%;
          animation: shimmer 2s infinite;
        }
        
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .slide-up {
          animation: slideUp 0.5s ease-out forwards;
        }
        
        @keyframes pulseRing {
          0% { transform: scale(0.8); opacity: 0.5; }
          100% { transform: scale(1.4); opacity: 0; }
        }
      `}</style>

      {/* Top App Bar - Premium Design - Responsive */}
      <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-xl border-b border-gray-100 shadow-sm">
        <div className="flex items-center justify-between px-4 sm:px-6 w-full max-w-7xl mx-auto h-14 sm:h-16">
          <div className="flex items-center gap-2 sm:gap-4">
            <div className="relative">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full overflow-hidden ring-2 ring-blue-100 shadow-md">
                <img
                  alt="Vendor Profile"
                  className="w-full h-full object-cover"
                  src={vendor?.logo_url ?? vendor?.avatar_url ?? "data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 96 96'%3E%3Crect width='96' height='96' rx='48' fill='%23dbe4f0'/%3E%3Cpath d='M48 50c10 0 18-8 18-18S58 14 48 14 30 22 30 32s8 18 18 18Zm0 8c-14 0-26 8-26 18v6h52v-6c0-10-12-18-26-18Z' fill='%23606f86'/%3E%3C/svg%3E"}
                />
              </div>
              <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 sm:w-3 sm:h-3 bg-green-500 rounded-full ring-2 ring-white"></div>
            </div>
            <div>
              <p className="text-[10px] sm:text-xs text-gray-500 font-medium">Welcome back,</p>
              <h1 className="text-sm sm:text-lg font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                {me?.full_name ? me.full_name.split(' ')[0] : "Vendor"}
              </h1>
            </div>
          </div>
          <div className="flex items-center gap-2 sm:gap-3">
            <button className="p-1.5 sm:p-2 rounded-xl hover:bg-gray-100 transition-all duration-200 active:scale-95" onClick={() => navigate("/search")}>
              <span className="material-symbols-outlined text-gray-600 text-xl sm:text-2xl">search</span>
            </button>
            <div className="relative">
              <button className="p-1.5 sm:p-2 rounded-xl hover:bg-gray-100 transition-all duration-200 active:scale-95" onClick={() => navigate("/dashboard/notifications")}>
                <span className="material-symbols-outlined text-gray-600 text-xl sm:text-2xl">notifications</span>
              </button>
              {(notifications?.some((notification) => !notification.is_read) ?? false) ? (
                <span className="absolute top-1 right-1 w-1.5 h-1.5 sm:w-2 sm:h-2 bg-red-500 rounded-full ring-2 ring-white"></span>
              ) : null}
            </div>
          </div>
        </div>
      </header>

      <main className="px-4 sm:px-6 py-4 sm:py-6 space-y-4 sm:space-y-6 max-w-7xl mx-auto">
        {/* Welcome Banner with Store Balance - Responsive */}
<motion.div
  initial={{ opacity: 0, y: -20 }}
  animate={{ opacity: 1, y: 0 }}
  /* Added max-w-7xl for a wide desktop canvas and mx-auto to keep it beautifully centered */
  className="w-full max-w-7xl mx-auto relative overflow-hidden bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 rounded-2xl shadow-xl border border-white/10"
>
  {/* Scaled up ambient lighting glow circles (w-72/h-72 increased to w-[500px]/h-[500px]) to premium-ize the wider space */}
  <div className="absolute top-0 right-0 w-[600px] h-[400px] sm:w-[500px] sm:h-[500px] bg-white/10 rounded-full blur-3xl pointer-events-none -mr-32 -mt-32" />
  <div className="absolute bottom-0 left-0 w-[350px] h-[350px] sm:w-[450px] sm:h-[450px] bg-indigo-500/20 rounded-full blur-3xl pointer-events-none -ml-32 -mb-32" />

  <div className="relative z-10 p-5 sm:p-7">
    {/* Greeting Header & Real-time Date Stamp */}
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5 sm:mb-6">
      <div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Great to see you, {me?.full_name?.split(' ')[0] || 'Vendor'}!
        </h2>
        <p className="text-blue-100/80 text-xs sm:text-sm mt-1">Here's your store performance at a glance</p>
      </div>
      
      <div className="flex items-center gap-1.5 bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/10 text-white/80 text-[11px] sm:text-xs font-medium self-start sm:self-center shadow-sm">
        <span className="material-symbols-outlined text-sm sm:text-base">schedule</span>
        <span>{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}</span>
      </div>
    </div>
    
    {/* Layout Content System */}
    <div className="space-y-4 sm:space-y-5">
      
      {/* DOMINANT: Store Balance (Wallet Hero Component) */}
      <div className="bg-white/15 backdrop-blur-md rounded-2xl p-5 sm:p-6 border border-white/20 shadow-lg transition-all duration-300 hover:bg-white/20">
        <div className="flex items-center justify-between gap-4 mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center shadow-inner">
              <span className="material-symbols-outlined text-white text-xl">account_balance_wallet</span>
            </div>
            <div>
              <span className="text-white/90 text-xs font-bold uppercase tracking-wider block">Store Balance</span>
              <span className="text-white/60 text-[11px] block mt-0.5">Available for instant withdrawal</span>
            </div>
          </div>
          
          <div className="flex items-center gap-1.5 bg-emerald-500/20 px-2.5 py-1 rounded-full border border-emerald-400/20 self-start">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            <span className="text-[10px] font-bold tracking-wider uppercase text-green-300">Live</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
          <p className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            {formatCurrency(storeBalance)}
          </p>
          
          <button className="w-full sm:w-auto text-xs font-bold text-blue-600 bg-white hover:bg-blue-50 active:scale-98 px-5 py-3 sm:py-2.5 rounded-xl transition-all duration-200 flex items-center justify-center gap-2 shadow-md shrink-0">
            Withdraw Funds
            <span className="material-symbols-outlined text-sm font-bold">arrow_forward</span>
          </button>
        </div>
      </div>
      
      {/* SECONDARY: High-Density 2-Column Responsive Stats Grid */}
      <div className="grid grid-cols-2 gap-4">
        
        {/* Today's Sales Twin Card */}
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 sm:p-5 border border-white/15 flex flex-col justify-between shadow-sm">
          <div>
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2 min-w-0">
                <div className="w-7 h-7 rounded-lg bg-white/20 flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-white text-base">trending_up</span>
                </div>
                <span className="text-white/90 text-[11px] sm:text-xs font-bold uppercase tracking-wider truncate">Today's Sales</span>
              </div>
            </div>
            
            <p className="text-xl sm:text-2xl font-black text-white tracking-tight truncate">
              {formatCurrency(todaySales)}
            </p>
          </div>
          
          <div className="mt-3 text-[10px] sm:text-xs text-green-300 font-semibold bg-green-500/10 px-2 py-1 rounded-lg border border-green-500/10 self-start">
            +{todayOrders} {todayOrders === 1 ? 'order' : 'orders'}
          </div>
        </div>
        
        {/* Inventory Count Twin Card */}
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 sm:p-5 border border-white/15 flex flex-col justify-between shadow-sm">
          <div>
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2 min-w-0">
                <div className="w-7 h-7 rounded-lg bg-white/20 flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-white text-base">inventory_2</span>
                </div>
                <span className="text-white/90 text-[11px] sm:text-xs font-bold uppercase tracking-wider truncate">Inventory</span>
              </div>
            </div>
            
            <p className="text-xl sm:text-2xl font-black text-white tracking-tight truncate">
              {totalProducts}
            </p>
          </div>
          
          <div className="mt-3 text-[10px] sm:text-xs text-amber-300 font-semibold bg-amber-500/10 px-2 py-1 rounded-lg border border-amber-500/10 self-start">
            {activeProducts} Active
          </div>
        </div>

      </div>
    </div>
    
    {/* Quick Tip Premium Footer Banner */}
    <div className="mt-5 sm:mt-6 pt-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[11px] sm:text-xs text-white/70">
      <div className="flex items-center gap-2">
        <span className="material-symbols-outlined text-base text-yellow-400 shrink-0">lightbulb</span>
        <span className="font-medium">Tip: Share your direct store link on WhatsApp to boost conversions!</span>
      </div>
      
      <button className="text-white hover:text-blue-200 font-bold transition-colors flex items-center gap-0.5 group self-end sm:self-auto">
        View Deep Insights
        <span className="material-symbols-outlined text-sm transition-transform duration-200 group-hover:translate-x-0.5">chevron_right</span>
      </button>
    </div>
  </div>
</motion.div>
        {/* Premium Metric Cards Grid - Responsive */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {metrics.map((metric, idx) => (
            <motion.div
              key={metric.key}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -4 }}
              className="group relative bg-white rounded-xl sm:rounded-2xl p-3 sm:p-5 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer border border-gray-100"
              onClick={() => setSelectedMetric(metric.key)}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${metric.color} opacity-0 group-hover:opacity-5 rounded-xl sm:rounded-2xl transition-opacity duration-300`} />
              <div className="relative z-10">
                <div className="flex justify-between items-start mb-2 sm:mb-3">
                  <div className={`w-7 h-7 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-gradient-to-br ${metric.color} flex items-center justify-center shadow-md`}>
                    <span className="material-symbols-outlined text-white text-base sm:text-xl">{metric.icon}</span>
                  </div>
                  <span className="text-[9px] sm:text-xs font-semibold text-green-600 bg-green-50 px-1.5 sm:px-2 py-0.5 rounded-full">
                    ↑ {metric.growth}
                  </span>
                </div>
                <p className="text-gray-500 text-[9px] sm:text-xs font-medium uppercase tracking-wider mb-0.5 sm:mb-1">{metric.label}</p>
                <p className="text-base sm:text-2xl font-bold text-gray-900">{metric.value}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* WhatsApp Status Card - Responsive */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl sm:rounded-2xl p-4 sm:p-5 border border-green-100"
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
            <div className="flex items-center gap-3 sm:gap-4">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-green-500 flex items-center justify-center shadow-lg">
                <span className="material-symbols-outlined text-white text-xl sm:text-2xl">whatsapp</span>
              </div>
              <div>
                <p className="text-xs sm:text-sm text-gray-600">WhatsApp Business Integration</p>
                <p className="text-base sm:text-lg font-bold text-gray-900">
                  {whatsappSession?.is_connected ? "✓ Connected" : "⚡ Not Connected"}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => navigate("/dashboard/assistant")}
              className={`px-4 sm:px-5 py-1.5 sm:py-2 rounded-xl font-semibold text-xs sm:text-sm transition-all w-full sm:w-auto ${
              whatsappSession?.is_connected 
                ? 'bg-white text-green-600 border border-green-200 hover:shadow-md' 
                : 'bg-gradient-to-r from-green-600 to-emerald-600 text-white hover:shadow-lg'
            }`}>
              {whatsappSession?.is_connected ? 'Manage Integration' : 'Connect Now →'}
            </button>
          </div>
        </motion.div>

        {/* Analytics Section - Responsive */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
          {/* Weekly Performance Chart */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="lg:col-span-2 bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-sm border border-gray-100"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 sm:mb-6">
              <div>
                <h3 className="text-base sm:text-lg font-bold text-gray-900">Weekly Performance</h3>
                <p className="text-xs sm:text-sm text-gray-500">vs previous week</p>
              </div>
              <div className="flex gap-2">
                <button className="px-2 sm:px-3 py-1 sm:py-1.5 text-[10px] sm:text-xs font-medium bg-blue-50 text-blue-600 rounded-lg">Sales</button>
                <button className="px-2 sm:px-3 py-1 sm:py-1.5 text-[10px] sm:text-xs font-medium text-gray-500 hover:bg-gray-50 rounded-lg transition-colors">Visitors</button>
              </div>
            </div>
            <div className="h-40 sm:h-56 flex items-end justify-between gap-2 sm:gap-3">
              {chartData.map((height, idx) => (
                <div key={idx} className="flex-1 flex flex-col items-center gap-1 sm:gap-2 group">
                  <motion.div 
                    initial={{ height: 0 }}
                    animate={{ height: `${height}%` }}
                    transition={{ delay: 0.6 + (idx * 0.05), duration: 0.8 }}
                    className={`w-full rounded-t-lg transition-all duration-300 group-hover:scale-105 ${
                      idx === 3 ? 'bg-gradient-to-t from-blue-600 to-purple-600' : 'bg-gradient-to-t from-blue-200 to-blue-300'
                    }`}
                    style={{ height: `${height}%` }}
                  />
                  <span className={`text-[10px] sm:text-xs font-semibold ${idx === 3 ? 'text-blue-600' : 'text-gray-500'}`}>{days[idx]}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Quick Stats Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="bg-gradient-to-br from-indigo-50 via-white to-purple-50 rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-sm border border-gray-100"
          >
            <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center">
                <span className="material-symbols-outlined text-white text-lg sm:text-xl">bolt</span>
              </div>
              <div>
                <h3 className="font-bold text-gray-900 text-sm sm:text-base">Quick Actions</h3>
                <p className="text-[10px] sm:text-xs text-gray-500">Manage your store</p>
              </div>
            </div>
            <div className="space-y-2 sm:space-y-3">
              <Link to="/dashboard/products/new" className="flex items-center justify-between p-2 sm:p-3 bg-white rounded-lg sm:rounded-xl hover:shadow-md transition-all group">
                <div className="flex items-center gap-2 sm:gap-3">
                  <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-lg bg-blue-50 flex items-center justify-center group-hover:bg-blue-100 transition-colors">
                    <span className="material-symbols-outlined text-blue-600 text-xs sm:text-sm">add</span>
                  </div>
                  <span className="text-xs sm:text-sm font-medium text-gray-700">Add New Product</span>
                </div>
                <span className="material-symbols-outlined text-gray-400 text-xs sm:text-sm">arrow_forward</span>
              </Link>
              <Link to="/dashboard/orders" className="flex items-center justify-between p-2 sm:p-3 bg-white rounded-lg sm:rounded-xl hover:shadow-md transition-all group">
                <div className="flex items-center gap-2 sm:gap-3">
                  <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-lg bg-emerald-50 flex items-center justify-center group-hover:bg-emerald-100 transition-colors">
                    <span className="material-symbols-outlined text-emerald-600 text-xs sm:text-sm">receipt</span>
                  </div>
                  <span className="text-xs sm:text-sm font-medium text-gray-700">View All Orders</span>
                </div>
                <span className="material-symbols-outlined text-gray-400 text-xs sm:text-sm">arrow_forward</span>
              </Link>
              <Link to="/dashboard/settings" className="flex items-center justify-between p-2 sm:p-3 bg-white rounded-lg sm:rounded-xl hover:shadow-md transition-all group">
                <div className="flex items-center gap-2 sm:gap-3">
                  <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-lg bg-purple-50 flex items-center justify-center group-hover:bg-purple-100 transition-colors">
                    <span className="material-symbols-outlined text-purple-600 text-xs sm:text-sm">settings</span>
                  </div>
                  <span className="text-xs sm:text-sm font-medium text-gray-700">Store Settings</span>
                </div>
                <span className="material-symbols-outlined text-gray-400 text-xs sm:text-sm">arrow_forward</span>
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Recent Orders Section - Responsive */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="space-y-3 sm:space-y-4"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h3 className="text-base sm:text-xl font-bold text-gray-900">Recent Orders</h3>
              <p className="text-xs sm:text-sm text-gray-500">Latest transactions from your store</p>
            </div>
            <Link to="/dashboard/orders" className="text-blue-600 text-xs sm:text-sm font-semibold hover:underline flex items-center gap-1">
              View All
              <span className="material-symbols-outlined text-xs sm:text-sm">arrow_forward</span>
            </Link>
          </div>
          
          <div className="space-y-2 sm:space-y-3">
            <AnimatePresence>
              {recentOrders.length ? (
                recentOrders.map((order, index) => (
                  <motion.div 
                    key={order.id || index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    whileHover={{ scale: 1.01 }}
                    className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 bg-white rounded-lg sm:rounded-xl border border-gray-100 hover:shadow-md transition-all duration-300"
                  >
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl bg-gradient-to-br from-blue-100 to-indigo-100 overflow-hidden flex-shrink-0 flex items-center justify-center">
                      <span className="material-symbols-outlined text-blue-600 text-lg sm:text-xl">shopping_bag</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-1 sm:gap-2 mb-0.5 sm:mb-1">
                        <p className="text-xs sm:text-sm font-bold text-gray-900">Order #{order.id?.slice(-6) || 'N/A'}</p>
                        <span className={`inline-block px-1.5 sm:px-2 py-0.5 rounded-full text-[8px] sm:text-[10px] font-bold uppercase ${
                          order.status === 'completed' || order.status === 'paid'
                            ? 'bg-emerald-100 text-emerald-700' 
                            : order.status === 'pending'
                            ? 'bg-amber-100 text-amber-700'
                            : 'bg-rose-100 text-rose-700'
                        }`}>
                          {order.status || 'pending'}
                        </span>
                      </div>
                      <p className="text-[10px] sm:text-xs text-gray-500 truncate">{order.customer_note || 'Customer'}</p>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <p className="text-xs sm:text-lg font-bold text-gray-900">
                        {formatCurrency(order.total_amount)}
                      </p>
                      <p className="text-[8px] sm:text-xs text-gray-400">{order.created_at ? new Date(order.created_at).toLocaleDateString() : "Recently"}</p>
                    </div>
                  </motion.div>
                ))
              ) : (
                <div className="text-center py-8 sm:py-12 bg-white rounded-lg sm:rounded-xl border border-gray-100">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-2 sm:mb-3">
                    <span className="material-symbols-outlined text-gray-400 text-xl sm:text-2xl">inbox</span>
                  </div>
                  <p className="text-gray-500 font-medium text-sm sm:text-base">No orders yet</p>
                  <p className="text-[10px] sm:text-xs text-gray-400 mt-1">Your first order will appear here</p>
                </div>
              )}
            </AnimatePresence>
          </div>
        </motion.section>

        {/* Store Preview Card - Responsive */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-xl sm:rounded-2xl p-4 sm:p-6 text-white"
        >
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-4">
            <div>
              <div className="flex items-center gap-1.5 sm:gap-2 mb-1 sm:mb-2">
                <span className="material-symbols-outlined text-yellow-400 text-base sm:text-lg">storefront</span>
                <span className="text-xs sm:text-sm font-medium text-gray-300">Your Store URL</span>
              </div>
              <p className="text-sm sm:text-lg font-mono font-bold break-all">{storefrontUrl}</p>
              <p className="text-[10px] sm:text-xs text-gray-400 mt-0.5 sm:mt-1">Share this link with your customers</p>
            </div>
            <button
              className="px-3 sm:px-5 py-1.5 sm:py-2 bg-white/10 backdrop-blur-sm rounded-lg sm:rounded-xl text-xs sm:text-sm font-semibold hover:bg-white/20 transition-all border border-white/20 w-full sm:w-auto"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(storefrontUrl);
                } catch {
                  window.location.href = `/dashboard/share`;
                }
              }}
            >
              Copy Link
            </button>
          </div>
        </motion.div>
      </main>

      {/* Premium FAB - Responsive */}
      <Link 
        to="/dashboard/products/new"
        style={{ transform: fabTransform, opacity: fabOpacity, transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.2s ease' }}
        className="fixed bottom-20 sm:bottom-24 right-4 sm:right-6 w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full shadow-lg flex items-center justify-center hover:scale-110 active:scale-95 z-50 group"
      >
        <span className="material-symbols-outlined text-xl sm:text-2xl group-hover:rotate-90 transition-transform duration-300">add</span>
      </Link>

      <DashboardDesktopBottomNav />

      {/* Bottom Navigation - Premium Mobile Nav */}
      <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-2 py-1.5 sm:py-2 bg-white/95 backdrop-blur-xl border-t border-gray-100 shadow-lg md:hidden">
        {[
          { to: "/dashboard", icon: "dashboard", label: "Home", active: true },
          { to: "/dashboard/products", icon: "storefront", label: "Products", active: false },
          { to: "/dashboard/orders", icon: "shopping_bag", label: "Orders", active: false },
          { to: "/dashboard/analytics", icon: "leaderboard", label: "Stats", active: false },
          { to: "/dashboard/settings", icon: "settings", label: "Settings", active: false },
        ].map((item) => (
          <Link
            key={item.label}
            to={item.to}
            className={`flex flex-col items-center justify-center px-2 sm:px-3 py-1 rounded-lg sm:rounded-xl transition-all duration-200 ${
              item.active 
                ? 'text-blue-600 bg-blue-50' 
                : 'text-gray-500 hover:text-blue-600 hover:bg-gray-50'
            }`}
          >
            <span className="material-symbols-outlined text-lg sm:text-xl">{item.icon}</span>
            <span className="text-[9px] sm:text-[11px] font-medium mt-0.5">{item.label}</span>
          </Link>
        ))}
      </nav>
    </div>
  );
}
