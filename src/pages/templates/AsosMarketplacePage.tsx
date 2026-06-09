import { useMemo, useState } from "react";
import { getThemeById } from "@/data/mvp";
import { PreviewVendorIdentity, previewVendorProfiles } from "./previewVendorIdentity";
import { 
  ShoppingBag, 
  Search, 
  User, 
  Heart, 
  X, 
  Trash2, 
  SlidersHorizontal 
} from "lucide-react";

const items = [
  { id: "a1", title: "Relaxed Blazer", price: 32000, category: "Women", image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80" },
  { id: "a2", title: "Wide-Leg Denim", price: 21000, category: "Women", image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=900&q=80" },
  { id: "a3", title: "Campus Hoodie", price: 14500, category: "Men", image: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=900&q=80" },
  { id: "a4", title: "Soft Trainers", price: 28000, category: "Shoes", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80" },
  { id: "a5", title: "Crossbody Pouch", price: 16000, category: "Bags", image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=900&q=80" },
  { id: "a6", title: "Statement Earrings", price: 8800, category: "Accessories", image: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=900&q=80" },
];

const filters = ["All", "Women", "Men", "Shoes", "Bags", "Accessories"];

interface CartItem {
  id: string;
  title: string;
  price: number;
  image: string;
  quantity: number;
  category: string;
}

export default function AsosMarketplacePage() {
  const theme = getThemeById("marketplace-classic");
  const vendor = previewVendorProfiles["asos-marketplace"];
  const [filter, setFilter] = useState("All");
  const [query, setQuery] = useState("");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Filter logic
  const visible = useMemo(() => {
    return items.filter((item) => {
      const matchesCategory = filter === "All" || item.category === filter;
      const matchesSearch = item.title.toLowerCase().includes(query.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [filter, query]);

  // Cart Handlers
  const addToCart = (product: typeof items[0]) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.id === product.id);
      if (existing) {
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart((prevCart) =>
      prevCart
        .map((item) => {
          if (item.id === id) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const cartSubtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <div className="min-h-screen bg-slate-50 antialiased selection:bg-black selection:text-white" style={{ color: theme.text, fontFamily: theme.bodyFontFamily }}>
      
      {/* HEADER SECTION */}
      <header className="sticky top-0 z-40 border-b bg-white/95 backdrop-blur-md" style={{ borderColor: theme.border }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between gap-4">
            
            {/* Logo */}
            <a href="#" className="whitespace-nowrap text-xl font-black tracking-tighter uppercase sm:text-2xl">
              VIBE<span style={{ color: theme.accent }}>.</span>MARKET
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-6 text-sm font-semibold tracking-wide text-neutral-600">
              <a href="#" className="hover:text-black transition-colors">New Drops</a>
              <a href="#" className="hover:text-black transition-colors">Brands</a>
              <a href="#" className="hover:text-black transition-colors">Trending</a>
            </nav>

            {/* Search Box - Visible on Tablet / Desktop */}
            <div className="relative hidden md:block max-w-xs lg:max-w-md flex-1">
              <div className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center text-neutral-400">
                <Search className="h-4 w-4" />
              </div>
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search items, brands..."
                className="w-full rounded-full bg-neutral-100 py-2 pl-10 pr-4 text-sm outline-none transition-all placeholder:text-neutral-400 focus:bg-white focus:ring-2 focus:ring-black"
              />
            </div>

            {/* Header User/Cart Triggers */}
            <div className="flex items-center gap-2 sm:gap-4">
              <button className="rounded-full p-2 hover:bg-neutral-100 transition-colors hidden sm:inline-flex">
                <User className="h-5 w-5 text-neutral-700" />
              </button>
              <button className="rounded-full p-2 hover:bg-neutral-100 transition-colors hidden sm:inline-flex">
                <Heart className="h-5 w-5 text-neutral-700" />
              </button>
              
              {/* Shopping Bag Button */}
              <button 
                onClick={() => setIsCartOpen(true)}
                className="relative flex items-center gap-2 rounded-full bg-neutral-900 px-3.5 py-2 text-white transition-all active:scale-95 hover:bg-neutral-800"
              >
                <ShoppingBag className="h-4 w-4" />
                <span className="text-xs font-bold tracking-wider uppercase hidden sm:inline">Bag</span>
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white ring-2 ring-white">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* MOBILE SEARCH STACK (Only visible on mobile screens) */}
      <div className="block border-b bg-white p-4 md:hidden">
        <div className="relative">
          <div className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-neutral-400">
            <Search className="h-4 w-4" />
          </div>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search catalog..."
            className="w-full rounded-xl bg-neutral-100 py-2.5 pl-9 pr-4 text-sm outline-none placeholder:text-neutral-400 focus:bg-neutral-50"
          />
        </div>
      </div>

      {/* CATALOG CONTAINER AREA */}
      <main className="mx-auto max-w-7xl px-4 py-6 sm:py-8 sm:px-6 lg:px-8">
        
        <PreviewVendorIdentity vendor={vendor} theme={theme} />

        {/* Banner Row - Fully Stacked on Mobile */}
        <div className="mb-6 flex flex-col gap-3 border-b pb-6 md:mb-8 md:flex-row md:items-end md:justify-between" style={{ borderColor: theme.border }}>
          <div className="flex flex-col">
            <span className="text-[10px] font-black uppercase tracking-[0.3em]" style={{ color: theme.muted }}>
              Curated Marketplace / {filter}
            </span>
            <h1 className="mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl md:text-4xl">
              {filter === "All" ? "Discover Everything" : filter}
            </h1>
          </div>
          <p className="text-sm text-neutral-500 max-w-sm md:text-right">
            Showing {visible.length} premium pieces chosen for contemporary silhouette.
          </p>
        </div>

        {/* Responsive Grid Split: Sticky columns on desktop, strict stacks on mobile */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-8">
          
          {/* CATEGORY FILTERS SIDEBAR / TRACK STACK */}
          <aside className="w-full shrink-0 lg:sticky lg:top-24 lg:w-[240px]">
            {/* Desktop Vertical Category Layout */}
            <div className="hidden lg:block">
              <h2 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-neutral-400 mb-4">
                <SlidersHorizontal className="h-3.5 w-3.5" /> Filter Categories
              </h2>
              <div className="flex flex-col gap-1">
                {filters.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setFilter(cat)}
                    className={`group flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-semibold transition-all ${
                      filter === cat 
                        ? "bg-neutral-900 text-white" 
                        : "text-neutral-600 hover:bg-neutral-100 hover:text-black"
                    }`}
                  >
                    <span>{cat}</span>
                    <span className={`text-xs ${filter === cat ? "text-neutral-300" : "text-neutral-400 group-hover:text-black"}`}>
                      ({cat === "All" ? items.length : items.filter(i => i.category === cat).length})
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Mobile/Tablet Category Horizontally Scrollable Pills (No Wrap Overlap) */}
            <div className="overflow-x-auto pb-2 -mx-4 px-4 flex gap-2 scrollbar-none snap-x snap-mandatory lg:hidden">
              {filters.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`snap-center whitespace-nowrap rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider border transition-all ${
                    filter === cat
                      ? "bg-black text-white border-black"
                      : "bg-white text-neutral-700 border-neutral-200 shadow-sm"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </aside>

          {/* DYNAMIC COMPONENT MATRIX TRACK */}
          <section className="w-full flex-1">
            {visible.length === 0 ? (
              <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed py-16 text-center sm:py-24" style={{ borderColor: theme.border }}>
                <div className="rounded-full bg-neutral-100 p-4">
                  <Search className="h-6 w-6 text-neutral-400" />
                </div>
                <h3 className="mt-4 text-base font-bold">No results found</h3>
                <p className="mt-1 text-sm text-neutral-500 max-w-xs px-4">We couldn't find matches for "{query}". Try checking filters.</p>
                <button onClick={() => { setQuery(""); setFilter("All"); }} className="mt-4 rounded-full bg-black px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white">Reset Filters</button>
              </div>
            ) : (
              /* Core Matrix Structure: 1 column on smallest viewports, scaling clean with 0 grid items collision */
              <div className="grid gap-4 grid-cols-1 xs:grid-cols-2 sm:gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {visible.map((item) => (
                  <article key={item.id} className="group relative flex flex-col overflow-hidden bg-white rounded-2xl border transition-all duration-300 hover:shadow-md" style={{ borderColor: theme.border }}>
                    
                    {/* Media Aspect Framework Wrapper */}
                    <div className="relative aspect-[3/4] w-full overflow-hidden bg-neutral-100 shrink-0">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                        loading="lazy"
                      />
                      <span className="absolute left-2.5 top-2.5 rounded-md bg-white/90 px-2 py-1 text-[9px] font-black uppercase tracking-wider shadow-sm backdrop-blur-[2px]">
                        {item.category}
                      </span>
                    </div>

                    {/* Metadata Text Details Stack - Explicit vertical stacking, no horizontal strings */}
                    <div className="flex flex-1 flex-col p-4 justify-between gap-3">
                      <div className="flex flex-col gap-1">
                        <h3 className="text-sm font-bold text-neutral-800 line-clamp-1 group-hover:text-black">
                          {item.title}
                        </h3>
                        <p className="text-base font-black tracking-tight" style={{ color: theme.accent }}>
                          ₦{item.price.toLocaleString("en-NG")}
                        </p>
                      </div>
                      
                      <button
                        onClick={() => addToCart(item)}
                        className="w-full rounded-xl bg-neutral-100 py-2.5 text-center text-xs font-bold uppercase tracking-wider text-black transition-colors active:scale-95 hover:bg-black hover:text-white"
                      >
                        Add to bag
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        </div>
      </main>

      {/* SHOPPING BAG FLYOUT DRAWER */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden" role="dialog" aria-modal="true">
          {/* Backdrop Mask */}
          <div className="absolute inset-0 bg-neutral-900/40 backdrop-blur-sm transition-opacity" onClick={() => setIsCartOpen(false)} />
          
          <div className="absolute inset-y-0 right-0 flex max-w-full pl-4">
            <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col h-full">
              
              {/* Drawer Controls Header */}
              <div className="flex items-center justify-between border-b px-4 py-5 sm:px-6">
                <h2 className="text-base sm:text-lg font-bold flex items-center gap-2">
                  <ShoppingBag className="h-5 w-5" /> Your Shopping Bag ({cartCount})
                </h2>
                <button onClick={() => setIsCartOpen(false)} className="rounded-full p-1.5 text-neutral-400 hover:bg-neutral-100 hover:text-neutral-500 transition-colors">
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Drawer Dynamic Body Scroll Stack */}
              <div className="flex-1 overflow-y-auto px-4 py-4 sm:px-6 space-y-4">
                {cart.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-full text-center py-12">
                    <ShoppingBag className="h-12 w-12 text-neutral-300 stroke-[1.5]" />
                    <p className="mt-4 text-sm font-semibold text-neutral-900">Your bag is empty</p>
                    <p className="mt-1 text-xs text-neutral-400 max-w-[240px]">Fill it with pieces from our marketplace collection.</p>
                  </div>
                ) : (
                  cart.map((item) => (
                    <div key={item.id} className="flex items-start gap-3 rounded-2xl border p-3" style={{ borderColor: theme.border }}>
                      <img src={item.image} alt={item.title} className="h-20 w-16 rounded-xl object-cover bg-neutral-50 shrink-0" />
                      
                      <div className="flex-1 min-w-0 flex flex-col gap-1">
                        <h4 className="text-xs sm:text-sm font-bold text-neutral-900 truncate">{item.title}</h4>
                        <p className="text-[10px] text-neutral-400 uppercase tracking-wider">{item.category}</p>
                        <p className="text-sm font-black" style={{ color: theme.accent }}>
                          ₦{(item.price * item.quantity).toLocaleString("en-NG")}
                        </p>
                        
                        {/* Interactive Steps Stack Row */}
                        <div className="flex items-center gap-1 mt-1.5">
                          <button onClick={() => updateQuantity(item.id, -1)} className="h-7 w-7 rounded-lg bg-neutral-100 font-bold flex items-center justify-center hover:bg-neutral-200 active:scale-90 text-xs">-</button>
                          <span className="text-xs font-bold w-6 text-center">{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.id, 1)} className="h-7 w-7 rounded-lg bg-neutral-100 font-bold flex items-center justify-center hover:bg-neutral-200 active:scale-90 text-xs">+</button>
                        </div>
                      </div>

                      <button onClick={() => removeFromCart(item.id)} className="text-neutral-300 hover:text-red-500 p-1.5 transition-colors shrink-0">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))
                )}
              </div>

              {/* Sticky Action Footer Stack */}
              {cart.length > 0 && (
                <div className="border-t bg-neutral-50 p-4 sm:p-6 pb-safe-bottom" style={{ borderColor: theme.border }}>
                  <div className="flex justify-between text-sm sm:text-base font-bold text-neutral-900">
                    <span>Subtotal</span>
                    <span>₦{cartSubtotal.toLocaleString("en-NG")}</span>
                  </div>
                  <p className="mt-1 text-[11px] text-neutral-400 leading-normal">Shipping and dynamic processing calculated during secure checkout validation.</p>
                  <div className="mt-4 sm:mt-6">
                    <button className="w-full rounded-full bg-black py-3.5 text-center text-xs sm:text-sm font-bold uppercase tracking-wider text-white shadow-sm transition-all active:scale-95 hover:bg-neutral-800">
                      Proceed To Checkout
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
