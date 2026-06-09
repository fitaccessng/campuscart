import { useState } from "react";
import { getThemeById } from "@/data/mvp";
import { PreviewVendorIdentity, previewVendorProfiles } from "./previewVendorIdentity";
import { 
  Send, 
  MessageCircle, 
  ShoppingBag, 
  Star, 
  Clock, 
  Truck, 
  Shield,
  ChevronRight,
  Zap,
  Phone,
  Copy,
  Check,
  ThumbsUp,
  Package,
  Percent,
  Award
} from "lucide-react";

const waItems = [
  { 
    id: "w1", 
    title: "Premium School Bag", 
    description: "Durable water-resistant backpack with laptop compartment. Perfect for students and professionals.",
    price: 16500,
    originalPrice: 22000,
    discount: 25,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80",
    category: "Bags",
    popular: true,
    stock: 45
  },
  { 
    id: "w2", 
    title: "Premium Jollof Plate Set", 
    description: "Complete ceramic dinner set including plates, bowls, and serving spoons. Microwave and dishwasher safe.",
    price: 3500,
    originalPrice: 5000,
    discount: 30,
    image: "https://images.unsplash.com/photo-1588009032070-110aa8461263?auto=format&fit=crop&w=800&q=80",
    category: "Kitchen",
    popular: true,
    stock: 120
  },
  { 
    id: "w3", 
    title: "Adjustable Phone Stand", 
    description: "Universal aluminum phone stand with 360° rotation. Compatible with all smartphones.",
    price: 2200,
    originalPrice: 3500,
    discount: 37,
    image: "https://images.unsplash.com/photo-1586105251261-72a756497a11?auto=format&fit=crop&w=800&q=80",
    category: "Accessories",
    popular: false,
    stock: 89
  },
  {
    id: "w4",
    title: "Wireless Earbuds",
    description: "Bluetooth 5.3 earbuds with charging case. 20hr battery life, crystal clear sound.",
    price: 12500,
    originalPrice: 18000,
    discount: 30,
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=800&q=80",
    category: "Electronics",
    popular: true,
    stock: 34
  },
];

export default function WhatsAppCatalogPage() {
  const theme = getThemeById("catalog-mode");
  const vendor = previewVendorProfiles["whatsapp-catalog"];
  const [selectedItem, setSelectedItem] = useState<string | null>(null);
  const [copiedItem, setCopiedItem] = useState<string | null>(null);
  const [messageSent, setMessageSent] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"catalog" | "cart" | "info">("catalog");

  const phoneNumber = "2348012345678"; // Replace with actual number
  const whatsappLink = (item: typeof waItems[0], type: "order" | "quote") => {
    const message = type === "order" 
      ? `Hello! I'm interested in ordering ${item.title} for ₦${item.price.toLocaleString("en-NG")}. Please confirm availability.`
      : `Hi, I'd like to request a price quote for ${item.title}. Let me know if there are bundle options available.`;
    return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedItem(id);
    setTimeout(() => setCopiedItem(null), 2000);
  };

  const quickReplies = [
    "What's the delivery time?",
    "Available colors?",
    "Bulk purchase discount?",
    "Warranty information"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#e8f5e9] to-[#c8e6c9]">
      <div className="mx-auto max-w-7xl px-4 pt-4 sm:px-6 lg:px-8">
        <PreviewVendorIdentity vendor={vendor} theme={theme} />
      </div>
      
      {/* WhatsApp-style Header */}
      <div className="sticky top-0 z-50 bg-[#075E54] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <MessageCircle className="w-6 h-6 fill-white" />
              <div>
                <h1 className="font-semibold text-base">Store Catalog</h1>
                <p className="text-xs text-white/70">Online • Usually replies in minutes</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button className="p-2 hover:bg-white/10 rounded-full transition-colors">
                <ShoppingBag className="w-5 h-5" />
              </button>
              <button className="p-2 hover:bg-white/10 rounded-full transition-colors">
                <Phone className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        
        {/* Welcome Banner */}
        <div className="bg-gradient-to-r from-[#25D366] to-[#128C7E] rounded-2xl p-6 mb-6 text-white">
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-2xl font-bold mb-2">Welcome to our Store! 👋</h2>
              <p className="text-white/90 text-sm max-w-md">
                Browse our catalog and order directly via WhatsApp. Quick responses and fast delivery.
              </p>
              <div className="flex gap-2 mt-4">
                <span className="bg-white/20 backdrop-blur-sm rounded-full px-3 py-1 text-xs font-medium">24/7 Support</span>
                <span className="bg-white/20 backdrop-blur-sm rounded-full px-3 py-1 text-xs font-medium">Fast Shipping</span>
              </div>
            </div>
            <div className="hidden sm:block">
              <MessageCircle className="w-16 h-16 text-white/20" />
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
          <div className="bg-white rounded-xl p-3 text-center">
            <Package className="w-5 h-5 text-[#25D366] mx-auto mb-1" />
            <div className="text-lg font-bold">{waItems.length}+</div>
            <div className="text-xs text-gray-500">Products</div>
          </div>
          <div className="bg-white rounded-xl p-3 text-center">
            <ThumbsUp className="w-5 h-5 text-[#25D366] mx-auto mb-1" />
            <div className="text-lg font-bold">4.9</div>
            <div className="text-xs text-gray-500">Rating</div>
          </div>
          <div className="bg-white rounded-xl p-3 text-center">
            <Truck className="w-5 h-5 text-[#25D366] mx-auto mb-1" />
            <div className="text-lg font-bold">24h</div>
            <div className="text-xs text-gray-500">Delivery</div>
          </div>
          <div className="bg-white rounded-xl p-3 text-center">
            <Percent className="w-5 h-5 text-[#25D366] mx-auto mb-1" />
            <div className="text-lg font-bold">Up to 40%</div>
            <div className="text-xs text-gray-500">Off</div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 border-b border-gray-200">
          {[
            { id: "catalog", label: "Catalog", icon: Package },
            { id: "cart", label: "My Cart", icon: ShoppingBag },
            { id: "info", label: "Info", icon: Shield }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-4 py-3 text-sm font-medium transition-all ${
                activeTab === tab.id
                  ? "text-[#075E54] border-b-2 border-[#075E54]"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Catalog Grid */}
        {activeTab === "catalog" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {waItems.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform hover:scale-105"
                  />
                  {item.discount && (
                    <div className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
                      -{item.discount}%
                    </div>
                  )}
                  {item.popular && (
                    <div className="absolute top-3 right-3 bg-[#25D366] text-white text-xs font-bold px-2 py-1 rounded">
                      Popular
                    </div>
                  )}
                </div>
                
                <div className="p-4">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-bold text-lg">{item.title}</h3>
                      <p className="text-xs text-gray-500">{item.category}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-gray-400 line-through">₦{item.originalPrice.toLocaleString("en-NG")}</div>
                      <div className="text-xl font-bold text-[#075E54]">₦{item.price.toLocaleString("en-NG")}</div>
                    </div>
                  </div>
                  
                  <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                    {item.description}
                  </p>
                  
                  <div className="flex items-center gap-2 mb-3 text-xs text-gray-500">
                    <Clock className="w-3 h-3" />
                    <span>In stock: {item.stock} units</span>
                  </div>
                  
                  <div className="flex gap-2">
                    <a
                      href={whatsappLink(item, "order")}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 bg-[#25D366] text-white py-2.5 rounded-xl text-sm font-medium flex items-center justify-center gap-2 hover:bg-[#20b859] transition-colors"
                    >
                      <Send className="w-4 h-4" />
                      Order Now
                    </a>
                    <button
                      onClick={() => copyToClipboard(item.title, item.id)}
                      className="px-4 py-2.5 border border-gray-300 rounded-xl hover:border-[#25D366] transition-colors"
                    >
                      {copiedItem === item.id ? (
                        <Check className="w-4 h-4 text-green-500" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Cart Tab */}
        {activeTab === "cart" && (
          <div className="bg-white rounded-2xl p-6">
            <div className="text-center py-8">
              <ShoppingBag className="w-16 h-16 text-gray-300 mx-auto mb-3" />
              <h3 className="text-lg font-medium text-gray-900 mb-1">Your cart is empty</h3>
              <p className="text-sm text-gray-500">Add items from the catalog to get started</p>
              <button 
                onClick={() => setActiveTab("catalog")}
                className="mt-4 px-6 py-2 bg-[#25D366] text-white rounded-full text-sm font-medium"
              >
                Browse Catalog
              </button>
            </div>
          </div>
        )}

        {/* Info Tab */}
        {activeTab === "info" && (
          <div className="bg-white rounded-2xl p-6 space-y-6">
            <div>
              <h3 className="font-bold text-lg mb-3">How to Order</h3>
              <div className="space-y-3">
                {[
                  "1. Browse our catalog and find your desired item",
                  "2. Click 'Order Now' to open WhatsApp",
                  "3. Confirm your order details and provide delivery address",
                  "4. Make payment and receive confirmation",
                  "5. Get your order delivered within 24-48 hours"
                ].map((step, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-sm text-gray-600">
                    <div className="w-5 h-5 bg-[#25D366] text-white rounded-full flex items-center justify-center text-xs font-bold mt-0.5">
                      {idx + 1}
                    </div>
                    <span>{step}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t pt-6">
              <h3 className="font-bold text-lg mb-3">Payment Methods</h3>
              <div className="flex flex-wrap gap-3">
                {["Bank Transfer", "USSD", "POS", "Cash on Delivery"].map((method) => (
                  <span key={method} className="px-3 py-1 bg-gray-100 rounded-full text-xs">
                    {method}
                  </span>
                ))}
              </div>
            </div>

            <div className="border-t pt-6">
              <h3 className="font-bold text-lg mb-3">Quick Replies</h3>
              <div className="flex flex-wrap gap-2">
                {quickReplies.map((reply) => (
                  <button
                    key={reply}
                    onClick={() => copyToClipboard(reply, reply)}
                    className="px-3 py-2 bg-gray-100 rounded-full text-xs hover:bg-[#25D366] hover:text-white transition-colors"
                  >
                    {reply}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* WhatsApp Floating Button */}
        <a
          href={`https://wa.me/${phoneNumber}?text=${encodeURIComponent("Hello! I'd like to place an order.")}`}
          target="_blank"
          rel="noopener noreferrer"
          className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
        >
          <MessageCircle className="w-7 h-7 text-white fill-white" />
        </a>

        {/* Quick Action Bar */}
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-3 md:hidden z-40">
          <div className="flex gap-3">
            <button 
              onClick={() => setActiveTab("catalog")}
              className={`flex-1 py-3 rounded-xl text-sm font-medium transition-colors ${
                activeTab === "catalog" ? "bg-[#25D366] text-white" : "bg-gray-100 text-gray-700"
              }`}
            >
              Catalog
            </button>
            <button 
              onClick={() => setActiveTab("cart")}
              className={`flex-1 py-3 rounded-xl text-sm font-medium transition-colors ${
                activeTab === "cart" ? "bg-[#25D366] text-white" : "bg-gray-100 text-gray-700"
              }`}
            >
              Cart
            </button>
            <button 
              onClick={() => setActiveTab("info")}
              className={`flex-1 py-3 rounded-xl text-sm font-medium transition-colors ${
                activeTab === "info" ? "bg-[#25D366] text-white" : "bg-gray-100 text-gray-700"
              }`}
            >
              Info
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.05);
          }
        }
        .animate-pulse-fast {
          animation: pulse 1.5s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
