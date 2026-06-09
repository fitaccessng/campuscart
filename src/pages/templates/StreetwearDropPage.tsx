import { useState, useEffect } from "react";
import { getThemeById } from "@/data/mvp";
import { PreviewVendorIdentity, previewVendorProfiles } from "./previewVendorIdentity";
import { Clock, TrendingUp, Zap, ShoppingBag, Heart, Eye, Shield, Truck, RotateCcw, Star, ChevronRight, Info } from "lucide-react";

const drops = [
  { 
    id: "s1", 
    title: "Oversized Shell", 
    subtitle: "Technical shell jacket",
    price: 24000, 
    originalPrice: 32000,
    discount: 25,
    image: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1200&q=80",
    sizes: ["S", "M", "L", "XL"],
    color: "Black/White",
    stock: 48
  },
  { 
    id: "s2", 
    title: "Cargo Pants", 
    subtitle: "Multi-pocket utility pants",
    price: 21000, 
    originalPrice: 28000,
    discount: 25,
    image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=1200&q=80",
    sizes: ["S", "M", "L", "XL"],
    color: "Olive Green",
    stock: 32
  },
  { 
    id: "s3", 
    title: "Utility Cap", 
    subtitle: "Cordura ripstop cap",
    price: 6000, 
    originalPrice: 9000,
    discount: 33,
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=80",
    sizes: ["OS"],
    color: "Black",
    stock: 120
  },
  {
    id: "s4",
    title: "Technical Vest",
    subtitle: "Modular utility vest",
    price: 35000,
    originalPrice: 45000,
    discount: 22,
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=1200&q=80",
    sizes: ["M", "L", "XL"],
    color: "Charcoal",
    stock: 24
  },
];

export default function StreetwearDropPage() {
  const theme = getThemeById("bold-street-store");
  const vendor = previewVendorProfiles["streetwear-drop"];
  const [timeLeft, setTimeLeft] = useState({
    hours: 23,
    minutes: 59,
    seconds: 59
  });
  const [selectedSize, setSelectedSize] = useState<Record<string, string>>({});
  const [addedToCart, setAddedToCart] = useState<Record<string, boolean>>({});

  // Countdown timer
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleAddToCart = (id: string) => {
    setAddedToCart({ ...addedToCart, [id]: true });
    setTimeout(() => {
      setAddedToCart({ ...addedToCart, [id]: false });
    }, 1500);
  };

  const formatNumber = (num: number) => {
    return num.toString().padStart(2, '0');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-zinc-900 to-black overflow-x-hidden">
      <div className="mx-auto max-w-7xl px-4 pt-4 sm:px-6 lg:px-8">
        <PreviewVendorIdentity vendor={vendor} theme={theme} />
      </div>
      
      {/* Sticky Header */}
      <div className="sticky top-0 z-50 bg-black/95 backdrop-blur-md border-b border-rose-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-rose-500" />
              <span className="text-xl font-black tracking-tighter">DROP</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="hidden md:flex items-center gap-4 text-xs font-medium text-zinc-400">
                <span className="text-rose-500">● LIVE</span>
                <span>|</span>
                <div className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  <span>{formatNumber(timeLeft.hours)}:{formatNumber(timeLeft.minutes)}:{formatNumber(timeLeft.seconds)}</span>
                </div>
              </div>
              <button className="relative">
                <ShoppingBag className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-rose-500 text-white text-[9px] rounded-full flex items-center justify-center">3</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-rose-500/10 via-transparent to-transparent" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 mb-4">
              <span className="px-3 py-1 bg-rose-500 text-white text-xs font-black uppercase tracking-wider rounded-full animate-pulse">
                LIMITED DROP
              </span>
              <span className="text-zinc-500 text-xs">Season 01</span>
            </div>
            <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black tracking-tighter mb-4 bg-gradient-to-r from-white via-rose-100 to-white bg-clip-text text-transparent">
              STREETWEAR
            </h1>
            <p className="text-xl sm:text-2xl font-light text-zinc-400 mb-6">
              Define the underground. Limited quantities. Never restocked.
            </p>
          
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <div className="border-t border-b border-zinc-800 bg-black/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-wrap justify-center gap-6 sm:gap-12">
            <div className="flex items-center gap-2 text-zinc-400 text-sm">
              <Shield className="w-4 h-4" />
              <span>Authenticity Guarantee</span>
            </div>
            <div className="flex items-center gap-2 text-zinc-400 text-sm">
              <Truck className="w-4 h-4" />
              <span>Free Shipping</span>
            </div>
            <div className="flex items-center gap-2 text-zinc-400 text-sm">
              <RotateCcw className="w-4 h-4" />
              <span>7-Day Returns</span>
            </div>
          </div>
        </div>
      </div>

      {/* Product Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight">THE DROP</h2>
            <p className="text-zinc-500 text-sm mt-1">Limited stock • One time release</p>
          </div>
          <div className="text-right">
            <div className="text-xs text-zinc-500">Available items</div>
            <div className="text-2xl font-black text-rose-500">{drops.reduce((acc, d) => acc + d.stock, 0)}+</div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 lg:gap-8">
          {drops.map((drop) => (
            <div 
              key={drop.id} 
              className="group relative bg-gradient-to-br from-zinc-900 to-black rounded-2xl border border-zinc-800 overflow-hidden hover:border-rose-500/50 transition-all duration-500"
            >
              {/* Discount Badge */}
              <div className="absolute top-4 left-4 z-10 bg-rose-500 text-white text-xs font-black px-2 py-1 rounded">
                -{drop.discount}%
              </div>
              
              {/* Wishlist Button */}
              <button className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center hover:bg-rose-500 transition-colors">
                <Heart className="w-4 h-4" />
              </button>

              {/* Image */}
              <div className="relative overflow-hidden">
                <img 
                  src={drop.image} 
                  alt={drop.title}
                  className="w-full h-80 object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                
                {/* Stock Indicator */}
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="bg-black/80 backdrop-blur-sm rounded-full px-3 py-1.5">
                    <div className="flex justify-between text-xs">
                      <span className="text-zinc-400">Stock remaining</span>
                      <span className="text-rose-500 font-bold">{drop.stock} units</span>
                    </div>
                    <div className="mt-1 h-1 bg-zinc-800 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-rose-500 rounded-full transition-all duration-500"
                        style={{ width: `${(drop.stock / 120) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-5 space-y-4">
                <div>
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="text-xl font-black tracking-tight">{drop.title}</h3>
                      <p className="text-zinc-500 text-sm">{drop.subtitle}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-zinc-500 line-through">₦{drop.originalPrice.toLocaleString("en-NG")}</div>
                      <div className="text-2xl font-black text-rose-500">₦{drop.price.toLocaleString("en-NG")}</div>
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap gap-3 mt-3 text-sm">
                    <span className="text-zinc-400">Color: <span className="text-white">{drop.color}</span></span>
                    <span className="text-zinc-400">|</span>
                    <span className="text-zinc-400">Style: <span className="text-white">SS24-{drop.id.toUpperCase()}</span></span>
                  </div>
                </div>

                {/* Size Selector */}
                {drop.sizes.length > 0 && drop.sizes[0] !== "OS" && (
                  <div>
                    <div className="text-xs text-zinc-400 mb-2">Select Size</div>
                    <div className="flex gap-2">
                      {drop.sizes.map((size) => (
                        <button
                          key={size}
                          onClick={() => setSelectedSize({ ...selectedSize, [drop.id]: size })}
                          className={`w-10 h-10 rounded-lg border text-sm font-bold transition-all ${
                            selectedSize[drop.id] === size
                              ? "border-rose-500 bg-rose-500 text-white"
                              : "border-zinc-700 hover:border-rose-500 text-zinc-400"
                          }`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex gap-3 pt-2">
                  <button 
                    onClick={() => handleAddToCart(drop.id)}
                    className="flex-1 bg-rose-500 hover:bg-rose-600 text-white py-3 rounded-full font-black uppercase text-sm tracking-wider transition-all active:scale-95 flex items-center justify-center gap-2"
                  >
                    {addedToCart[drop.id] ? (
                      <>
                        <ShoppingBag className="w-4 h-4" />
                        ADDED!
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="w-4 h-4" />
                        ADD TO CART
                      </>
                    )}
                  </button>
                  <button className="px-4 py-3 border border-zinc-700 rounded-full hover:border-rose-500 transition-colors">
                    <Eye className="w-4 h-4" />
                  </button>
                </div>

                {/* Urgency Text */}
                <div className="flex items-center gap-2 text-xs text-rose-500/80 bg-rose-500/10 rounded-lg px-3 py-2">
                  <TrendingUp className="w-3 h-3" />
                  <span>Low stock • {drop.stock} people have this in cart</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bundle Offer */}
        <div className="mt-12 bg-gradient-to-r from-rose-500/20 via-transparent to-rose-500/20 rounded-2xl border border-rose-500/30 p-6 sm:p-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-rose-500 rounded-full flex items-center justify-center">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-black">Complete the Drop</h3>
                <p className="text-zinc-400 text-sm">Buy all 4 items and save 15%</p>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="text-2xl font-black text-rose-500">₦{drops.reduce((acc, d) => acc + d.price, 0).toLocaleString("en-NG")}</div>
              <button className="bg-white text-black px-6 py-3 rounded-full font-black uppercase text-sm tracking-wider hover:bg-rose-500 hover:text-white transition-all flex items-center gap-2">
                ADD BUNDLE <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-12">
          {[
            { icon: Shield, title: "Authentic", desc: "100% genuine products" },
            { icon: Truck, title: "Fast Shipping", desc: "2-4 business days" },
            { icon: RotateCcw, title: "Easy Returns", desc: "7-day return policy" },
            { icon: Star, title: "Top Rated", desc: "4.9/5 from 2k+ reviews" }
          ].map((feature, idx) => (
            <div key={idx} className="bg-zinc-900/50 rounded-xl p-4 border border-zinc-800">
              <feature.icon className="w-6 h-6 text-rose-500 mb-2" />
              <h4 className="font-bold text-sm">{feature.title}</h4>
              <p className="text-zinc-500 text-xs">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Mobile Bottom Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-black/95 backdrop-blur-md border-t border-rose-500/20 p-4 md:hidden z-40">
        <div className="flex gap-3">
          <button className="flex-1 bg-zinc-900 py-3 rounded-full font-bold text-sm flex items-center justify-center gap-2">
            <Heart className="w-4 h-4" />
            Wishlist
          </button>
          <button className="flex-1 bg-rose-500 py-3 rounded-full font-bold text-sm flex items-center justify-center gap-2">
            <ShoppingBag className="w-4 h-4" />
            Cart (3)
          </button>
        </div>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.5;
          }
        }
        .animate-pulse {
          animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
      `}</style>
    </div>
  );
}
