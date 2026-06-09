import { useState } from "react";
import { getThemeById } from "@/data/mvp";
import { PreviewVendorIdentity, previewVendorProfiles } from "./previewVendorIdentity";
import { 
  ShoppingBag, 
  Heart, 
  Share2, 
  Star, 
  Truck, 
  RotateCcw, 
  Shield, 
  Plus, 
  Minus, 
  Check,
  Zap,
  Package,
  CreditCard,
  Headphones,
  ArrowRight
} from "lucide-react";

const hero = {
  id: "campus-lamp",
  title: "The Campus Lamp",
  subtitle: "Portable Ambient Lighting",
  description: "Designed for modern living. The Campus Lamp brings warm, flicker-free illumination to any space. Perfect for late-night study sessions, cozy dinners, or creating the perfect atmosphere.",
  price: 24500,
  originalPrice: 32000,
  discount: 23,
  rating: 4.8,
  reviews: 234,
  image: "https://images.unsplash.com/photo-1517705008128-361805f42e86?auto=format&fit=crop&w=1200&q=80",
  images: [
    "https://images.unsplash.com/photo-1517705008128-361805f42e86?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1530113815060-44dfb2cef008?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=1200&q=80",
  ],
  features: ["Portable", "Warm light", "USB powered", "Battery: 8hrs", "Touch control", "Color temp: 2700K"],
  specs: {
    "Dimensions": "15 x 15 x 25 cm",
    "Weight": "450g",
    "Material": "Aluminum & Glass",
    "Battery": "4000mAh",
    "Charging": "USB-C",
    "Warranty": "2 years"
  },
  inStock: true,
  freeShipping: true,
};

export default function OneProductFocusPage() {
  const theme = getThemeById("one-product-focus");
  const vendor = previewVendorProfiles["one-product-focus"];
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [isLiked, setIsLiked] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);

  const handleAddToCart = () => {
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const increaseQty = () => setQuantity(prev => Math.min(prev + 1, 10));
  const decreaseQty = () => setQuantity(prev => Math.max(prev - 1, 1));

  const totalPrice = hero.price * quantity;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white">
      <div className="mx-auto max-w-7xl px-4 pt-4 sm:px-6 lg:px-8">
        <PreviewVendorIdentity vendor={vendor} theme={theme} />
      </div>
      
      {/* Sticky Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            <a href="#" className="text-xl lg:text-2xl font-light tracking-wider">
              LUMINA<span className="text-gray-300">.</span>
            </a>
            <nav className="hidden md:flex items-center space-x-8">
              {["PRODUCTS", "STUDIO", "JOURNAL", "SUPPORT"].map((item) => (
                <a key={item} href="#" className="text-xs uppercase tracking-wide text-gray-600 hover:text-black transition-colors">
                  {item}
                </a>
              ))}
            </nav>
            <div className="flex items-center space-x-3">
              <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                <Heart className="w-5 h-5 text-gray-700" />
              </button>
              <button className="relative p-2 hover:bg-gray-100 rounded-full transition-colors">
                <ShoppingBag className="w-5 h-5 text-gray-700" />
                <span className="absolute top-1 right-1 w-4 h-4 bg-black text-white text-[10px] rounded-full flex items-center justify-center">1</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Product Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          
          {/* Image Gallery */}
          <div className="space-y-4">
            <div className="relative aspect-square overflow-hidden rounded-2xl bg-gray-100">
              <img 
                src={hero.images[selectedImage]} 
                alt={hero.title}
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
              {hero.discount && (
                <div className="absolute top-4 left-4 bg-black text-white text-xs font-bold px-2 py-1 rounded">
                  -{hero.discount}%
                </div>
              )}
              <button className="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-colors">
                <Share2 className="w-4 h-4" />
              </button>
            </div>
            
            {/* Thumbnails */}
            <div className="flex gap-3 overflow-x-auto pb-2">
              {hero.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  className={`relative w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${
                    selectedImage === idx ? "border-black" : "border-transparent"
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            {/* Breadcrumb */}
            <div className="text-xs text-gray-400 uppercase tracking-wide">
              Home / Lighting / Portable Lamps
            </div>

            {/* Title & Rating */}
            <div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-light tracking-tight mb-2">
                {hero.title}
              </h1>
              <p className="text-gray-500 text-sm">{hero.subtitle}</p>
              <div className="flex items-center gap-2 mt-3">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-4 h-4 ${i < Math.floor(hero.rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`} />
                  ))}
                </div>
                <span className="text-sm text-gray-600">{hero.rating} ({hero.reviews} reviews)</span>
              </div>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3">
              <span className="text-4xl font-light">₦{hero.price.toLocaleString("en-NG")}</span>
              {hero.originalPrice && (
                <span className="text-lg text-gray-400 line-through">₦{hero.originalPrice.toLocaleString("en-NG")}</span>
              )}
              {hero.discount && (
                <span className="text-sm text-green-600 font-medium">Save {hero.discount}%</span>
              )}
            </div>

            {/* Description */}
            <p className="text-gray-600 leading-relaxed">
              {hero.description}
            </p>

            {/* Features */}
            <div className="flex flex-wrap gap-2">
              {hero.features.map((feature) => (
                <span key={feature} className="px-3 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">
                  {feature}
                </span>
              ))}
            </div>

            {/* Stock Status */}
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span className="text-sm text-green-600 font-medium">
                {hero.inStock ? "In Stock" : "Out of Stock"}
              </span>
              {hero.freeShipping && (
                <>
                  <span className="text-gray-300">|</span>
                  <Truck className="w-4 h-4 text-gray-500" />
                  <span className="text-sm text-gray-600">Free Shipping</span>
                </>
              )}
            </div>

            {/* Quantity Selector */}
            <div className="flex items-center gap-4">
              <div className="flex items-center border border-gray-300 rounded-full">
                <button 
                  onClick={decreaseQty}
                  className="w-10 h-10 flex items-center justify-center hover:bg-gray-100 transition-colors rounded-l-full"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-12 text-center font-medium">{quantity}</span>
                <button 
                  onClick={increaseQty}
                  className="w-10 h-10 flex items-center justify-center hover:bg-gray-100 transition-colors rounded-r-full"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
              <div className="text-sm text-gray-500">
                Total: ₦{totalPrice.toLocaleString("en-NG")}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <button 
                onClick={handleAddToCart}
                className={`flex-1 py-4 rounded-full font-medium uppercase tracking-wide transition-all flex items-center justify-center gap-2 ${
                  addedToCart 
                    ? "bg-green-600 text-white" 
                    : "bg-black text-white hover:bg-gray-800"
                }`}
              >
                {addedToCart ? (
                  <>
                    <Check className="w-5 h-5" />
                    ADDED TO CART
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-5 h-5" />
                    ADD TO CART
                  </>
                )}
              </button>
              <button 
                onClick={() => setIsLiked(!isLiked)}
                className="px-6 py-4 border border-gray-300 rounded-full hover:border-black transition-colors flex items-center justify-center gap-2"
              >
                <Heart className={`w-5 h-5 ${isLiked ? "fill-red-500 text-red-500" : ""}`} />
                <span className="hidden sm:inline">Wishlist</span>
              </button>
            </div>

            {/* Buy Now Button */}
            <button className="w-full py-4 bg-gray-900 text-white rounded-full font-medium uppercase tracking-wide hover:bg-gray-800 transition-all flex items-center justify-center gap-2">
              BUY NOW
              <ArrowRight className="w-4 h-4" />
            </button>

            {/* Trust Badges */}
            <div className="grid grid-cols-2 gap-3 pt-4 border-t border-gray-100">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Shield className="w-4 h-4" />
                <span>2 Year Warranty</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <RotateCcw className="w-4 h-4" />
                <span>30 Day Returns</span>
              </div>
            </div>
          </div>
        </div>

        {/* Specifications Section */}
        <div className="mt-16 lg:mt-24">
          <div className="border-t border-gray-100 pt-8">
            <h2 className="text-2xl font-light mb-6">Technical Specifications</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {Object.entries(hero.specs).map(([key, value]) => (
                <div key={key} className="flex justify-between py-3 border-b border-gray-100">
                  <span className="text-gray-500 text-sm">{key}</span>
                  <span className="text-gray-900 text-sm font-medium">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="mt-16 lg:mt-24">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: Package, title: "Free Shipping", desc: "On orders over ₦50,000" },
              { icon: CreditCard, title: "Secure Payment", desc: "100% secure transactions" },
              { icon: RotateCcw, title: "Easy Returns", desc: "30-day return policy" },
              { icon: Headphones, title: "24/7 Support", desc: "Dedicated assistance" }
            ].map((feature, idx) => (
              <div key={idx} className="text-center">
                <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <feature.icon className="w-5 h-5" />
                </div>
                <h4 className="font-medium text-sm mb-1">{feature.title}</h4>
                <p className="text-xs text-gray-500">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="mt-16 lg:mt-24 bg-gray-900 rounded-2xl overflow-hidden">
          <div className="grid lg:grid-cols-2">
            <div className="p-8 sm:p-12 text-white">
              <Zap className="w-8 h-8 mb-4" />
              <h3 className="text-2xl font-light mb-2">Never miss a drop</h3>
              <p className="text-gray-400 mb-6">Subscribe for early access to new products and exclusive offers.</p>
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
            <div className="hidden lg:block relative">
              <img 
                src="https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=800&q=80"
                alt="Newsletter"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-gray-100 mt-16 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <h4 className="font-medium mb-4">Shop</h4>
              <ul className="space-y-2 text-sm text-gray-500">
                <li><a href="#" className="hover:text-black transition-colors">All Products</a></li>
                <li><a href="#" className="hover:text-black transition-colors">New Arrivals</a></li>
                <li><a href="#" className="hover:text-black transition-colors">Best Sellers</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-gray-500">
                <li><a href="#" className="hover:text-black transition-colors">FAQs</a></li>
                <li><a href="#" className="hover:text-black transition-colors">Returns</a></li>
                <li><a href="#" className="hover:text-black transition-colors">Contact Us</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-gray-500">
                <li><a href="#" className="hover:text-black transition-colors">About</a></li>
                <li><a href="#" className="hover:text-black transition-colors">Sustainability</a></li>
                <li><a href="#" className="hover:text-black transition-colors">Careers</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-4">Follow</h4>
              <ul className="space-y-2 text-sm text-gray-500">
                <li><a href="#" className="hover:text-black transition-colors">Instagram</a></li>
                <li><a href="#" className="hover:text-black transition-colors">Pinterest</a></li>
                <li><a href="#" className="hover:text-black transition-colors">TikTok</a></li>
              </ul>
            </div>
          </div>
          <div className="text-center text-xs text-gray-400 pt-8 mt-8 border-t">
            © 2024 LUMINA. All rights reserved.
          </div>
        </div>
      </footer>

      {/* Mobile Bottom Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-gray-100 p-4 md:hidden z-40">
        <div className="flex gap-3">
          <button 
            onClick={() => setIsLiked(!isLiked)}
            className="flex-1 border border-gray-300 py-3 rounded-full font-medium text-sm flex items-center justify-center gap-2"
          >
            <Heart className={`w-4 h-4 ${isLiked ? "fill-red-500 text-red-500" : ""}`} />
            Save
          </button>
          <button 
            onClick={handleAddToCart}
            className={`flex-1 py-3 rounded-full font-medium text-sm flex items-center justify-center gap-2 ${
              addedToCart ? "bg-green-600 text-white" : "bg-black text-white"
            }`}
          >
            {addedToCart ? (
              <>
                <Check className="w-4 h-4" />
                Added
              </>
            ) : (
              <>
                <ShoppingBag className="w-4 h-4" />
                Add to Cart
              </>
            )}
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
