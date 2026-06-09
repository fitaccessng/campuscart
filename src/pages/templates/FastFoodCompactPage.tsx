import { useState, useMemo } from "react";
import { getThemeById } from "@/data/mvp";
import { PreviewVendorIdentity, previewVendorProfiles } from "./previewVendorIdentity";

// Real-world food app catalog structure
const FOOD_PRODUCTS = [
  { id: "p1", title: "Refuel Max Chicken Meal", price: 4500, category: "Meals", rating: "4.8", reviews: 120, time: "15-25 min", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80", description: "Two crispy fried chicken pieces served with spicy rice, chips, and a cold drink." },
  { id: "p2", title: "The Big Crunch Burger", price: 3800, category: "Burgers", rating: "4.7", reviews: 95, time: "10-20 min", image: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=800&q=80", description: "Crispy chicken breast fillet stacked with fresh lettuce, creamy mayo, and cheese." },
  { id: "p3", title: "Fiesta Pepperoni Pizza", price: 6200, category: "Pizza", rating: "4.9", reviews: 210, time: "20-30 min", image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80", description: "Classic tomato sauce, loaded with mozzarella cheese and extra spicy pepperoni slices." },
  { id: "p4", title: "Spicy Buffalo Wings (6pc)", price: 2900, category: "Sides", rating: "4.6", reviews: 64, time: "12-18 min", image: "https://images.unsplash.com/photo-1567620832903-9fc6debc209f?auto=format&fit=crop&w=800&q=80", description: "Tender chicken wings tossed in our signature hot sauce served with dip." },
  { id: "p5", title: "Large Sweet Potato Fries", price: 1800, category: "Sides", rating: "4.5", reviews: 42, time: "10-15 min", image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=800&q=80", description: "Crisp, golden sweet potato fries lightly seasoned with sea salt." },
  { id: "p6", title: "Ice Cold Vanilla Shake", price: 1500, category: "Drinks", rating: "4.8", reviews: 88, time: "5-10 min", image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=800&q=80", description: "Creamy vanilla soft serve blended perfectly with fresh whole milk." }
];

const APP_CATEGORIES = [
  { id: "all", name: "All Foods", icon: "🍱" },
  { id: "meals", name: "Meals", icon: "🍗" },
  { id: "burgers", name: "Burgers", icon: "🍔" },
  { id: "pizza", name: "Pizza", icon: "🍕" },
  { id: "sides", name: "Sides", icon: "🍟" },
  { id: "drinks", name: "Drinks", icon: "🥤" }
];

interface CartItem {
  id: string;
  title: string;
  price: number;
  image: string;
  quantity: number;
}

export default function FastFoodCatalogPage() {
  const theme = getThemeById("fast-food");
  const vendor = previewVendorProfiles["fast-food-compact"];
  const [selectedCategory, setSelectedCategory] = useState("All Foods");
  const [searchFilter, setSearchFilter] = useState("");
  const [cartState, setCartState] = useState<CartItem[]>([]);
  const [isCheckoutDrawerOpen, setIsCheckoutDrawerOpen] = useState(false);

  // Filter computation matching food platform UX
  const computedCatalog = useMemo(() => {
    return FOOD_PRODUCTS.filter((item) => {
      const matchCategory = selectedCategory === "All Foods" || item.category === selectedCategory;
      const matchSearch = item.title.toLowerCase().includes(searchFilter.toLowerCase()) || 
                          item.description.toLowerCase().includes(searchFilter.toLowerCase());
      return matchCategory && matchSearch;
    });
  }, [selectedCategory, searchFilter]);

  const addToCartEngine = (item: typeof FOOD_PRODUCTS[0]) => {
    setCartState((prev) => {
      const exist = prev.find((i) => i.id === item.id);
      if (exist) {
        return prev.map((i) => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { id: item.id, title: item.title, price: item.price, image: item.image, quantity: 1 }];
    });
  };

  const updateQuantityEngine = (id: string, amount: number) => {
    setCartState((prev) => prev.map((item) => {
      if (item.id === id) {
        const nextQty = item.quantity + amount;
        return nextQty > 0 ? { ...item, quantity: nextQty } : null;
      }
      return item;
    }).filter(Boolean) as CartItem[]);
  };

  const totalItemsCount = cartState.reduce((total, item) => total + item.quantity, 0);
  const orderSubtotal = cartState.reduce((total, item) => total + (item.price * item.quantity), 0);
  const baseDeliveryFee = totalItemsCount > 0 ? 800 : 0;
  const platformServiceFee = totalItemsCount > 0 ? 200 : 0;
  const grandTotalAmount = orderSubtotal + baseDeliveryFee + platformServiceFee;

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-neutral-900 antialiased">
      <div className="mx-auto max-w-7xl px-4 pt-4 sm:px-6 lg:px-8">
        <PreviewVendorIdentity vendor={vendor} theme={theme} />
      </div>
      
      {/* APP TOP BRAND & DELIVERY HEADER */}
      <nav className="sticky top-0 z-40 w-full border-b border-neutral-100 bg-white px-4 py-3 shadow-xs">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          
          {/* Location Delivery Selector Component */}
          <div className="flex flex-col">
            <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">Delivering To</span>
            <div className="flex items-center gap-1 cursor-pointer">
              <span className="text-sm font-black text-neutral-900">Your Current Location</span>
              <svg className="w-3.5 h-3.5 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3"><path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" /></svg>
            </div>
          </div>

          {/* Desktop Central Integrated App Search */}
          <div className="relative hidden w-full max-w-md mx-4 md:block">
            <input
              type="text"
              value={searchFilter}
              onChange={(e) => setSearchFilter(e.target.value)}
              placeholder="Search dishes, restaurants or groceries..."
              className="w-full rounded-full border border-neutral-200 bg-neutral-50 px-5 py-2.5 pl-11 text-xs font-medium text-neutral-800 outline-none transition-all placeholder:text-neutral-400 focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-500/10"
            />
            <div className="absolute left-4 top-3 text-neutral-400">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.604 10.604Z" /></svg>
            </div>
          </div>

          {/* Desktop Basket Status Widget Trigger */}
          <button 
            onClick={() => setIsCheckoutDrawerOpen(true)}
            className="relative hidden items-center gap-2 rounded-full bg-emerald-600 px-5 py-2.5 text-xs font-black uppercase tracking-wider text-white shadow-md shadow-emerald-600/10 transition-all active:scale-95 hover:bg-emerald-700 lg:flex"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" /></svg>
            Cart
            {totalItemsCount > 0 && <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-black text-emerald-700">{totalItemsCount}</span>}
          </button>
        </div>
      </nav>

      {/* COMPACT STICKY SEARCH FOR MOBILE DEVICES */}
      <div className="sticky top-[57px] z-30 w-full bg-white px-4 py-2.5 shadow-xs border-b border-neutral-100 md:hidden">
        <div className="relative">
          <input
            type="text"
            value={searchFilter}
            onChange={(e) => setSearchFilter(e.target.value)}
            placeholder="What are you craving today?"
            className="w-full rounded-xl border border-neutral-200 bg-neutral-50 py-3 pl-11 pr-4 text-xs font-medium text-neutral-800 outline-none"
          />
          <div className="absolute left-4 top-3.5 text-neutral-400">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.604 10.604Z" /></svg>
          </div>
        </div>
      </div>

      {/* CORE CATALOG BODY MATRIX CONTAINER */}
      <main className="mx-auto max-w-6xl px-4 py-5 lg:grid lg:grid-cols-[1fr_320px] lg:gap-8 lg:py-8">
        
        <div>
          {/* HORIZONTAL SWIPE CATEGORY PILL LIST */}
          <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-4 sm:mx-0 sm:px-0">
            {APP_CATEGORIES.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.name)}
                className={`flex items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-xs font-bold transition-all border ${
                  selectedCategory === category.name
                    ? "bg-emerald-600 text-white border-emerald-600 shadow-sm"
                    : "bg-white text-neutral-600 border-neutral-200/80 hover:bg-neutral-50"
                }`}
              >
                <span className="text-sm">{category.icon}</span>
                {category.name}
              </button>
            ))}
          </div>

          {/* ACTIVE CATEGORY TITLE ROW */}
          <div className="mt-2 mb-4 flex items-center justify-between">
            <h1 className="text-base font-black uppercase tracking-wider text-neutral-800 sm:text-lg">
              {selectedCategory}
            </h1>
            <span className="text-xs font-bold text-neutral-400">{computedCatalog.length} Options near you</span>
          </div>

          {/* FOOD E-COMMERCE LISTING RENDER GRID */}
          {computedCatalog.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center bg-white border border-neutral-100 rounded-2xl">
              <span className="text-3xl">🍲</span>
              <p className="mt-2 text-xs font-bold text-neutral-400 uppercase tracking-widest">No dishes match your query</p>
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              {computedCatalog.map((product) => (
                <article key={product.id} className="flex flex-col overflow-hidden rounded-2xl border border-neutral-100 bg-white transition-all shadow-xs hover:shadow-md hover:border-neutral-200">
                  
                  {/* Aspect-Ratio Guarded Food Banner Image */}
                  <div className="relative aspect-[16/10] w-full bg-neutral-100">
                    <img src={product.image} alt={product.title} className="h-full w-full object-cover" />
                    <div className="absolute bottom-3 left-3 rounded-md bg-white/95 backdrop-blur-md px-2 py-1 text-[10px] font-black text-neutral-800 flex items-center gap-1 shadow-xs">
                      <span>⭐</span> {product.rating} ({product.reviews}+)
                    </div>
                    <div className="absolute bottom-3 right-3 rounded-md bg-neutral-900/80 backdrop-blur-md px-2 py-1 text-[10px] font-bold text-white tracking-wide">
                      ⏱️ {product.time}
                    </div>
                  </div>

                  {/* Core Food Meta & Content Info */}
                  <div className="flex flex-1 flex-col p-4">
                    <div className="flex-1">
                      <h2 className="text-base font-black text-neutral-900 tracking-tight">
                        {product.title}
                      </h2>
                      <p className="mt-1 text-xs text-neutral-400 font-medium line-clamp-2 leading-relaxed">
                        {product.description}
                      </p>
                    </div>

                    {/* Quick Checkout Action Row */}
                    <div className="mt-4 flex items-center justify-between gap-4 pt-3 border-t border-neutral-50">
                      <div className="text-lg font-black font-mono tracking-tight text-neutral-900">
                        ₦{product.price.toLocaleString("en-NG")}
                      </div>
                      
                      {/* Interactive Basket State Counter Toggle */}
                      {cartState.find((i) => i.id === product.id) ? (
                        <div className="flex items-center gap-3 rounded-full bg-emerald-50 px-2 py-1 border border-emerald-200">
                          <button onClick={() => updateQuantityEngine(product.id, -1)} className="h-7 w-7 rounded-full bg-white font-black text-emerald-700 shadow-xs flex items-center justify-center hover:bg-emerald-100 text-sm">-</button>
                          <span className="text-xs font-mono font-black text-emerald-800 w-3 text-center">{cartState.find((i) => i.id === product.id)?.quantity}</span>
                          <button onClick={() => addToCartEngine(product.id as any)} className="h-7 w-7 rounded-full bg-white font-black text-emerald-700 shadow-xs flex items-center justify-center hover:bg-emerald-100 text-sm">+</button>
                        </div>
                      ) : (
                        <button 
                          onClick={() => addToCartEngine(product)}
                          className="rounded-full bg-emerald-600 px-5 py-2 text-xs font-black uppercase tracking-wider text-white transition-all active:scale-95 hover:bg-emerald-700"
                        >
                          Add to Basket
                        </button>
                      )}
                    </div>
                  </div>

                </article>
              ))}
            </div>
          )}
        </div>

        {/* PERSISTENT DESKTOP BASKET RAILS CONTAINER (Hidden on small viewports) */}
        <aside className="hidden lg:block">
          <div className="sticky top-24 rounded-2xl border border-neutral-100 bg-white p-5 shadow-xs flex flex-col max-h-[calc(100vh-120px)]">
            <div className="border-b border-neutral-100 pb-3">
              <h3 className="text-xs font-black uppercase tracking-wider text-neutral-400 flex items-center gap-1.5">
                My Basket ({totalItemsCount} items)
              </h3>
            </div>

            {/* Scrollable Container Content */}
            <div className="flex-1 overflow-y-auto py-3 space-y-3 no-scrollbar">
              {cartState.length === 0 ? (
                <div className="text-center py-12 text-neutral-300">
                  <span className="text-3xl">🥡</span>
                  <p className="mt-2 text-xs font-bold uppercase tracking-wider">Your cart is empty</p>
                </div>
              ) : (
                cartState.map((cartItem) => (
                  <div key={cartItem.id} className="flex items-center gap-3 border-b border-neutral-50 pb-3 last:border-b-0 last:pb-0">
                    <div className="flex-1 min-w-0">
                      <h4 className="text-xs font-black text-neutral-800 truncate">{cartItem.title}</h4>
                      <div className="text-xs font-mono font-bold text-emerald-600 mt-0.5">
                        ₦{(cartItem.price * cartItem.quantity).toLocaleString("en-NG")}
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2 rounded-full border border-neutral-100 bg-neutral-50 p-0.5">
                      <button onClick={() => updateQuantityEngine(cartItem.id, -1)} className="h-5 w-5 rounded-full bg-white font-bold flex items-center justify-center shadow-2xs text-xs text-neutral-600">-</button>
                      <span className="text-xs font-mono font-black w-4 text-center text-neutral-700">{cartItem.quantity}</span>
                      <button onClick={() => updateQuantityEngine(cartItem.id, 1)} className="h-5 w-5 rounded-full bg-white font-bold flex items-center justify-center shadow-2xs text-xs text-neutral-600">+</button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Calculations Bill Breakdown Card */}
            {cartState.length > 0 && (
              <div className="border-t border-neutral-100 pt-4 space-y-2">
                <div className="space-y-1.5 text-xs text-neutral-500 font-medium">
                  <div className="flex justify-between"><span>Subtotal</span><span className="font-mono text-neutral-800">₦{orderSubtotal.toLocaleString("en-NG")}</span></div>
                  <div className="flex justify-between"><span>Delivery Fee</span><span className="font-mono text-neutral-800">₦{baseDeliveryFee.toLocaleString("en-NG")}</span></div>
                  <div className="flex justify-between"><span>Service Charge</span><span className="font-mono text-neutral-800">₦{platformServiceFee.toLocaleString("en-NG")}</span></div>
                  <div className="pt-2 border-t border-neutral-100 flex justify-between text-xs font-black uppercase tracking-wider text-neutral-900">
                    <span>Total Bill</span><span className="font-mono text-base text-emerald-600">₦{grandTotalAmount.toLocaleString("en-NG")}</span>
                  </div>
                </div>
                <button className="w-full mt-2 rounded-xl bg-emerald-600 py-3 text-center text-xs font-black uppercase tracking-widest text-white shadow-md shadow-emerald-600/10 transition-all hover:bg-emerald-700">
                  Proceed to Checkout
                </button>
              </div>
            )}
          </div>
        </aside>
      </main>

      {/* MOBILE DRAWERS BOTTOM CHECKOUT MODAL SYSTEM */}
      {isCheckoutDrawerOpen && (
        <div className="fixed inset-0 z-50 flex flex-col justify-end bg-neutral-950/40 backdrop-blur-xs lg:hidden">
          <div className="flex-1" onClick={() => setIsCheckoutDrawerOpen(false)} />
          <div className="bg-white border-t border-neutral-100 rounded-t-3xl w-full max-h-[80%] flex flex-col overflow-hidden animate-in slide-in-from-bottom duration-150">
            
            <div className="flex items-center justify-between border-b border-neutral-100 px-5 py-4 bg-neutral-50/50">
              <h3 className="text-xs font-black uppercase tracking-widest text-neutral-500">Cart Checkout Basket ({totalItemsCount})</h3>
              <button onClick={() => setIsCheckoutDrawerOpen(false)} className="rounded-full bg-neutral-200/60 p-1 text-neutral-500">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" /></svg>
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3 no-scrollbar">
              {cartState.length === 0 ? (
                <div className="text-center py-12 text-neutral-300">
                  <p className="text-xs font-bold uppercase tracking-wider">No food items listed</p>
                </div>
              ) : (
                cartState.map((cartItem) => (
                  <div key={cartItem.id} className="flex items-center gap-3 border-b border-neutral-50 pb-3 last:border-b-0 last:pb-0">
                    <img src={cartItem.image} alt={cartItem.title} className="h-10 w-10 rounded-lg object-cover shrink-0" />
                    <div className="flex-1 min-w-0">
                      <h4 className="text-xs font-black text-neutral-900 truncate">{cartItem.title}</h4>
                      <div className="text-xs font-mono font-black text-emerald-600">
                        ₦{(cartItem.price * cartItem.quantity).toLocaleString("en-NG")}
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2 rounded-full border border-neutral-100 bg-neutral-50 p-1">
                      <button onClick={() => updateQuantityEngine(cartItem.id, -1)} className="h-6 w-6 rounded-full bg-white font-bold flex items-center justify-center text-xs text-neutral-700 shadow-xs">-</button>
                      <span className="text-xs font-mono font-black w-4 text-center">{cartItem.quantity}</span>
                      <button onClick={() => updateQuantityEngine(cartItem.id, 1)} className="h-6 w-6 rounded-full bg-white font-bold flex items-center justify-center text-xs text-neutral-700 shadow-xs">+</button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cartState.length > 0 && (
              <div className="border-t border-neutral-100 bg-neutral-50/50 p-5 space-y-3">
                <div className="space-y-1.5 text-xs text-neutral-500">
                  <div className="flex justify-between"><span>Subtotal</span><span className="font-mono text-neutral-800">₦{orderSubtotal.toLocaleString("en-NG")}</span></div>
                  <div className="flex justify-between"><span>Delivery</span><span className="font-mono text-neutral-800">₦{baseDeliveryFee.toLocaleString("en-NG")}</span></div>
                  <div className="pt-2 border-t border-neutral-100 flex justify-between text-xs font-black uppercase tracking-wider text-neutral-900">
                    <span>Total Bill Amount</span><span className="font-mono text-base text-emerald-600">₦{grandTotalAmount.toLocaleString("en-NG")}</span>
                  </div>
                </div>
                <button className="w-full rounded-xl bg-emerald-600 py-3.5 text-center text-xs font-black uppercase tracking-widest text-white shadow-md">
                  Confirm Delivery Order
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* STICKY BOTTOM BAR FOR NATIVE APP EXPERIENCE (Mobile viewports only) */}
      {totalItemsCount > 0 && (
        <div className="fixed bottom-4 inset-x-4 z-40 lg:hidden">
          <button 
            onClick={() => setIsCheckoutDrawerOpen(true)}
            className="w-full flex items-center justify-between rounded-xl bg-emerald-600 p-4 text-xs font-black uppercase tracking-widest text-white shadow-2xl transition-transform active:scale-98"
          >
            <span className="flex items-center gap-1.5">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" /></svg>
              View Basket ({totalItemsCount})
            </span>
            <span className="font-mono text-sm bg-emerald-700/50 px-2 py-0.5 rounded-md">₦{orderSubtotal.toLocaleString("en-NG")}</span>
          </button>
        </div>
      )}

    </div>
  );
}
