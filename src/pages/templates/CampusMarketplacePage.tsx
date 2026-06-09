import { useMemo, useState } from "react";
import { getThemeById } from "@/data/mvp";
import { PreviewVendorIdentity, previewVendorProfiles } from "./previewVendorIdentity";

const listings = [
  { id: "c1", title: "Student Tote Bag", price: 9500, image: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=900&q=80", badge: "Popular", condition: "Like New", location: "Main Campus Lodge" },
  { id: "c2", title: "Lecture Notes Pack", price: 2400, image: "https://images.unsplash.com/photo-1491528323818-fdd1c80d9b1c?auto=format&fit=crop&w=900&q=80", badge: "New", condition: "Digital Copy", location: "Engineering Block" },
  { id: "c3", title: "Minimalist Dorm Lamp", price: 6800, image: "https://images.unsplash.com/photo-1517705008128-361805f42e86?auto=format&fit=crop&w=900&q=80", badge: "Hot", condition: "Good Condition", location: "Male Hostel B" },
];

interface CartItem {
  id: string;
  title: string;
  price: number;
  image: string;
  quantity: number;
}

// Compact Tree-Shaking Guarded SVGs
const SearchIcon = () => (
  <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
);
const ChatIcon = () => (
  <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
);
const ShoppingBagIcon = () => (
  <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
);
const LocationIcon = () => (
  <svg className="w-3 h-3 text-neutral-400 shrink-0" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
);
const CloseIcon = () => (
  <svg className="w-5 h-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
);
const TrashIcon = () => (
  <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>
);

export default function CampusMarketplacePage() {
  const theme = getThemeById("campus-vibes");
  const vendor = previewVendorProfiles["campus-marketplace"];
  const [query, setQuery] = useState("");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const filteredListings = useMemo(() => {
    return listings.filter((item) => 
      item.title.toLowerCase().includes(query.toLowerCase())
    );
  }, [query]);

  const handleAddToBag = (item: typeof listings[0]) => {
    setCart((prev) => {
      const exists = prev.find((i) => i.id === item.id);
      if (exists) {
        return prev.map((i) => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { id: item.id, title: item.title, price: item.price, image: item.image, quantity: 1 }];
    });
  };

  const updateQuantity = (id: string, change: number) => {
    setCart((prev) => prev.map((item) => {
      if (item.id === id) {
        const nextQty = item.quantity + change;
        return nextQty > 0 ? { ...item, quantity: nextQty } : null;
      }
      return item;
    }).filter(Boolean) as CartItem[]);
  };

  const totalItems = cart.reduce((acc, curr) => acc + curr.quantity, 0);
  const subtotal = cart.reduce((acc, curr) => acc + (curr.price * curr.quantity), 0);

  return (
    <div className="min-h-screen bg-neutral-50 antialiased pb-24 lg:pb-12" style={{ color: theme.text, fontFamily: theme.bodyFontFamily }}>
      <div className="mx-auto max-w-7xl px-4 pt-4 sm:px-6 lg:px-8">
        <PreviewVendorIdentity vendor={vendor} theme={theme} />
      </div>
      
      {/* GLOBAL HIGH-DENSITY MARKETPLACE NAVIGATION HEADER */}
      <nav className="sticky top-0 z-40 w-full border-b bg-white px-4 py-3 shadow-2xs" style={{ borderColor: theme.border }}>
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          
          {/* Logo Brand */}
          <div className="flex items-center gap-2 shrink-0">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-neutral-900 text-xs font-black text-white">
              CC
            </div>
            <span className="hidden text-sm font-black uppercase tracking-wider md:inline">
              Campus<span className="text-neutral-500">Cart</span>
            </span>
          </div>

          {/* Fully Integrated Inline Central Search Bar */}
          <div className="relative w-full max-w-xl flex-1">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search textbooks, fashion, dorm gear..."
              className="w-full rounded-xl border bg-neutral-50 px-4 py-2.5 pl-10 text-xs font-medium text-neutral-800 outline-none transition-all placeholder:text-neutral-400 focus:border-neutral-900 focus:bg-white"
              style={{ borderColor: theme.border }}
            />
            <div className="absolute left-3.5 top-3 text-neutral-400">
              <SearchIcon />
            </div>
          </div>

          {/* Desktop Navigation Interactions */}
          <div className="flex items-center gap-2 shrink-0">
            <button 
              onClick={() => setIsCartOpen(true)}
              className="relative flex h-9 items-center gap-2 rounded-xl border bg-white px-4 text-xs font-bold text-neutral-700 hover:bg-neutral-50"
              style={{ borderColor: theme.border }}
            >
              <ShoppingBagIcon />
              <span className="hidden md:inline">Bag</span>
              {totalItems > 0 && (
                <span className="rounded-md bg-neutral-950 px-1.5 py-0.5 text-[10px] font-black font-mono text-white">
                  {totalItems}
                </span>
              )}
            </button>
          </div>

        </div>
      </nav>

      {/* COMPACT APP SCREEN BODY ARCHITECTURE */}
      <main className="mx-auto max-w-7xl px-4 py-4 sm:py-6 lg:grid lg:grid-cols-[240px_1fr] lg:gap-6">
        
        {/* LEFT-RAIL SYSTEM CONTROLS (Hidden on mobile streams for desktop viewport balance) */}
        <aside className="hidden space-y-4 lg:block">
        
         
        </aside>

        {/* INTERACTIVE COMPACT FEED MATRIX */}
        <section className="space-y-4">
          
          {/* Active Context Bar */}
          <div className="flex items-center justify-between border-b border-neutral-200/60 pb-2">
            <h2 className="text-xs font-black uppercase tracking-widest text-neutral-400">
              Recent Activity Feed
            </h2>
            <span className="text-xs font-bold text-neutral-500">{filteredListings.length} items verified</span>
          </div>

          {filteredListings.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed bg-white py-16 text-center" style={{ borderColor: theme.border }}>
              <p className="text-xs font-bold uppercase tracking-wider text-neutral-400">No student listings found</p>
              <button onClick={() => setQuery("")} className="mt-2 text-xs font-bold text-neutral-900 underline">Clear Filters</button>
            </div>
          ) : (
            /* Responsive Adaptive Grid Matrix */
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-3">
              {filteredListings.map((item) => (
                <article 
                  key={item.id} 
                  className="group flex flex-col overflow-hidden rounded-xl border bg-white transition-all hover:border-neutral-300 hover:shadow-xs" 
                  style={{ borderColor: theme.border }}
                >
                  
                  {/* Strict Fixed Visual Layout Layer Block */}
                  <div className="relative aspect-square w-full overflow-hidden bg-neutral-50">
                    <img 
                      src={item.image} 
                      alt={item.title} 
                      className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-102"
                      loading="lazy" 
                    />
                    
                    {/* Badge Pill Layer Overlay */}
                    <div className="absolute top-2 left-2 flex flex-col gap-1">
                      <span className="rounded-md bg-white/95 backdrop-blur-md px-1.5 py-0.5 text-[9px] font-black uppercase tracking-wider text-neutral-800 shadow-2xs">
                        {item.badge}
                      </span>
                    </div>

                    {/* Condition Pill Layer Overlay */}
                    <span className="absolute bottom-2 right-2 rounded bg-neutral-900/80 px-1.5 py-0.5 text-[9px] font-semibold text-white backdrop-blur-xs">
                      {item.condition}
                    </span>
                  </div>

                  {/* High Density Information Stack */}
                  <div className="flex flex-1 flex-col p-3">
                    <div className="flex-1">
                      {/* Campus Node Specific Location Bar */}
                      <div className="flex items-center gap-1 text-[10px] text-neutral-400">
                        <LocationIcon />
                        <span className="truncate font-medium">{item.location}</span>
                      </div>
                      
                      <h3 className="mt-1 text-xs font-bold text-neutral-800 line-clamp-2 group-hover:text-neutral-900 leading-tight">
                        {item.title}
                      </h3>
                    </div>

                    {/* High Intensity Pricing Layout Engine */}
                    <div className="mt-2 pt-2 border-t border-neutral-50 flex items-center justify-between gap-1">
                      <div className="text-sm font-black font-mono tracking-tight text-neutral-900">
                        ₦{item.price.toLocaleString("en-NG")}
                      </div>

                      {/* Direct Native Compact App Action Arrays */}
                      <div className="flex items-center gap-1">
                        <button className="flex h-7 w-7 items-center justify-center rounded-lg bg-neutral-100 text-neutral-700 hover:bg-neutral-200 transition-colors" title="Chat with seller">
                          <ChatIcon />
                        </button>
                        <button 
                          onClick={() => handleAddToBag(item)}
                          className="rounded-lg bg-neutral-900 px-2.5 py-1.5 text-[10px] font-black uppercase tracking-wider text-white hover:bg-neutral-800"
                        >
                          Buy
                        </button>
                      </div>
                    </div>

                  </div>

                </article>
              ))}
            </div>
          )}
        </section>

      </main>

      {/* FULLY FUNCTIONAL RESPONSIVE OVERLAY SIDEPANEL DRAWER */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden" role="dialog" aria-modal="true">
          <div className="absolute inset-0 bg-neutral-950/40 backdrop-blur-xs transition-opacity" onClick={() => setIsCartOpen(false)} />
          
          <div className="absolute inset-y-0 right-0 flex max-w-full pl-10">
            <div className="w-screen max-w-md transform bg-white flex flex-col h-full shadow-2xl animate-in slide-in-from-right duration-150">
              
              <div className="flex items-center justify-between border-b border-neutral-100 px-4 py-4 bg-neutral-50/50">
                <h2 className="text-xs font-black uppercase tracking-widest text-neutral-500 flex items-center gap-2">
                  <ShoppingBagIcon /> My Trade Basket ({totalItems})
                </h2>
                <button onClick={() => setIsCartOpen(false)} className="rounded-full p-1 text-neutral-400 hover:bg-neutral-100">
                  <CloseIcon />
                </button>
              </div>

              {/* Dynamic Basket Stream Container */}
              <div className="flex-1 overflow-y-auto px-4 py-4 space-y-2.5">
                {cart.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-full text-center py-12 text-neutral-400">
                    <span className="text-2xl">🛍️</span>
                    <p className="mt-2 text-xs font-bold uppercase tracking-wider">Your trade selection is empty</p>
                  </div>
                ) : (
                  cart.map((cartItem) => (
                    <div key={cartItem.id} className="flex items-center gap-3 rounded-xl border p-2 bg-white" style={{ borderColor: theme.border }}>
                      <img src={cartItem.image} alt={cartItem.title} className="h-12 w-12 rounded-lg object-cover bg-neutral-50 shrink-0" />
                      <div className="flex-1 min-w-0">
                        <h4 className="text-xs font-bold text-neutral-800 truncate">{cartItem.title}</h4>
                        <div className="text-xs font-mono font-black text-neutral-900 mt-0.5">
                          ₦{(cartItem.price * cartItem.quantity).toLocaleString("en-NG")}
                        </div>
                        {/* Incrementor Array Elements */}
                        <div className="flex items-center gap-2 mt-1.5">
                          <button onClick={() => updateQuantity(cartItem.id, -1)} className="h-4 w-4 rounded bg-neutral-100 font-black flex items-center justify-center text-[10px] text-neutral-600">-</button>
                          <span className="text-xs font-mono font-bold w-4 text-center">{cartItem.quantity}</span>
                          <button onClick={() => updateQuantity(cartItem.id, 1)} className="h-4 w-4 rounded bg-neutral-100 font-black flex items-center justify-center text-[10px] text-neutral-600">+</button>
                        </div>
                      </div>
                      <button onClick={() => updateQuantity(cartItem.id, -cartItem.quantity)} className="text-neutral-300 hover:text-neutral-500 p-1 shrink-0">
                        <TrashIcon />
                      </button>
                    </div>
                  ))
                )}
              </div>

              {/* Sticky Summary Card */}
              {cart.length > 0 && (
                <div className="border-t bg-neutral-50 p-4 border-neutral-100">
                  <div className="flex justify-between text-xs font-black uppercase tracking-wider text-neutral-800">
                    <span>Est. Total Due</span>
                    <span className="font-mono text-base text-neutral-900">₦{subtotal.toLocaleString("en-NG")}</span>
                  </div>
                  <button className="w-full mt-3 rounded-xl bg-neutral-900 py-3 text-center text-xs font-black uppercase tracking-widest text-white shadow-xs transition-transform active:scale-98">
                    Propose Swap / Purchase
                  </button>
                </div>
              )}

            </div>
          </div>
        </div>
      )}

      {/* MOBILE FLOATING INTERACTION TAB BAR (Mimics native application design safely) */}
      {totalItems > 0 && (
        <div className="fixed bottom-4 inset-x-4 z-40 lg:hidden">
          <button 
            onClick={() => setIsCartOpen(true)}
            className="w-full flex items-center justify-between rounded-xl bg-neutral-900 p-3.5 text-xs font-black uppercase tracking-widest text-white shadow-xl"
          >
            <span className="flex items-center gap-2">
              <ShoppingBagIcon />
              Open Marketplace Bag ({totalItems})
            </span>
            <span className="font-mono text-xs bg-neutral-800 px-2 py-0.5 rounded">₦{subtotal.toLocaleString("en-NG")}</span>
          </button>
        </div>
      )}

    </div>
  );
}
