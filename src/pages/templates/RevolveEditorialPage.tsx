import { useMemo, useState, useEffect } from "react";
import { getThemeById } from "@/data/mvp";
import { PreviewVendorIdentity, previewVendorProfiles } from "./previewVendorIdentity";
import { ChevronLeft, ChevronRight, Heart, Share2, ShoppingBag, Eye, Star, Menu, User, Search, Home, Compass, Mail, ArrowLeft, ArrowRight } from "lucide-react";

const looks = [
  { 
    id: "r1", 
    title: "The first layer", 
    subtitle: "Effortless elegance begins here",
    note: "Editorial opener", 
    price: 28500,
    brand: "Cecilie Bahnsen",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1200&q=80",
    products: [
      { name: "Silk Blouse", price: 18900 },
      { name: "Wool Trousers", price: 24900 }
    ]
  },
  { 
    id: "r2", 
    title: "Utility and sheen", 
    subtitle: "Where function meets luxury",
    note: "Day-to-night", 
    price: 42500,
    brand: "Khaite",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=80",
    products: [
      { name: "Leather Jacket", price: 45900 },
      { name: "Leather Boots", price: 38900 }
    ]
  },
  { 
    id: "r3", 
    title: "After-dark edits", 
    subtitle: "Evening sophistication redefined",
    note: "Statement finish", 
    price: 56800,
    brand: "Magda Butrym",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=80",
    products: [
      { name: "Velvet Dress", price: 42900 },
      { name: "Evening Clutch", price: 18900 }
    ]
  },
  { 
    id: "r4", 
    title: "Coastal comfort", 
    subtitle: "Relaxed resort wear",
    note: "Vacation edit", 
    price: 32500,
    brand: "St. Agni",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1200&q=80",
    products: [
      { name: "Linen Shirt", price: 15900 },
      { name: "Cotton Shorts", price: 8900 }
    ]
  },
];

export default function RevolveEditorialPage() {
  const theme = getThemeById("luxury-boutique");
  const vendor = previewVendorProfiles["revolve-editorial"];
  const [selected, setSelected] = useState(0);
  const [isLiked, setIsLiked] = useState(false);
  const [autoplay, setAutoplay] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  const current = looks[selected];
  const nextLook = () => setSelected((prev) => (prev + 1) % looks.length);
  const prevLook = () => setSelected((prev) => (prev - 1 + looks.length) % looks.length);

  // Auto-rotate looks
  useEffect(() => {
    if (!autoplay) return;
    const interval = setInterval(() => {
      setSelected((prev) => (prev + 1) % looks.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [autoplay]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#faf8f5] to-[#f0ece6] overflow-x-hidden">
      <div className="mx-auto max-w-[1440px] px-4 pt-4 sm:px-6 lg:px-8">
        <PreviewVendorIdentity vendor={vendor} theme={theme} />
      </div>
      
      {/* BACK BUTTON & CONTINUE BUTTON - Top Bar */}
    

      {/* HEADER - Below Back/Continue buttons */}
      <header className="bg-white border-b border-gray-100 sticky top-[49px] sm:top-[57px] z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            
            {/* Mobile Menu Button */}
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 -ml-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <Menu className="h-5 w-5" />
            </button>

            {/* Logo */}
            <a href="#" className="text-xl lg:text-2xl font-light tracking-wider">
              REVOLVE<span className="text-gray-400">.</span>
            </a>
            
            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-8">
              {["NEW ARRIVALS", "DESIGNERS", "CLOTHING", "SHOES", "EDITORIAL"].map((item) => (
                <a key={item} href="#" className="text-xs uppercase tracking-wide text-gray-700 hover:text-black transition-colors">
                  {item}
                </a>
              ))}
            </nav>
            
            {/* Icons */}
            <div className="flex items-center space-x-3">
              <button className="hidden sm:block p-2 hover:bg-gray-100 rounded-full transition-colors">
                <Search className="h-5 w-5 text-gray-700" />
              </button>
              <button className="hidden sm:block p-2 hover:bg-gray-100 rounded-full transition-colors">
                <User className="h-5 w-5 text-gray-700" />
              </button>
              <button className="relative p-2 hover:bg-gray-100 rounded-full transition-colors">
                <ShoppingBag className="h-5 w-5 text-gray-700" />
                <span className="absolute top-1 right-1 w-4 h-4 bg-black text-white text-[10px] rounded-full flex items-center justify-center">2</span>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden border-t bg-white">
            <nav className="flex flex-col p-4 space-y-3">
              <a href="#" className="text-sm font-medium py-2 hover:text-black transition-colors">NEW ARRIVALS</a>
              <a href="#" className="text-sm font-medium py-2 hover:text-black transition-colors">DESIGNERS</a>
              <a href="#" className="text-sm font-medium py-2 hover:text-black transition-colors">CLOTHING</a>
              <a href="#" className="text-sm font-medium py-2 hover:text-black transition-colors">SHOES</a>
              <a href="#" className="text-sm font-medium py-2 hover:text-black transition-colors">EDITORIAL</a>
              <hr className="my-2" />
              <div className="flex gap-4 pt-2">
                <button className="flex items-center gap-2 text-sm">
                  <User className="h-4 w-4" /> Account
                </button>
                <button className="flex items-center gap-2 text-sm">
                  <Search className="h-4 w-4" /> Search
                </button>
              </div>
            </nav>
          </div>
        )}
      </header>

      {/* Hero Editorial Section */}
      <div className="relative min-h-screen lg:min-h-[90vh]">
        {/* Main Image */}
        <div className="absolute inset-0">
          <img 
            src={current.image} 
            alt={current.title} 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
        </div>

        {/* Navigation Controls */}
        <div className="absolute top-1/2 left-4 right-4 -translate-y-1/2 flex justify-between z-20 pointer-events-none">
          <button 
            onClick={prevLook}
            className="pointer-events-auto w-10 h-10 lg:w-12 lg:h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/30 transition-all"
          >
            <ChevronLeft className="w-5 h-5 lg:w-6 lg:h-6" />
          </button>
          <button 
            onClick={nextLook}
            className="pointer-events-auto w-10 h-10 lg:w-12 lg:h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/30 transition-all"
          >
            <ChevronRight className="w-5 h-5 lg:w-6 lg:h-6" />
          </button>
        </div>

        {/* Content Overlay */}
        <div className="relative z-10 min-h-screen flex flex-col justify-end lg:justify-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
            <div className="max-w-3xl">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 mb-4 sm:mb-6">
                <span className="px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-white text-[10px] sm:text-xs font-bold uppercase tracking-wider">
                  {current.note}
                </span>
                <div className="flex items-center gap-1 text-white/80">
                  <Star className="w-3 h-3 fill-current" />
                  <span className="text-xs font-medium">{current.rating}</span>
                </div>
              </div>

              {/* Title */}
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-light text-white mb-3 sm:mb-4 tracking-tight leading-tight">
                {current.title}
              </h1>
              
              {/* Subtitle */}
              <p className="text-base sm:text-lg lg:text-xl text-white/80 mb-4 sm:mb-6 max-w-xl">
                {current.subtitle}
              </p>

              {/* Brand and Price */}
              <div className="flex items-center gap-4 mb-6 sm:mb-8">
                <span className="text-white/60 text-sm tracking-wide">{current.brand}</span>
                <span className="text-white text-xl font-light">From ₦{current.price.toLocaleString("en-NG")}</span>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-3 sm:gap-4">
                <button className="px-6 sm:px-8 py-3 bg-white text-black rounded-full text-sm font-bold uppercase tracking-wider hover:bg-gray-100 transition-all flex items-center gap-2">
                  <ShoppingBag className="w-4 h-4" />
                  Shop the Look
                </button>
                <button className="px-6 sm:px-8 py-3 bg-transparent border border-white/40 text-white rounded-full text-sm font-bold uppercase tracking-wider hover:bg-white/10 transition-all">
                  View Details
                </button>
                <button 
                  onClick={() => setIsLiked(!isLiked)}
                  className="w-11 h-11 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/30 transition-all"
                >
                  <Heart className={`w-5 h-5 ${isLiked ? "fill-red-500 text-red-500" : ""}`} />
                </button>
                <button className="w-11 h-11 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/30 transition-all">
                  <Share2 className="w-5 h-5" />
                </button>
              </div>

              {/* Progress Indicators */}
              <div className="flex gap-2 mt-8 sm:mt-12">
                {looks.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelected(idx)}
                    className={`h-1 rounded-full transition-all ${
                      selected === idx 
                        ? "w-8 bg-white" 
                        : "w-4 bg-white/40 hover:bg-white/60"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Product Grid Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        {/* Section Header */}
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-light tracking-tight mb-3">
            Complete the Look
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            Curated pieces that perfectly complement this editorial aesthetic
          </p>
        </div>

        {/* Products in this look */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-12">
          {current.products.map((product, idx) => (
            <div key={idx} className="group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500">
              <div className="aspect-[4/5] overflow-hidden bg-gray-100">
                <img 
                  src={current.image} 
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300" />
                <button className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all">
                  <Eye className="w-4 h-4" />
                </button>
              </div>
              <div className="p-4 sm:p-5">
                <h3 className="font-medium text-gray-900 mb-1">{product.name}</h3>
                <p className="text-lg font-light text-gray-600 mb-3">₦{product.price.toLocaleString("en-NG")}</p>
                <button className="w-full py-3 border border-gray-300 rounded-full text-sm font-medium hover:bg-black hover:text-white hover:border-black transition-all">
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Editorial Story Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 mt-12">
          {looks.slice(0, 2).map((look, idx) => (
            <div 
              key={look.id}
              className="group relative overflow-hidden rounded-2xl cursor-pointer"
              onClick={() => setSelected(looks.findIndex(l => l.id === look.id))}
            >
              <img 
                src={look.image} 
                alt={look.title}
                className="w-full h-80 object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <p className="text-xs uppercase tracking-wider mb-2 opacity-80">{look.note}</p>
                <h3 className="text-xl font-medium mb-1">{look.title}</h3>
                <p className="text-sm opacity-80">Explore this look →</p>
              </div>
            </div>
          ))}
        </div>

        {/* Newsletter Section */}
        <div className="mt-16 lg:mt-24 bg-gray-900 rounded-3xl overflow-hidden">
          <div className="grid lg:grid-cols-2">
            <div className="p-8 sm:p-12 text-white">
              <p className="text-xs uppercase tracking-wider mb-3 opacity-60">Stay Inspired</p>
              <h3 className="text-2xl sm:text-3xl font-light mb-4">Get editorial drops first</h3>
              <p className="text-white/60 mb-6 max-w-md">
                Subscribe for early access to new collections, exclusive releases, and style inspiration.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <input 
                  type="email" 
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-3 rounded-full bg-white/10 border border-white/20 text-white placeholder:text-white/40 outline-none focus:border-white"
                />
                <button className="px-6 py-3 bg-white text-black rounded-full font-medium hover:bg-gray-100 transition-colors">
                  Subscribe
                </button>
              </div>
            </div>
            <div className="hidden lg:block relative h-full min-h-[300px]">
              <img 
                src="https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=800&q=80"
                alt="Newsletter"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM NAVIGATION - Mobile */}
      <div className="fixed bottom-0 left-0 right-0 z-40 border-t bg-white/95 px-6 py-2.5 backdrop-blur-md pb-safe-bottom lg:hidden" style={{ borderColor: theme?.border || "#e5e5e5" }}>
        <div className="flex items-center justify-around">
          <button className="flex flex-col items-center gap-1 text-black">
            <Home className="h-5 w-5" />
            <span className="text-[10px] font-medium uppercase tracking-wider">Home</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-gray-400">
            <Compass className="h-5 w-5" />
            <span className="text-[10px] font-medium uppercase tracking-wider">Explore</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-gray-400">
            <Heart className="h-5 w-5" />
            <span className="text-[10px] font-medium uppercase tracking-wider">Wishlist</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-gray-400">
            <User className="h-5 w-5" />
            <span className="text-[10px] font-medium uppercase tracking-wider">Profile</span>
          </button>
        </div>
      </div>

      {/* BOTTOM NAVIGATION - Desktop Footer */}
      <footer className="hidden lg:block border-t border-gray-200 bg-white mt-16">
        <div className="max-w-7xl mx-auto px-8 py-12">
          <div className="grid grid-cols-4 gap-8">
            <div>
              <h4 className="text-sm font-semibold mb-4">Shop</h4>
              <ul className="space-y-2 text-sm text-gray-500">
                <li><a href="#" className="hover:text-black transition-colors">New Arrivals</a></li>
                <li><a href="#" className="hover:text-black transition-colors">Best Sellers</a></li>
                <li><a href="#" className="hover:text-black transition-colors">Sale</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-gray-500">
                <li><a href="#" className="hover:text-black transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-black transition-colors">Returns</a></li>
                <li><a href="#" className="hover:text-black transition-colors">Shipping</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-gray-500">
                <li><a href="#" className="hover:text-black transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-black transition-colors">Sustainability</a></li>
                <li><a href="#" className="hover:text-black transition-colors">Careers</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold mb-4">Follow</h4>
              <ul className="space-y-2 text-sm text-gray-500">
                <li><a href="#" className="hover:text-black transition-colors">Instagram</a></li>
                <li><a href="#" className="hover:text-black transition-colors">TikTok</a></li>
                <li><a href="#" className="hover:text-black transition-colors">Pinterest</a></li>
              </ul>
            </div>
          </div>
          <div className="text-center text-xs text-gray-400 pt-8 mt-8 border-t">
            © 2024 REVOLVE. All rights reserved.
          </div>
        </div>
      </footer>

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fade-in {
          animation: fadeIn 0.6s ease-out forwards;
        }
      `}</style>
    </div>
  );
}
