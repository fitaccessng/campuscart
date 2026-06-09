import { useMemo, useState } from "react";
import { getThemeById } from "@/data/mvp";
import { PreviewVendorIdentity, previewVendorProfiles } from "./previewVendorIdentity";

const specs = [
  { id: "e1", title: "Campus Phone X", price: 185000, ram: "8GB", storage: "256GB", category: "Phones", rating: 4.8, image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=80" },
  { id: "e2", title: "Ultra Buds Pro", price: 42000, ram: "ANC", storage: "30hr Battery", category: "Audio", rating: 4.5, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80" },
  { id: "e3", title: "Laptop Air 13", price: 480000, ram: "16GB", storage: "1TB SSD", category: "Laptops", rating: 4.9, image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=80" },
];

const categories = ["All", "Phones", "Laptops", "Audio", "Accessories"];

interface CartItem {
  id: string;
  title: string;
  price: number;
  image: string;
  quantity: number;
}

// Tech-focused Inline Vector Asset Set
const SearchIcon = () => (
  <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
);
const CpuIcon = () => (
  <svg className="w-4 h-4 text-sky-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="16" height="16" x="4" y="4" rx="2"/><rect width="6" height="6" x="9" y="9" rx="1"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 15h3M1 9h3M1 15h3"/></svg>
);
const ShoppingBagIcon = () => (
  <svg className="w-4.5 h-4.5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
);
const SlidersIcon = () => (
  <svg className="w-3.5 h-3.5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="21" x2="14" y1="4" y2="4"/><line x1="10" x2="3" y1="4" y2="4"/><line x1="21" x2="12" y1="12" y2="12"/><line x1="8" x2="3" y1="12" y2="12"/><line x1="14" x2="14" y1="2" y2="6"/><line x1="8" x2="8" y1="10" y2="14"/></svg>
);
const CloseIcon = () => (
  <svg className="w-5 h-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
);
const TrashIcon = () => (
  <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>
);
const StarIcon = () => (
  <svg className="w-3 h-3 text-amber-400 fill-amber-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
);

export default function ElectronicsCatalogPage() {
  const theme = getThemeById("electronics-store");
  const vendor = previewVendorProfiles["electronics-catalog"];
  const [activeCategory, setActiveCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [comparedIds, setComparedIds] = useState<string[]>([]);

  // Filtering Array Matrices
  const filteredSpecs = useMemo(() => {
    return specs.filter((item) => {
      const matchCat = activeCategory === "All" || item.category === activeCategory;
      const matchSearch = item.title.toLowerCase().includes(query.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [activeCategory, query]);

  // Cart Context Engine
  const handleAddToBag = (product: typeof specs[0]) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { id: product.id, title: product.title, price: product.price, image: product.image, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart((prev) => prev.map((item) => {
      if (item.id === id) {
        const nextQty = item.quantity + delta;
        return nextQty > 0 ? { ...item, quantity: nextQty } : null;
      }
      return item;
    }).filter(Boolean) as CartItem[]);
  };

  const toggleCompare = (id: string) => {
    setComparedIds((prev) => 
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const cartTotalItems = cart.reduce((acc, current) => acc + current.quantity, 0);
  const cartSubtotal = cart.reduce((acc, current) => acc + (current.price * current.quantity), 0);

  return (
    <div className="min-h-screen bg-neutral-950 font-sans antialiased text-neutral-200 selection:bg-sky-500 selection:text-neutral-950" style={{ fontFamily: theme.bodyFontFamily }}>
      <div className="mx-auto max-w-7xl px-4 pt-4 sm:px-6 lg:px-8">
        <PreviewVendorIdentity vendor={vendor} theme={theme} />
      </div>
      
      {/* PREMIUM STICKY IMMERSIVE CONTROL DECK */}
      <header className="sticky top-0 z-40 border-b border-neutral-900 bg-neutral-950/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          
          {/* Brand Engine Identity */}
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-sky-400 to-blue-600 font-black text-neutral-950 shadow-md shadow-sky-500/10">
              ⚡
            </div>
            <span className="text-sm font-black uppercase tracking-widest text-white sm:text-base">
              NEXUS<span className="text-sky-400">LAB</span>
            </span>
          </div>

          {/* Core Command Line Search */}
          <div className="relative max-w-md flex-1 px-4 sm:px-8">
            <div className="pointer-events-none absolute inset-y-0 left-7 sm:left-11 flex items-center text-neutral-500">
              <SearchIcon />
            </div>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search specifications, devices, frameworks..."
              className="w-full rounded-xl border border-neutral-800 bg-neutral-900/60 py-2 pl-9 pr-4 text-xs font-medium text-neutral-200 outline-none transition-all placeholder:text-neutral-500 focus:bg-neutral-900 focus:ring-2 focus:ring-sky-500 focus:border-transparent"
            />
          </div>

          {/* Interactive Trigger Gateways */}
          <div className="flex items-center gap-2">
            <button 
              onClick={() => setIsCartOpen(true)}
              className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-neutral-900 text-neutral-400 transition-colors hover:bg-neutral-800 hover:text-white"
            >
              <ShoppingBagIcon />
              {cartTotalItems > 0 && (
                <span className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-sky-500 text-[10px] font-black text-neutral-950 ring-2 ring-neutral-950">
                  {cartTotalItems}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* CORE FRAMEWORK SHELL */}
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        
        {/* Immersive Cybernetic Display Banner */}
        <div className="relative overflow-hidden rounded-3xl bg-neutral-900 border border-neutral-800 shadow-2xl mb-8">
          <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
            <svg className="w-48 h-48" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeWidth="0.5" d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/></svg>
          </div>
          <div className="relative p-6 sm:p-10 md:max-w-xl">
            <span className="inline-flex items-center gap-1.5 rounded-md bg-sky-500/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-sky-400">
              <CpuIcon /> Next-Gen Architecture Active
            </span>
            <h1 className="mt-4 text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              Specs first. <span className="bg-gradient-to-r from-sky-400 to-blue-500 bg-clip-text text-transparent">Decisions faster.</span>
            </h1>
            <p className="mt-2 text-xs sm:text-sm leading-relaxed text-neutral-400">
              Filter products instantly by structural properties, chipsets, or capabilities. Transparent hardware metrics structured to bypass the marketing noise.
            </p>
          </div>
        </div>

        {/* Dynamic Matrix Catalog Block */}
        <div className="grid gap-8 lg:grid-cols-[220px_1fr]">
          
          {/* Navigation Control Panel Aside */}
          <aside className="space-y-4">
            <div>
              <h2 className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-neutral-500 mb-3">
                <SlidersIcon /> Architecture
              </h2>
              
              {/* Responsive Category System */}
              <div className="no-scrollbar -mx-4 flex gap-1.5 overflow-x-auto px-4 pb-2 lg:mx-0 lg:flex-col lg:px-0">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`whitespace-nowrap rounded-lg px-3.5 py-2 text-left text-xs font-bold uppercase tracking-wider transition-all ${
                      activeCategory === cat
                        ? "bg-sky-500 text-neutral-950"
                        : "bg-neutral-900 text-neutral-400 hover:bg-neutral-800 hover:text-white"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Quick Metrics Bento Widget */}
            {comparedIds.length > 0 && (
              <div className="rounded-2xl border border-neutral-800 bg-neutral-900/40 p-4 animate-in fade-in zoom-in-95">
                <div className="text-[9px] font-black uppercase tracking-wider text-sky-400 mb-1">Matrix Board</div>
                <p className="text-xs text-neutral-400 font-medium">{comparedIds.length} device stack marked for immediate variable tracking.</p>
                <button onClick={() => setComparedIds([])} className="mt-2 text-[10px] font-bold text-neutral-500 hover:text-white uppercase tracking-wider underline">Clear Selection</button>
              </div>
            )}
          </aside>

          {/* Interactive Products Display Stream */}
          <section>
            {filteredSpecs.length === 0 ? (
              <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-neutral-800 py-20 text-center bg-neutral-900/20">
                <p className="text-xs font-bold text-neutral-500">No computational architecture found matching standard lookup parameters.</p>
                <button onClick={() => { setQuery(""); setActiveCategory("All"); }} className="mt-3 rounded-lg bg-neutral-800 px-4 py-2 text-[10px] font-bold text-white uppercase tracking-widest hover:bg-neutral-700">Reset Pipeline</button>
              </div>
            ) : (
              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {filteredSpecs.map((item) => {
                  const isComparing = comparedIds.includes(item.id);
                  return (
                    <article 
                      key={item.id} 
                      className={`group relative flex flex-col overflow-hidden rounded-2xl border bg-neutral-900 shadow-sm transition-all duration-300 hover:border-neutral-700 ${
                        isComparing ? "ring-1 ring-sky-500/50 border-sky-500/50 shadow-sky-950/20 shadow-lg" : "border-neutral-800"
                      }`}
                    >
                      
                      {/* Technical Image Module */}
                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-neutral-950">
                        <img 
                          src={item.image} 
                          alt={item.title} 
                          className="h-full w-full object-cover object-center transition-all duration-500 group-hover:scale-102 group-hover:opacity-90"
                          loading="lazy" 
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-transparent to-transparent opacity-60" />
                        
                        {/* Interactive Compare Toggle Layer */}
                        <button
                          onClick={() => toggleCompare(item.id)}
                          className={`absolute right-3 top-3 rounded-md px-2.5 py-1 text-[9px] font-black uppercase tracking-wider backdrop-blur-md transition-all shadow-sm ${
                            isComparing 
                              ? "bg-sky-500 text-neutral-950 font-black" 
                              : "bg-neutral-950/80 text-neutral-400 border border-neutral-800 hover:text-white"
                          }`}
                        >
                          {isComparing ? "✓ Marked" : "Compare"}
                        </button>
                      </div>

                      {/* Technical Specs Layout Core */}
                      <div className="flex flex-1 flex-col p-4">
                        <div className="flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[9px] font-bold uppercase tracking-widest text-neutral-500">{item.category}</span>
                            <div className="flex items-center gap-1 text-[10px] font-bold text-neutral-400">
                              <StarIcon /> {item.rating}
                            </div>
                          </div>
                          
                          <h3 className="mt-1 text-base font-bold text-white tracking-tight group-hover:text-sky-400 transition-colors">
                            {item.title}
                          </h3>
                          
                          <div className="mt-1.5 text-base font-black font-mono tracking-tight text-white">
                            ₦{item.price.toLocaleString("en-NG")}
                          </div>
                        </div>

                        {/* Split Specification Metrics */}
                        <div className="mt-4 grid grid-cols-2 gap-2">
                          <div className="rounded-xl bg-neutral-950 border border-neutral-800/80 p-2.5">
                            <span className="block text-[8px] font-bold uppercase tracking-wider text-neutral-500">Compute / RAM</span>
                            <span className="text-xs font-black text-neutral-200 mt-0.5 block">{item.ram}</span>
                          </div>
                          <div className="rounded-xl bg-neutral-950 border border-neutral-800/80 p-2.5">
                            <span className="block text-[8px] font-bold uppercase tracking-wider text-neutral-500">Storage Size</span>
                            <span className="text-xs font-black text-neutral-200 mt-0.5 block truncate">{item.storage}</span>
                          </div>
                        </div>

                        {/* Primary Functional Action CTA */}
                        <button
                          onClick={() => handleAddToBag(item)}
                          className="mt-4 w-full rounded-xl bg-neutral-800 py-2.5 text-center text-xs font-bold uppercase tracking-widest text-white transition-colors hover:bg-sky-500 hover:text-neutral-950"
                        >
                          Deploy to Bag
                        </button>
                      </div>

                    </article>
                  );
                })}
              </div>
            )}
          </section>

        </div>
      </main>

      {/* FULLY SLIDING CART DRAWER ARCHITECTURE */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden" role="dialog" aria-modal="true">
          {/* Close click mask wrapper backdrop */}
          <div className="absolute inset-0 bg-neutral-950/60 backdrop-blur-xs transition-opacity" onClick={() => setIsCartOpen(false)} />
          
          <div className="absolute inset-y-0 right-0 flex max-w-full pl-10">
            <div className="w-screen max-w-md transform bg-neutral-900 border-l border-neutral-800 flex flex-col h-full animate-in slide-in-from-right duration-200">
              
              {/* Drawer Header Matrix */}
              <div className="flex items-center justify-between border-b border-neutral-800 px-4 py-5 sm:px-6 bg-neutral-950">
                <h2 className="text-sm font-black flex items-center gap-2 uppercase tracking-widest text-white">
                  <ShoppingBagIcon /> Core Pipeline ({cartTotalItems})
                </h2>
                <button onClick={() => setIsCartOpen(false)} className="rounded-lg p-1 text-neutral-500 hover:bg-neutral-800 hover:text-white transition-colors">
                  <CloseIcon />
                </button>
              </div>

              {/* Dynamic Drawer Array Stream */}
              <div className="flex-1 overflow-y-auto px-4 py-4 sm:px-6 space-y-3">
                {cart.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-full text-center py-12">
                    <div className="rounded-full bg-neutral-950 border border-neutral-800 p-4 text-neutral-600">
                      <ShoppingBagIcon />
                    </div>
                    <p className="mt-4 text-xs font-bold uppercase tracking-wider text-neutral-400">Deployment stack empty</p>
                    <p className="mt-1 text-xs text-neutral-500 max-w-xs">No micro-architecture components staged for immediate routing or purchase checkout.</p>
                  </div>
                ) : (
                  cart.map((cartItem) => (
                    <div key={cartItem.id} className="flex items-center gap-3 rounded-xl border border-neutral-800 p-3 bg-neutral-950/40">
                      <img src={cartItem.image} alt={cartItem.title} className="h-12 w-12 rounded-lg object-cover bg-neutral-950" />
                      <div className="flex-1 min-w-0">
                        <h4 className="text-xs font-bold text-white truncate">{cartItem.title}</h4>
                        <div className="mt-0.5 text-xs font-mono font-black text-sky-400">
                          ₦{(cartItem.price * cartItem.quantity).toLocaleString("en-NG")}
                        </div>
                        
                        {/* Incrementation UI Array Component */}
                        <div className="flex items-center gap-2 mt-2">
                          <button onClick={() => updateQuantity(cartItem.id, -1)} className="h-5 w-5 rounded bg-neutral-800 border border-neutral-700 font-bold flex items-center justify-center hover:bg-neutral-700 text-xs text-white">-</button>
                          <span className="text-xs font-mono font-bold w-4 text-center text-neutral-300">{cartItem.quantity}</span>
                          <button onClick={() => updateQuantity(cartItem.id, 1)} className="h-5 w-5 rounded bg-neutral-800 border border-neutral-700 font-bold flex items-center justify-center hover:bg-neutral-700 text-xs text-white">+</button>
                        </div>
                      </div>
                      <button onClick={() => updateQuantity(cartItem.id, -cartItem.quantity)} className="text-neutral-600 hover:text-red-400 p-1.5 transition-colors">
                        <TrashIcon />
                      </button>
                    </div>
                  ))
                )}
              </div>

              {/* Fixed Summary Footer Block */}
              {cart.length > 0 && (
                <div className="border-t border-neutral-800 bg-neutral-950 p-4 sm:p-6">
                  <div className="flex justify-between text-xs font-black uppercase tracking-wider text-neutral-400">
                    <span>Subtotal Matrix</span>
                    <span className="font-mono text-sm text-white">₦{cartSubtotal.toLocaleString("en-NG")}</span>
                  </div>
                  <p className="mt-1.5 text-[10px] leading-relaxed text-neutral-500">VAT, university local distribution parameters, and logistics calculations applied securely at stage endpoint.</p>
                  <div className="mt-4">
                    <button className="w-full rounded-xl bg-gradient-to-r from-sky-400 to-blue-500 py-3 text-center text-xs font-black uppercase tracking-widest text-neutral-950 shadow-md shadow-sky-500/10 transition-transform active:scale-95 hover:from-sky-300 hover:to-blue-400">
                      Execute Secure Checkout
                    </button>
                  </div>
                </div>
              )}

            </div>
          </div>
        </div>
      )}

    </div>
  );
}
