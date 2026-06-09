import { useMemo, useState } from "react";
import { getThemeById } from "@/data/mvp";
import { PreviewVendorIdentity, previewVendorProfiles } from "./previewVendorIdentity";

const feed = [
  { id: "i1", title: "Gloss Kit", price: 14500, category: "Cosmetics", likes: 1120, status: "Trending", description: "Ultra-hydration formula with high-shine crystal pigments.", image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=900&q=80" },
  { id: "i2", title: "Skin Glow Set", price: 38000, category: "Skincare", likes: 893, status: "Limited", description: "Enriched vitamin matrix for instant dermal restoration and glow.", image: "https://images.unsplash.com/photo-1526045478516-99145907023c?auto=format&fit=crop&w=900&q=80" },
  { id: "i3", title: "Weekend Bag", price: 72000, category: "Accessories", likes: 1314, status: "Restocked", description: "Handcrafted water-resistant canvas optimized for brief transits.", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=80" },
];

const collectionCategories = ["All", "Cosmetics", "Skincare", "Accessories"];

interface CartItem {
  id: string;
  title: string;
  price: number;
  image: string;
  quantity: number;
}

// Authentic Instagram Inspired System Icons
const ShoppingBagIcon = ({ className = "w-6 h-6" }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
);
const HeartIcon = ({ filled, className = "w-6 h-6" }: { filled: boolean; className?: string }) => (
  <svg className={`${className} transition-colors ${filled ? "fill-rose-500 stroke-rose-500" : "text-neutral-900"}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
);
const CloseIcon = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>
);
const TrashIcon = () => (
  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-14v4M1 7h22" /></svg>
);
const VerifiedIcon = () => (
  <svg className="w-4 h-4 text-sky-500 fill-sky-500" viewBox="0 0 24 24"><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>
);
const GridIcon = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V16zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V16z" /></svg>
);
const FeedIcon = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M3 14h18m-9-4v8m-7 0h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
);

export default function InstagramFeedPage() {
  const theme = getThemeById("instagram-shop");
  const vendor = previewVendorProfiles["instagram-feed"];
  const [index, setIndex] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [likedIds, setLikedIds] = useState<string[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [viewMode, setViewMode] = useState<"feed" | "grid">("grid");

  const currentProduct = useMemo(() => feed[index], [index]);

  const processedFeed = useMemo(() => {
    return feed.filter(item => selectedCategory === "All" || item.category === selectedCategory);
  }, [selectedCategory]);

  const toggleLike = (id: string) => {
    setLikedIds(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  const handleAddToCart = (product: typeof feed[0]) => {
    setCart(prev => {
      const uniqueExists = prev.find(item => item.id === product.id);
      if (uniqueExists) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { id: product.id, title: product.title, price: product.price, image: product.image, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const nextQty = item.quantity + delta;
        return nextQty > 0 ? { ...item, quantity: nextQty } : null;
      }
      return item;
    }).filter(Boolean) as CartItem[]);
  };

  const cartCount = cart.reduce((acc, curr) => acc + curr.quantity, 0);
  const cartSubtotal = cart.reduce((acc, curr) => acc + (curr.price * curr.quantity), 0);

  return (
    <div className="min-h-screen bg-white text-neutral-900 selection:bg-neutral-900 selection:text-white antialiased" style={{ fontFamily: theme.bodyFontFamily }}>
      <div className="mx-auto max-w-7xl px-4 pt-4 sm:px-6 lg:px-8">
        <PreviewVendorIdentity vendor={vendor} theme={theme} />
      </div>
      
      {/* PERSISTENT APPLICATION COMPACT GLOBAL NAV */}
      <nav className="sticky top-0 z-40 w-full border-b border-neutral-200 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-4xl items-center justify-between px-4">
          <span className="font-serif text-xl font-bold tracking-tight text-neutral-900 select-none">Instagram</span>
          
          <button 
            onClick={() => setIsCartOpen(true)}
            className="relative p-2 text-neutral-900 transition-transform active:scale-95"
            aria-label="Open Shopping Bag"
          >
            <ShoppingBagIcon />
            {cartCount > 0 && (
              <span className="absolute top-1.5 right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[9px] font-bold text-white animate-scale-in">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </nav>

      {/* CORE FRAMEWORK HUB CONTAINER */}
      <main className="mx-auto max-w-4xl px-0 py-0 sm:px-4 sm:py-8">
        
        {/* SECTION 1: INSTAGRAM PROFILE SYSTEM BANNER */}
        <header className="px-4 py-6 border-b border-neutral-100 sm:pb-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-10">
            
            {/* Left Frame: Premium Brand Badge Cover */}
            <div className="flex items-center gap-4 sm:block sm:shrink-0">
              <div className="h-20 w-20 rounded-full bg-gradient-to-tr from-amber-400 via-rose-500 to-purple-600 p-[2.5px] sm:h-28 sm:w-28">
                <div className="h-full w-full rounded-full bg-white p-1">
                  <div className="h-full w-full rounded-full bg-neutral-900 flex items-center justify-center text-xl shadow-inner">✨</div>
                </div>
              </div>
              
              {/* Profile Meta Info - Mobile Inline Description Context */}
              <div className="sm:hidden">
                <div className="flex items-center gap-1.5">
                  <h1 className="text-lg font-semibold tracking-tight">studio.curated</h1>
                  <VerifiedIcon />
                </div>
                <p className="text-xs text-neutral-400 mt-0.5">Shopping & Retail</p>
              </div>
            </div>

            {/* Right Frame: Profile Action Interactivity Metrics */}
            <div className="flex-1 space-y-4">
              <div className="hidden items-center gap-4 sm:flex">
                <h1 className="text-xl font-light tracking-tight text-neutral-900">studio.curated</h1>
                <VerifiedIcon />
                <button className="rounded-lg bg-neutral-100 px-6 py-1.5 text-xs font-semibold text-neutral-900 hover:bg-neutral-200 transition-colors">
                  Following
                </button>
              </div>

              {/* Data Analytics Metrics Hub Layout */}
              <div className="flex items-center justify-between border-y border-neutral-100 py-2.5 text-center text-xs text-neutral-600 sm:justify-start sm:gap-10 sm:border-0 sm:py-0 sm:text-left sm:text-sm">
                <div><span className="font-semibold text-neutral-900 block sm:inline">{feed.length}</span> posts</div>
                <div><span className="font-semibold text-neutral-900 block sm:inline">45.2k</span> followers</div>
                <div><span className="font-semibold text-neutral-900 block sm:inline">318</span> following</div>
              </div>

              {/* Desktop Bio Description Block Context */}
              <div className="hidden text-xs space-y-1 sm:block sm:text-sm text-neutral-700">
                <div className="font-semibold text-neutral-900">Studio Curated Products</div>
                <p className="opacity-90">Premium design matrices optimized for local and modern workflows. Handcrafted and verified structural essentials.</p>
                <a href="#shop" className="text-sky-900 font-medium block hover:underline">studio.curated.shop</a>
              </div>
            </div>
          </div>

          {/* Mobile Bio Description Block Context */}
          <div className="text-xs space-y-1 mt-4 sm:hidden text-neutral-700">
            <div className="font-semibold text-neutral-900">Studio Curated Products</div>
            <p className="opacity-90">Premium design matrices optimized for local and modern workflows.</p>
            <span className="text-sky-950 font-semibold block">studio.curated.shop</span>
          </div>
        </header>

        {/* SECTION 2: INSTAGRAM HIGHLIGHTS SEQUENCE CONTROLLER */}
        <section className="px-4 py-4 overflow-hidden border-b border-neutral-100">
          <div className="no-scrollbar flex gap-4 overflow-x-auto pb-2">
            {feed.map((item, idx) => (
              <button 
                key={item.id}
                onClick={() => { setIndex(idx); setViewMode("feed"); }}
                className="flex flex-col items-center gap-1.5 shrink-0 group focus:outline-none"
              >
                <div className={`h-14 w-14 rounded-full p-[1.5px] transition-transform active:scale-95 ${index === idx && viewMode === "feed" ? "bg-neutral-900" : "bg-neutral-200 group-hover:bg-neutral-400"}`}>
                  <div className="h-full w-full rounded-full bg-white p-0.5">
                    <img src={item.image} alt={item.title} className="h-full w-full object-cover rounded-full" />
                  </div>
                </div>
                <span className="text-[10px] text-neutral-600 truncate max-w-[64px] font-medium tracking-tight">
                  {item.title}
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* SECTION 3: TAB NAVIGATION FOR VIEWPORTS ALTERNATIVES */}
        <section className="flex items-center justify-center border-b border-neutral-200">
          <div className="flex w-full max-w-md justify-around">
            <button 
              onClick={() => setViewMode("grid")}
              className={`flex items-center gap-2 py-3 text-xs uppercase tracking-widest font-semibold border-t-2 -mt-px transition-colors ${viewMode === "grid" ? "border-neutral-900 text-neutral-900" : "border-transparent text-neutral-400"}`}
            >
              <GridIcon /> <span className="hidden sm:inline">Grid Catalog</span>
            </button>
            <button 
              onClick={() => setViewMode("feed")}
              className={`flex items-center gap-2 py-3 text-xs uppercase tracking-widest font-semibold border-t-2 -mt-px transition-colors ${viewMode === "feed" ? "border-neutral-900 text-neutral-900" : "border-transparent text-neutral-400"}`}
            >
              <FeedIcon /> <span className="hidden sm:inline">Featured Feed</span>
            </button>
          </div>
        </section>

        {/* TAB TARGET CONTROLLER PANELS AREA */}
        <div className="py-4">
          
          {viewMode === "grid" ? (
            /* COMPONENT INTERACTION 1: GRID GALLERY CATALOG CONTEXT */
            <section className="space-y-4 px-2 sm:px-0">
              {/* Category Submenu Taxonomy Filters */}
              <div className="no-scrollbar flex gap-1.5 overflow-x-auto pb-1 px-2">
                {collectionCategories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`whitespace-nowrap rounded-md px-3 py-1 text-xs font-semibold transition-all ${selectedCategory === cat ? "bg-neutral-900 text-white" : "bg-neutral-100 text-neutral-500 hover:bg-neutral-200"}`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {processedFeed.length === 0 ? (
                <div className="py-20 text-center text-neutral-400 border border-dashed border-neutral-200 rounded-xl">
                  <p className="text-sm font-medium">No posts matched selected pipeline</p>
                </div>
              ) : (
                <div className="grid grid-cols-3 gap-1 sm:gap-6">
                  {processedFeed.map((item) => (
                    <div 
                      key={item.id} 
                      onClick={() => {
                        const originalIndex = feed.findIndex(f => f.id === item.id);
                        if(originalIndex !== -1) setIndex(originalIndex);
                        setViewMode("feed");
                      }}
                      className="group relative aspect-square w-full bg-neutral-100 overflow-hidden cursor-pointer"
                    >
                      <img src={item.image} alt={item.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                      
                      {/* Native Shop Overlay Indicator Icon on Hover */}
                      <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4 text-white font-bold text-sm">
                        <span className="flex items-center gap-1">
                          <HeartIcon filled={likedIds.includes(item.id)} className="w-5 h-5 text-white" /> {item.likes + (likedIds.includes(item.id) ? 1 : 0)}
                        </span>
                        <span className="flex items-center gap-0.5 bg-neutral-900/40 p-1.5 rounded-full backdrop-blur-xs">
                          <ShoppingBagIcon className="w-4 h-4" />
                        </span>
                      </div>

                      {/* Status Miniature Flag */}
                      <div className="absolute top-2 right-2 sm:top-3 sm:right-3">
                        <span className="bg-neutral-900/75 backdrop-blur-xs text-[8px] sm:text-[10px] font-medium text-white px-1.5 py-0.5 rounded-sm uppercase tracking-wider">
                          {item.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          ) : (
            /* COMPONENT INTERACTION 2: INSTAGRAM SINGLE POST DETAIL VIEW */
            <section className="px-4 max-w-xl mx-auto animate-in fade-in duration-200">
              <article className="border border-neutral-200 bg-white rounded-md overflow-hidden shadow-xs">
                
                {/* Post Creator Brand Row Header */}
                <div className="flex items-center justify-between p-3 border-b border-neutral-100">
                  <div className="flex items-center gap-2.5">
                    <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-amber-400 via-rose-500 to-purple-600 p-[1.5px]">
                      <div className="h-full w-full rounded-full bg-white p-0.5">
                        <div className="h-full w-full rounded-full bg-neutral-900 flex items-center justify-center text-[10px]">✨</div>
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center gap-1">
                        <span className="text-xs font-semibold text-neutral-900">studio.curated</span>
                        <VerifiedIcon />
                      </div>
                      <p className="text-[9px] text-neutral-400 font-medium tracking-tight">Original Content Product</p>
                    </div>
                  </div>
                  <span className="text-[10px] font-semibold text-neutral-400 uppercase tracking-widest bg-neutral-50 px-2 py-1 rounded">
                    {currentProduct.category}
                  </span>
                </div>

                {/* Main Action Post Image */}
                <div className="relative aspect-square w-full bg-neutral-50 overflow-hidden group">
                  <img src={currentProduct.image} alt={currentProduct.title} className="h-full w-full object-cover" />
                  
                  {/* Dynamic Shopping Tag Popup Interactive Component */}
                  <div className="absolute bottom-4 left-4 animate-bounce">
                    <div className="bg-neutral-900/90 backdrop-blur-xs text-white rounded-lg p-2 flex items-center gap-3 shadow-md border border-neutral-800">
                      <div>
                        <p className="text-[10px] font-bold truncate max-w-[120px]">{currentProduct.title}</p>
                        <p className="text-xs font-mono font-semibold text-neutral-300">₦{currentProduct.price.toLocaleString("en-NG")}</p>
                      </div>
                      <button 
                        onClick={() => handleAddToCart(currentProduct)}
                        className="bg-white text-neutral-900 text-[10px] uppercase tracking-wider font-black px-2.5 py-1.5 rounded-md active:scale-95 transition-transform"
                      >
                        Buy
                      </button>
                    </div>
                  </div>
                </div>

                {/* Action Controls Bar Layout Grid */}
                <div className="p-3 space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <button onClick={() => toggleLike(currentProduct.id)} className="transition-transform active:scale-75">
                        <HeartIcon filled={likedIds.includes(currentProduct.id)} className="w-6 h-6" />
                      </button>
                      <button onClick={() => handleAddToCart(currentProduct)} className="text-neutral-900 transition-transform active:scale-75">
                        <ShoppingBagIcon className="w-6 h-6" />
                      </button>
                    </div>
                    
                    <span className="bg-rose-50 text-rose-600 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                      {currentProduct.status}
                    </span>
                  </div>

                  {/* Likes Computation Metric Row */}
                  <div className="text-xs font-semibold text-neutral-900">
                    {(currentProduct.likes + (likedIds.includes(currentProduct.id) ? 1 : 0)).toLocaleString()} likes
                  </div>

                  {/* Caption & Metadata Blocks Interface */}
                  <div className="text-xs space-y-1 text-neutral-800 leading-relaxed">
                    <p>
                      <span className="font-semibold text-neutral-900 mr-2">studio.curated</span>
                      <span className="font-medium text-neutral-900 underline mr-1.5">[{currentProduct.title}]</span>
                      {currentProduct.description}
                    </p>
                    <p className="text-[10px] text-neutral-400 font-semibold uppercase tracking-wider pt-1">
                      2 days ago • Shop Collection Integration
                    </p>
                  </div>
                </div>

                {/* Direct Checkout Quick Action Desk Bottom Bar */}
                <div className="bg-neutral-50 p-3 border-t border-neutral-100 flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-neutral-500">Instant Execution Bag Delivery</span>
                  <button 
                    onClick={() => handleAddToCart(currentProduct)}
                    className="bg-neutral-900 text-white rounded-md text-xs uppercase tracking-widest font-bold px-5 py-2 hover:bg-neutral-800 transition-colors"
                  >
                    Add Bag • ₦{currentProduct.price.toLocaleString("en-NG")}
                  </button>
                </div>
              </article>
            </section>
          )}

        </div>
      </main>

      {/* OVERLAY COMPONENT: LUXURY INSTAGRAM BOTTOM MODAL DRAWER CART */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs animate-in fade-in duration-200 px-4">
          <div className="absolute inset-0" onClick={() => setIsCartOpen(false)} />
          
          <div className="bg-white rounded-xl w-full max-w-md flex flex-col overflow-hidden shadow-2xl relative z-10 border border-neutral-100 animate-in zoom-in-95 duration-200">
            
            {/* Modal Window Header Section */}
            <div className="flex items-center justify-between border-b border-neutral-200 px-4 py-3 bg-neutral-50">
              <span className="text-xs font-bold uppercase tracking-widest text-neutral-800 flex items-center gap-1.5">
                <ShoppingBagIcon className="w-4 h-4" /> Shopping Bag ({cartCount})
              </span>
              <button onClick={() => setIsCartOpen(false)} className="text-neutral-500 hover:text-neutral-900 p-1">
                <CloseIcon />
              </button>
            </div>

            {/* List Loop Context Grid */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 max-h-[60vh] no-scrollbar">
              {cart.length === 0 ? (
                <div className="text-center py-12 text-neutral-400">
                  <p className="text-xs font-semibold uppercase tracking-wider">Your bag is currently empty</p>
                </div>
              ) : (
                cart.map((cartItem) => (
                  <div key={cartItem.id} className="flex items-center gap-3 rounded-lg border border-neutral-100 p-2 bg-white">
                    <img src={cartItem.image} alt={cartItem.title} className="h-12 w-12 rounded object-cover shrink-0" />
                    <div className="flex-1 min-w-0">
                      <h4 className="text-xs font-bold text-neutral-900 truncate">{cartItem.title}</h4>
                      <div className="text-xs font-mono font-bold text-neutral-500 mt-0.5">
                        ₦{(cartItem.price * cartItem.quantity).toLocaleString("en-NG")}
                      </div>
                    </div>
                    
                    {/* Native Increments Grid Modulators */}
                    <div className="flex items-center gap-1 border border-neutral-200 rounded bg-neutral-50 p-0.5">
                      <button onClick={() => updateQuantity(cartItem.id, -1)} className="h-5 w-5 font-bold flex items-center justify-center text-xs text-neutral-600 hover:bg-white rounded">-</button>
                      <span className="text-xs font-mono font-bold w-4 text-center text-neutral-800">{cartItem.quantity}</span>
                      <button onClick={() => updateQuantity(cartItem.id, 1)} className="h-5 w-5 font-bold flex items-center justify-center text-xs text-neutral-600 hover:bg-white rounded">+</button>
                    </div>

                    <button onClick={() => updateQuantity(cartItem.id, -cartItem.quantity)} className="text-neutral-400 hover:text-rose-600 p-1">
                      <TrashIcon />
                    </button>
                  </div>
                ))
              )}
            </div>

            {/* Total Calculations Action Footbar */}
            {cart.length > 0 && (
              <div className="border-t border-neutral-200 bg-neutral-50 p-4 space-y-3">
                <div className="flex justify-between text-xs font-bold uppercase tracking-wider text-neutral-900">
                  <span>Subtotal Matrix</span>
                  <span className="font-mono text-sm">₦{cartSubtotal.toLocaleString("en-NG")}</span>
                </div>
                <button className="w-full rounded-md bg-neutral-900 py-3 text-center text-xs font-bold uppercase tracking-widest text-white shadow-md active:scale-98 transition-transform hover:bg-neutral-800">
                  Proceed To Secure Checkout
                </button>
              </div>
            )}

          </div>
        </div>
      )}

    </div>
  );
}
