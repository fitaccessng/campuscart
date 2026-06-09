import { useMemo, useState } from "react";
import { Link } from "react-router-dom";

import { getThemeById, type StorefrontTheme } from "@/data/mvp";
import { PreviewVendorIdentity, previewVendorProfiles } from "./previewVendorIdentity";

type Product = { 
  id: string; 
  title: string; 
  blurb: string; 
  price: number; 
  image: string; 
  collection: string; 
  accent?: string;
  designer?: string;
  sizes?: string[];
};

const products: Product[] = [
  { id: "l1", title: "Candlelight Tote", blurb: "Quietly structured with a warm ivory grain.", price: 28500, image: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1200&q=80", collection: "Leather", designer: "The Row", sizes: ["OS"] },
  { id: "l2", title: "Museum Shirt", blurb: "Tailored ease for long campus afternoons.", price: 18000, image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1200&q=80", collection: "Apparel", designer: "Loro Piana", sizes: ["XS", "S", "M", "L"] },
  { id: "l3", title: "Atelier Loafer", blurb: "A clean line, a soft finish, a slow reveal.", price: 34900, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=80", collection: "Footwear", designer: "Edward Green", sizes: ["39", "40", "41", "42"] },
  { id: "l4", title: "Porcelain Watch", blurb: "Minimal but tactile in every detail.", price: 46200, image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=1200&q=80", collection: "Accessories", designer: "Grand Seiko", sizes: ["OS"] },
  { id: "l5", title: "Cashmere Wrap", blurb: "Hand-fringed in the Italian Alps.", price: 42500, image: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=1200&q=80", collection: "Apparel", designer: "Brunello Cucinelli", sizes: ["OS"] },
  { id: "l6", title: "Tumultuous Vessel", blurb: "Hand-thrown stoneware in charcoal ash glaze.", price: 18900, image: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=1200&q=80", collection: "Home", designer: "Astier de Villatte", sizes: ["OS"] },
];

const collections = ["All", "Leather", "Apparel", "Footwear", "Accessories", "Home"];

export default function LuxuryEditorialPage() {
  const theme = getThemeById("luxury-boutique");
  const vendor = previewVendorProfiles["luxury-editorial"];
  const [active, setActive] = useState("All");
  const [query, setQuery] = useState("");
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  
  const filtered = useMemo(
    () => products.filter((item) => 
      (active === "All" || item.collection === active) && 
      `${item.title} ${item.blurb} ${item.designer}`.toLowerCase().includes(query.toLowerCase())
    ),
    [active, query],
  );

  return (
    <div className="min-h-screen bg-white">
      {/* Main Content */}
      <main>
        <div className="mx-auto max-w-[1440px] px-4 pt-4 sm:px-6 lg:px-8">
          <PreviewVendorIdentity vendor={vendor} theme={theme} />
        </div>
         <header className="border-b border-gray-100 bg-white sticky top-0 z-50">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16 lg:h-20">
              {/* Logo */}
              <Link to="/" className="text-2xl lg:text-3xl font-light tracking-wider">
                MAISON
              </Link>
              
              {/* Desktop Navigation */}
              <nav className="hidden lg:flex items-center space-x-8">
                {["New Arrivals", "Clothing", "Shoes", "Accessories", "Journal"].map((item) => (
                  <a key={item} href="#" className="text-sm uppercase tracking-wide text-gray-700 hover:text-black transition-colors">
                    {item}
                  </a>
                ))}
              </nav>
              
              {/* Icons */}
              <div className="flex items-center space-x-4">
                <button className="p-2 hover:bg-gray-50 rounded-full transition-colors">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </button>
                <button className="p-2 hover:bg-gray-50 rounded-full transition-colors">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </button>
                <button className="p-2 hover:bg-gray-50 rounded-full transition-colors relative">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                  </svg>
                  <span className="absolute top-0 right-0 w-4 h-4 bg-black text-white text-[10px] rounded-full flex items-center justify-center">2</span>
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Hero Section - Full Width */}
        <section className="relative h-[60vh] lg:h-[80vh] min-h-[500px] overflow-hidden">
          <img 
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=2000&q=90" 
            alt="Luxury boutique" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-10 lg:p-16 text-white">
            <div className="max-w-[1440px] mx-auto">
              <p className="text-sm tracking-[0.3em] uppercase mb-3">Spring Summer 2024</p>
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-light tracking-tight mb-4">
                Quiet Luxury
              </h1>
              <p className="text-base sm:text-lg max-w-md opacity-90">
                Discreet elegance redefined for the contemporary collector.
              </p>
              <button className="mt-8 px-8 py-3 bg-white text-black text-sm tracking-wide hover:bg-gray-100 transition-colors">
                SHOP THE EDIT
              </button>
            </div>
          </div>
        </section>

        {/* Luxury Header Navigation - Below Hero */}
       
        {/* Filter Bar - Sticky */}
        <div className="sticky top-16 lg:top-20 z-40 bg-white/90 backdrop-blur-md border-b border-gray-100">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              {/* Collection Pills */}
              <div className="flex gap-2 overflow-x-auto pb-2 sm:pb-0 scrollbar-hide">
                {collections.map((item) => (
                  <button
                    key={item}
                    onClick={() => setActive(item)}
                    className={`whitespace-nowrap px-5 py-2 text-xs tracking-wide transition-all duration-300 ${
                      active === item 
                        ? "bg-black text-white" 
                        : "text-gray-600 hover:text-black border border-gray-200 hover:border-black"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
              
              {/* Search */}
              <div className="relative">
                <input
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search products..."
                  className="w-full sm:w-64 pl-10 pr-4 py-2 text-sm border border-gray-200 focus:border-black outline-none transition-colors"
                />
                <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Product Grid - Luxury Gallery Style */}
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
          {filtered.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-gray-500 text-lg">No products found.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {filtered.map((item) => (
                <div
                  key={item.id}
                  className="group cursor-pointer"
                  onMouseEnter={() => setHoveredId(item.id)}
                  onMouseLeave={() => setHoveredId(null)}
                >
                  {/* Image Container */}
                  <div className="relative overflow-hidden bg-gray-50 aspect-[3/4] mb-4">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    
                    {/* Overlay on Hover */}
                    <div className={`absolute inset-0 bg-black/40 transition-opacity duration-300 ${hoveredId === item.id ? "opacity-100" : "opacity-0"}`}>
                      <div className="absolute bottom-4 left-4 right-4 flex gap-2">
                        <button className="flex-1 bg-white text-black py-2 text-sm tracking-wide hover:bg-gray-100 transition-colors">
                          Quick View
                        </button>
                        <button className="bg-black text-white py-2 px-4 text-sm tracking-wide hover:bg-gray-800 transition-colors">
                          Add
                        </button>
                      </div>
                    </div>
                  </div>
                  
                  {/* Product Info */}
                  <div className="space-y-2 text-center">
                    <p className="text-xs tracking-wide text-gray-500 uppercase">
                      {item.designer}
                    </p>
                    <h3 className="text-base font-medium tracking-tight">
                      {item.title}
                    </h3>
                    <p className="text-sm text-gray-500 line-clamp-2 px-4">
                      {item.blurb}
                    </p>
                    <p className="text-base font-medium">
                      ₦{item.price.toLocaleString("en-NG")}
                    </p>
                    
                    {/* Size selector for apparel */}
                    {item.sizes && item.sizes[0] !== "OS" && (
                      <div className="flex justify-center gap-2 pt-2">
                        {item.sizes.slice(0, 3).map((size) => (
                          <button
                            key={size}
                            className="w-8 h-8 border border-gray-200 text-xs hover:border-black transition-colors"
                          >
                            {size}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Editorial Section */}
        <section className="bg-gray-50 py-16 lg:py-24 mt-8">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
              <div className="space-y-6">
                <p className="text-sm tracking-[0.3em] uppercase text-gray-500">The Edit</p>
                <h2 className="text-3xl lg:text-4xl font-light tracking-tight">
                  The Art of Slow Shopping
                </h2>
                <p className="text-gray-600 leading-relaxed">
                  In an era of excess, we return to what matters: exceptional materials, 
                  considered silhouettes, and pieces designed to last beyond seasons.
                </p>
                <Link 
                  to="/journal" 
                  className="inline-block border-b border-black pb-1 text-sm tracking-wide hover:border-gray-400 transition-colors"
                >
                  READ THE STORY →
                </Link>
              </div>
              <div className="relative h-[400px] overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1200&q=80" 
                  alt="Editorial" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Bottom Banner */}
        <section className="py-16 lg:py-20">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
            <p className="text-sm tracking-[0.3em] uppercase text-gray-500">Boutique Services</p>
            <h3 className="text-2xl lg:text-3xl font-light tracking-tight max-w-2xl mx-auto">
              Complimentary shipping & returns on all domestic orders
            </h3>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Link 
                to="/shop/luxury-demo/cart" 
                className="px-8 py-3 bg-black text-white text-sm tracking-wide hover:bg-gray-800 transition-colors"
              >
                VIEW CART
              </Link>
              <Link 
                to="/shop/luxury-demo/payment" 
                className="px-8 py-3 border border-gray-300 text-sm tracking-wide hover:border-black transition-colors"
              >
                SECURE CHECKOUT
              </Link>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-gray-100 py-12 lg:py-16">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
              <div>
                <h4 className="text-sm font-medium mb-4">Help</h4>
                <ul className="space-y-2 text-sm text-gray-500">
                  <li><a href="#" className="hover:text-black transition-colors">Contact</a></li>
                  <li><a href="#" className="hover:text-black transition-colors">Returns</a></li>
                  <li><a href="#" className="hover:text-black transition-colors">Shipping</a></li>
                </ul>
              </div>
              <div>
                <h4 className="text-sm font-medium mb-4">About</h4>
                <ul className="space-y-2 text-sm text-gray-500">
                  <li><a href="#" className="hover:text-black transition-colors">Our Story</a></li>
                  <li><a href="#" className="hover:text-black transition-colors">Sustainability</a></li>
                  <li><a href="#" className="hover:text-black transition-colors">Careers</a></li>
                </ul>
              </div>
              <div>
                <h4 className="text-sm font-medium mb-4">Follow</h4>
                <ul className="space-y-2 text-sm text-gray-500">
                  <li><a href="#" className="hover:text-black transition-colors">Instagram</a></li>
                  <li><a href="#" className="hover:text-black transition-colors">Pinterest</a></li>
                  <li><a href="#" className="hover:text-black transition-colors">Newsletter</a></li>
                </ul>
              </div>
              <div>
                <h4 className="text-sm font-medium mb-4">Language</h4>
                <ul className="space-y-2 text-sm text-gray-500">
                  <li>English</li>
                  <li>Français</li>
                  <li>日本語</li>
                </ul>
              </div>
            </div>
            <div className="text-center text-xs text-gray-400 pt-12">
              © 2024 MAISON. All rights reserved.
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
