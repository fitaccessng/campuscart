import React, { useEffect, useState, useMemo } from 'react';
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

// Backend architecture hook injections
import { useDeleteProduct, useProducts } from "@/features/products/hooks";
import { useVendor } from "@/features/vendors/hooks";
import { formatCurrency } from "@/data/mvp";
import { DashboardDesktopBottomNav, EmptyState, ErrorState, LoadingState } from "@/components";

type CatalogProduct = {
  id: string;
  title: string;
  description?: string;
  price: number;
  images: string[];
  stock: number;
  status: string;
};

export default function DashboardProductsPage() {
  const navigate = useNavigate();

  // 1. Data Subscriptions & Backend Hook instances
  const { data: vendor } = useVendor();
  const { data: products, isLoading, error } = useProducts(undefined, vendor?.id);
  const deleteProductMutation = useDeleteProduct();

  // 2. Local State Management
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState<"all" | "published" | "draft">("all");
  const [deletingProduct, setDeletingProduct] = useState<CatalogProduct | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  // Floating Action Button View Management States
  const [lastScrollTop, setLastScrollTop] = useState(0);
  const [fabTransform, setFabTransform] = useState('translateY(0)');
  const [fabOpacity, setFabOpacity] = useState('1');

  // 3. Scroll Interaction Effect for FAB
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

  // 4. Computed Filtered Products Matrix
  const filteredProducts = useMemo(() => {
    const sourceProducts = products || [];
    return sourceProducts.filter((product) => {
      const matchesSearch = 
        product.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description?.toLowerCase().includes(searchTerm.toLowerCase());
      
      const status = product.status?.toLowerCase();
      if (activeTab === "published") {
        return matchesSearch && ["published", "active"].includes(status);
      }
      if (activeTab === "draft") {
        return matchesSearch && ["draft", "inactive"].includes(status);
      }
      return matchesSearch;
    });
  }, [products, searchTerm, activeTab]);

  // 5. Action Handlers
  const handleDelete = async (id: string) => {
    try {
      setDeletingId(id);
      await deleteProductMutation.mutateAsync(id);
    } catch (err) {
      console.error("Failed to delete product", err);
    } finally {
      setDeletingId(null);
      setDeletingProduct(null);
    }
  };

  // 6. Global Structural Conditional Layout Statuses
  if (isLoading) return <LoadingState />;
  if (error) return <ErrorState message={error instanceof Error ? error.message : "Unable to load products."} />;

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

      {/* Top App Bar - Premium Design */}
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
                Product Catalog
              </h1>
              <p className="text-[10px] sm:text-xs text-gray-500 font-medium">Manage and monitor your storefront inventory</p>
            </div>
          </div>
          
          <Link 
            to="/dashboard/products/new"
            className="hidden sm:flex items-center gap-1.5 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-xl text-xs font-bold shadow-md hover:shadow-lg transition-all duration-200 active:scale-98"
          >
            <span className="material-symbols-outlined text-sm font-bold">add</span>
            Add Product
          </Link>
        </div>
      </header>

      <main className="px-4 sm:px-6 py-4 sm:py-6 space-y-4 sm:space-y-6 max-w-7xl mx-auto">
        
        {/* Search Engine & Filtering Matrix Control System */}
        <div className="bg-white rounded-xl sm:rounded-2xl p-3 sm:p-4 border border-gray-100 shadow-sm space-y-3 sm:space-y-4">
          {/* High-density Smart Search Box */}
          <div className="relative flex items-center">
            <span className="material-symbols-outlined absolute left-3 text-gray-400 text-xl pointer-events-none">search</span>
            <input 
              type="text"
              placeholder="Search by product title or description..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-50 text-gray-900 placeholder-gray-400 text-xs sm:text-sm pl-10 pr-4 py-2.5 sm:py-3 rounded-xl border border-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/60 transition-all duration-200 font-medium"
            />
            {searchTerm && (
              <button 
                onClick={() => setSearchTerm("")}
                className="absolute right-3 p-1 rounded-full text-gray-400 hover:bg-gray-200 flex items-center justify-center transition-colors"
              >
                <span className="material-symbols-outlined text-xs sm:text-sm font-bold">close</span>
              </button>
            )}
          </div>

          {/* Premium Filter Segmented Control Tabs */}
          <div className="flex gap-1.5 border-b border-gray-100 pb-1 overflow-x-auto hide-scrollbar">
            {(["all", "published", "draft"] as const).map((tab) => {
              const count = tab === "all" 
                ? products?.length ?? 0
                : tab === "published"
                ? products?.filter(p => ["published", "active"].includes(p.status?.toLowerCase())).length ?? 0
                : products?.filter(p => ["draft", "inactive"].includes(p.status?.toLowerCase())).length ?? 0;

              return (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-3.5 sm:px-5 py-2 rounded-lg font-bold text-xs capitalize whitespace-nowrap transition-all flex items-center gap-1.5 ${
                    activeTab === tab
                      ? "bg-blue-50 text-blue-600"
                      : "text-gray-500 hover:text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  {tab}
                  <span className={`px-1.5 py-0.5 rounded-full text-[10px] font-extrabold ${
                    activeTab === tab ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-500"
                  }`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Catalog Canvas Grid System */}
        <div className="space-y-3 sm:space-y-4">
          <AnimatePresence mode="popLayout">
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
                {filteredProducts.map((product, idx) => {
                  const isPublished = ["published", "active"].includes(product.status?.toLowerCase());
                  const isDeleting = deletingId === product.id;

                  return (
                    <motion.div
                      key={product.id || idx}
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ delay: idx * 0.04, duration: 0.3 }}
                      className="group flex gap-3 sm:gap-4 p-3 sm:p-4 bg-white rounded-xl sm:rounded-2xl border border-gray-100 hover:shadow-md transition-all duration-300 relative overflow-hidden"
                    >
                      {/* Performance Accent Bar */}
                      <div className={`absolute top-0 left-0 bottom-0 w-1 ${isPublished ? 'bg-emerald-500' : 'bg-amber-400'}`} />

                      {/* Micro Product Media Canvas Showcase */}
                      <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-lg sm:rounded-xl bg-gradient-to-br from-slate-100 to-blue-50 overflow-hidden shrink-0 flex items-center justify-center border border-gray-100 relative">
                        {product.images?.[0] ? (
                          <img 
                            src={product.images[0]} 
                            alt={product.title} 
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        ) : (
                          <span className="material-symbols-outlined text-gray-400 text-xl sm:text-2xl">image</span>
                        )}
                        
                        {/* Dynamic Floating Stock Badge over Image */}
                        {product.stock !== undefined && (
                          <span className={`absolute bottom-1 right-1 px-1 sm:px-1.5 py-0.5 rounded text-[8px] font-black ${
                            product.stock > 0 ? 'bg-black/60 text-white' : 'bg-red-500 text-white'
                          }`}>
                            {product.stock > 0 ? `Qty: ${product.stock}` : 'OOS'}
                          </span>
                        )}
                      </div>

                      {/* Content Pipeline Layout */}
                      <div className="flex-1 min-w-0 flex flex-col justify-between py-0.5">
                        <div>
                          <div className="flex items-start justify-between gap-2 mb-0.5 sm:mb-1">
                            <h3 className="text-xs sm:text-sm font-bold text-gray-900 truncate group-hover:text-blue-600 transition-colors">
                              {product.title}
                            </h3>
                            <span className={`inline-block px-1.5 sm:px-2 py-0.5 rounded-full text-[8px] sm:text-[10px] font-bold uppercase shrink-0 ${
                              isPublished
                                ? 'bg-emerald-50 text-emerald-700' 
                                : 'bg-amber-50 text-amber-700'
                            }`}>
                              {product.status || 'Draft'}
                            </span>
                          </div>
                          <p className="text-[10px] sm:text-xs text-gray-400 line-clamp-2 leading-relaxed">
                            {product.description || "No description provided for this product portfolio catalog."}
                          </p>
                        </div>

                        {/* Interactive Financial Matrix & Actions */}
                        <div className="flex items-center justify-between gap-4 mt-2 pt-2 border-t border-slate-50">
                          <p className="text-sm sm:text-base font-black text-gray-900 tracking-tight">
                            {formatCurrency(product.price)}
                          </p>
                          
                          <div className="flex items-center gap-1 sm:gap-2">
                            <Link 
                              to={`/dashboard/products/${product.id}/edit`}
                              className="p-1.5 sm:p-2 rounded-lg bg-slate-50 text-gray-600 hover:bg-blue-50 hover:text-blue-600 transition-all flex items-center justify-center active:scale-95"
                              title="Edit Product"
                            >
                              <span className="material-symbols-outlined text-base sm:text-lg">edit</span>
                            </Link>
                            <button 
                              onClick={() => setDeletingProduct(product)}
                              disabled={isDeleting}
                              className={`p-1.5 sm:p-2 rounded-lg bg-slate-50 transition-all flex items-center justify-center active:scale-95 ${
                                isDeleting 
                                  ? "bg-red-50 text-red-400 pointer-events-none" 
                                  : "text-gray-400 hover:bg-red-50 hover:text-red-600"
                              }`}
                              title="Delete Product"
                            >
                              {isDeleting ? (
                                <div className="w-4 h-4 border-2 border-red-500 border-t-transparent rounded-full animate-spin" />
                              ) : (
                                <span className="material-symbols-outlined text-base sm:text-lg">delete</span>
                              )}
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            ) : (
              /* State Isolation System: Search Empty State vs General Empty Canvas State */
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12 sm:py-20 bg-white rounded-xl sm:rounded-2xl border border-gray-100 shadow-sm"
              >
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-slate-50 flex items-center justify-center mx-auto mb-3 sm:mb-4">
                  <span className="material-symbols-outlined text-gray-400 text-2xl sm:text-3xl">
                    {searchTerm ? "search_off" : "inventory_2"}
                  </span>
                </div>
                <h3 className="text-gray-800 font-bold text-sm sm:text-base">
                  {searchTerm ? "No search matches" : "No products found"}
                </h3>
                <p className="text-[11px] sm:text-xs text-gray-400 mt-1 max-w-xs mx-auto px-4">
                  {searchTerm 
                    ? `We couldn't find anything matching "${searchTerm}". Try refining your query.` 
                    : "Your storefront inventory portfolio catalog is currently empty."}
                </p>
                {!searchTerm && (
                  <Link 
                    to="/dashboard/products/new"
                    className="inline-flex items-center gap-1.5 mt-5 bg-blue-600 text-white px-4 py-2 rounded-xl text-xs font-bold shadow-md hover:bg-blue-700 transition-all"
                  >
                    <span className="material-symbols-outlined text-xs font-bold">add</span>
                    Create First Product
                  </Link>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      {/* Premium Floating Action Button (FAB) for Mobile Integration */}
      <Link 
        to="/dashboard/products/new"
        style={{ transform: fabTransform, opacity: fabOpacity, transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.2s ease' }}
        className="fixed bottom-20 sm:bottom-24 right-4 sm:right-6 w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full shadow-lg flex items-center justify-center hover:scale-110 active:scale-95 z-50 group sm:hidden"
      >
        <span className="material-symbols-outlined text-xl sm:text-2xl group-hover:rotate-90 transition-transform duration-300">add</span>
      </Link>

      {/* Bottom Navigation - Mobile Persistent Grid Layout */}
      <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-2 py-1.5 sm:py-2 bg-white/95 backdrop-blur-xl border-t border-gray-100 shadow-lg md:hidden">
        {[
          { to: "/dashboard", icon: "dashboard", label: "Home", active: false },
          { to: "/dashboard/products", icon: "storefront", label: "Products", active: true },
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

      {deletingProduct ? (
        <div className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-sm px-4 py-6">
          <div className="w-full max-w-md overflow-hidden rounded-3xl border border-black/5 bg-white shadow-2xl">
            <div className="bg-gradient-to-r from-rose-600 to-orange-500 px-5 py-4 text-white">
              <p className="text-[10px] font-bold uppercase tracking-[0.28em] opacity-80">Delete Product</p>
              <h3 className="mt-1 text-xl font-black">{deletingProduct.title}</h3>
            </div>
            <div className="space-y-4 px-5 py-5">
              <p className="text-sm leading-6 text-gray-600">
                This permanently removes the product from your catalog and storefront.
              </p>
              <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
                <div className="font-bold">Before you continue</div>
                <ul className="mt-2 space-y-1 leading-6">
                  <li>- Customers will no longer see this product.</li>
                  <li>- Search results and dashboard lists update after refresh.</li>
                  <li>- This action cannot be undone from the UI.</li>
                </ul>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => setDeletingProduct(null)}
                  className="flex-1 rounded-xl border border-gray-200 px-4 py-3 text-sm font-bold text-gray-700 transition-colors hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(deletingProduct.id)}
                  disabled={deleteProductMutation.isPending || deletingId === deletingProduct.id}
                  className="flex-1 rounded-xl bg-rose-600 px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-rose-700 disabled:opacity-60"
                >
                  {deleteProductMutation.isPending || deletingId === deletingProduct.id ? "Deleting..." : "Delete product"}
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      <DashboardDesktopBottomNav />
    </div>
  );
}
