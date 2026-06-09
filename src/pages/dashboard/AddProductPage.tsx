import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

// Backend architecture hook injections
import { useCreateProduct } from "@/features/products/hooks";

export default function AddProductPage() {
  const navigate = useNavigate();
  const createProduct = useCreateProduct();

  // 1. Local Interactive Form Formstates
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [imageFiles, setImageFiles] = useState<File[]>([]);
  const [stock, setStock] = useState("");
  const [status, setStatus] = useState<"published" | "draft" | "archived">("published");
  const [category, setCategory] = useState(() => localStorage.getItem("campuscart_last_product_category") ?? "");
  const [tags, setTags] = useState(() => localStorage.getItem("campuscart_last_product_tags") ?? "");
  const [error, setError] = useState<string | null>(null);

  // Floating Action Button/Save Navigation Tracking (Maintains architectural parity)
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

  // 2. Form Mutation Core Action Handler
  const submit = () => {
    if (!title || !price || !stock) {
      setError("Please fill out all required fields marked with an asterisk (*)");
      return;
    }
    if (imageFiles.length === 0) {
      setError("Please upload at least one product image.");
      return;
    }
    if (imageFiles.length > 5) {
      setError("You can upload up to 5 product images.");
      return;
    }

    setError(null);
    localStorage.setItem("campuscart_last_product_category", category);
    localStorage.setItem("campuscart_last_product_tags", tags);

    const formData = new FormData();
    formData.append("title", title);
    formData.append("description", description);
    formData.append("price", String(Number(price) || 0));
    formData.append("stock", String(Number(stock) || 0));
    formData.append("status", status);
    imageFiles.forEach((file) => formData.append("images", file));

    createProduct.mutate(
      formData,
      {
        onSuccess: () => navigate("/dashboard/products"),
        onError: (mutationError: unknown) => {
          setError(mutationError instanceof Error ? mutationError.message : "Unable to save the product portfolio variant");
        },
      },
    );
  };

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

      {/* Top App Bar - Premium Sticky System */}
      <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-xl border-b border-gray-100 shadow-sm">
        <div className="flex items-center justify-between px-4 sm:px-6 w-full max-w-7xl mx-auto h-14 sm:h-16">
          <div className="flex items-center gap-2 sm:gap-3">
            <button 
              onClick={() => navigate("/dashboard/products")}
              className="p-1.5 sm:p-2 rounded-xl hover:bg-gray-100 transition-all duration-200 active:scale-95 text-gray-600 flex items-center justify-center"
            >
              <span className="material-symbols-outlined text-xl sm:text-2xl">arrow_back</span>
            </button>
            <div>
              <h1 className="text-sm sm:text-lg font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Create New Product
              </h1>
              <p className="text-[10px] sm:text-xs text-gray-500 font-medium">Add a fresh listing to your store database catalog</p>
            </div>
          </div>

          <button
            onClick={submit}
            disabled={createProduct.isPending}
            className="hidden sm:flex items-center gap-1.5 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-5 py-2.5 rounded-xl text-xs font-bold shadow-md hover:shadow-lg transition-all duration-200 disabled:opacity-50 disabled:pointer-events-none active:scale-98"
          >
            {createProduct.isPending ? (
              <>
                <div className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>Saving Info...</span>
              </>
            ) : (
              <>
                <span className="material-symbols-outlined text-sm font-bold">check</span>
                <span>Publish Listing</span>
              </>
            )}
          </button>
        </div>
      </header>

      {/* Main Structural Core */}
      <main className="px-4 sm:px-6 py-4 sm:py-6 max-w-4xl mx-auto space-y-4 sm:space-y-6">
        
        <AnimatePresence>
          {error && (
            <motion.div 
              initial={{ opacity: 0, height: 0, y: -10 }}
              animate={{ opacity: 1, height: "auto", y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="p-3.5 bg-red-50 rounded-xl border border-red-100 flex items-start gap-3 text-red-700 shadow-sm"
            >
              <span className="material-symbols-outlined text-xl shrink-0">error</span>
              <div>
                <h4 className="font-bold text-xs sm:text-sm">Validation Error</h4>
                <p className="text-[11px] sm:text-xs opacity-90 mt-0.5">{error}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6 items-start">
          
          {/* LEFT/DOMINANT FORM ELEMENT CORE */}
          <div className="lg:col-span-2 space-y-4 sm:space-y-6">
            
            {/* Component Group 1: Identity & Parameters */}
            <div className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-5 border border-gray-100 shadow-sm space-y-4">
              <h3 className="text-xs font-extrabold text-gray-400 uppercase tracking-wider border-b border-gray-50 pb-2">Primary Metadata</h3>
              
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-700 flex items-center gap-0.5">Product Name <span className="text-red-500">*</span></label>
                <input 
                  type="text"
                  required
                  placeholder="e.g. Premium Wireless Headphones"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full bg-slate-50 text-gray-900 placeholder-gray-400 text-xs sm:text-sm px-3.5 py-2.5 sm:py-3 rounded-xl border border-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/60 transition-all font-medium"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-700">Detailed Description</label>
                <textarea 
                  placeholder="Tell your customers about item specifics, dimensions, or custom guarantees..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={4}
                  className="w-full bg-slate-50 text-gray-900 placeholder-gray-400 text-xs sm:text-sm px-3.5 py-2.5 sm:py-3 rounded-xl border border-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/60 transition-all font-medium resize-none min-h-[110px]"
                />
              </div>
            </div>

            {/* Component Group 2: Media Assets Delivery Pipeline */}
            <div className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-5 border border-gray-100 shadow-sm space-y-4">
              <div className="flex items-center gap-2 border-b border-gray-50 pb-2">
                <h3 className="text-xs font-extrabold text-gray-400 uppercase tracking-wider">Product Gallery</h3>
                <span className="material-symbols-outlined text-sm text-gray-400">imagesmode</span>
              </div>
              
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-700">Upload product images</label>
                <input 
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={(e) => setImageFiles(Array.from(e.target.files ?? []).slice(0, 5))}
                  className="w-full bg-slate-50 text-gray-900 placeholder-gray-400 text-xs sm:text-sm px-3.5 py-2.5 sm:py-3 rounded-xl border border-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/60 transition-all font-medium"
                />
              </div>

              {imageFiles.length > 0 && (
                <div className="flex gap-2 overflow-x-auto hide-scrollbar pt-1">
                  {imageFiles.map((file, index) => (
                    <div key={index} className="w-12 h-12 rounded-lg bg-slate-100 border border-gray-200 shrink-0 overflow-hidden">
                      <img src={URL.createObjectURL(file)} alt="Preview Asset" className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>
              )}
            </div>
            
          </div>

          {/* RIGHT SIDEBAR SYSTEM CONFIGURATION */}
          <div className="space-y-4 sm:space-y-6">
            
            {/* Sidebar Module 1: Finances & Fulfillment Metrics */}
            <div className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-5 border border-gray-100 shadow-sm space-y-4">
              <h3 className="text-xs font-extrabold text-gray-400 uppercase tracking-wider border-b border-gray-50 pb-2">Pricing & Logistics</h3>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-700 flex items-center gap-0.5">Price (₦) <span className="text-red-500">*</span></label>
                <div className="relative flex items-center">
                  <span className="absolute left-3 text-xs sm:text-sm font-bold text-gray-400">₦</span>
                  <input 
                    type="number"
                    required
                    min="0"
                    placeholder="0.00"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="w-full bg-slate-50 text-gray-900 placeholder-gray-400 text-xs sm:text-sm pl-7 pr-3.5 py-2.5 sm:py-3 rounded-xl border border-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/60 transition-all font-bold"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-700 flex items-center gap-0.5">Available Quantity Stock <span className="text-red-500">*</span></label>
                <input 
                  type="number"
                  required
                  min="0"
                  placeholder="e.g. 25"
                  value={stock}
                  onChange={(e) => setStock(e.target.value)}
                  className="w-full bg-slate-50 text-gray-900 placeholder-gray-400 text-xs sm:text-sm px-3.5 py-2.5 sm:py-3 rounded-xl border border-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/60 transition-all font-medium"
                />
              </div>
            </div>

            {/* Sidebar Module 2: Catalog Matrix Placement */}
            <div className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-5 border border-gray-100 shadow-sm space-y-4">
              <h3 className="text-xs font-extrabold text-gray-400 uppercase tracking-wider border-b border-gray-50 pb-2">Classification</h3>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-700">Category Placement</label>
                <input 
                  type="text"
                  placeholder="Electronics, Fashion, Books..."
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full bg-slate-50 text-gray-900 placeholder-gray-400 text-xs sm:text-sm px-3.5 py-2.5 sm:py-3 rounded-xl border border-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/60 transition-all font-medium"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-700">Search Engine Tags</label>
                <input 
                  type="text"
                  placeholder="new, premium, sales"
                  value={tags}
                  onChange={(e) => setTags(e.target.value)}
                  className="w-full bg-slate-50 text-gray-900 placeholder-gray-400 text-xs sm:text-sm px-3.5 py-2.5 sm:py-3 rounded-xl border border-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/60 transition-all font-medium"
                />
              </div>
            </div>

            {/* Sidebar Module 3: Virtual State Toggle Matrix */}
            <div className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-5 border border-gray-100 shadow-sm space-y-3">
              <h3 className="text-xs font-extrabold text-gray-400 uppercase tracking-wider border-b border-gray-50 pb-1">Visibility Matrix</h3>
              <div className="flex flex-col gap-1.5">
                {(["published", "draft", "archived"] as const).map((statusType) => (
                  <button
                    key={statusType}
                    type="button"
                    onClick={() => setStatus(statusType)}
                    className={`px-3.5 py-2.5 rounded-xl font-bold text-xs capitalize flex items-center justify-between border transition-all duration-200 ${
                      status === statusType
                        ? "bg-blue-50 text-blue-600 border-blue-200 shadow-xs"
                        : "bg-white text-gray-500 border-gray-100 hover:bg-gray-50"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span className={`w-2 h-2 rounded-full ${
                        statusType === "published" ? "bg-emerald-500" : statusType === "draft" ? "bg-amber-400" : "bg-gray-400"
                      }`} />
                      <span>{statusType}</span>
                    </div>
                    {status === statusType && (
                      <span className="material-symbols-outlined text-base font-bold">check_circle</span>
                    )}
                  </button>
                ))}
              </div>
            </div>

          </div>
        </div>

        {/* Mobile View Safe Trigger CTA Box */}
        <div className="pt-4 sm:hidden">
          <button
            type="button"
            onClick={submit}
            disabled={createProduct.isPending}
            className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white p-3.5 rounded-xl text-xs font-bold shadow-md active:scale-95 transition-all disabled:opacity-50"
          >
            {createProduct.isPending ? "Saving Portfolio Changes..." : "Publish Listing Assets"}
          </button>
        </div>

      </main>

      {/* Bottom Navigation - Mobile Persistent Grid Layout Navigation Module */}
      <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-2 py-1.5 sm:py-2 bg-white/95 backdrop-blur-xl border-t border-gray-100 shadow-lg md:hidden">
        {[
          { to: "/dashboard", icon: "dashboard", label: "Home", active: false },
          { to: "/dashboard/products", icon: "storefront", label: "Products", active: true },
          { to: "/dashboard/orders", icon: "shopping_bag", label: "Orders", active: false },
          { to: "/dashboard/analytics", icon: "leaderboard", label: "Stats", active: false },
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
