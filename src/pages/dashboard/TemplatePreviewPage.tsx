import { Link, useNavigate, useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import {
  ArrowLeft,
  ChevronRight,
  Eye,
  Heart,
  Share2,
  Check,
  Monitor,
  Smartphone,
  Tablet,
  Maximize2,
  Minimize2,
  Download,
  Zap,
  Star,
  Users,
  Clock,
  TrendingUp,
  X,
  Info
} from "lucide-react";

import {
  AsosMarketplacePage,
  CampusMarketplacePage,
  ElectronicsCatalogPage,
  FastFoodCompactPage,
  InstagramFeedPage,
  LuxuryEditorialPage,
  OneProductFocusPage,
  RevolveEditorialPage,
  StreetwearDropPage,
  WhatsAppCatalogPage,
} from "@/pages/templates";

const templatePreviewRegistry = {
  "luxury-editorial": {
    id: "luxury-editorial",
    title: "Luxury Editorial",
    description: "Quiet serif pacing with premium visual breathing room.",
    category: "Fashion",
    popularity: 98,
    likes: 1243,
    timeEstimate: "10 min",
    tags: ["Elegant", "Serif", "High-end", "Visual"],
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80",
    element: <LuxuryEditorialPage />,
  },
  "asos-marketplace": {
    id: "asos-marketplace",
    title: "ASOS Marketplace",
    description: "Dense grid, search-first discovery, and strong filter rails.",
    category: "Marketplace",
    popularity: 95,
    likes: 892,
    timeEstimate: "8 min",
    tags: ["Grid", "Search", "Filters", "Dynamic"],
    image: "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?auto=format&fit=crop&w=1200&q=80",
    element: <AsosMarketplacePage />,
  },
  "revolve-editorial": {
    id: "revolve-editorial",
    title: "Revolve Editorial",
    description: "Campaign-like storytelling with immersive hero imagery.",
    category: "Fashion",
    popularity: 97,
    likes: 1567,
    timeEstimate: "12 min",
    tags: ["Storytelling", "Hero", "Campaign", "Immersive"],
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=80",
    element: <RevolveEditorialPage />,
  },
  "instagram-feed": {
    id: "instagram-feed",
    title: "Instagram Feed",
    description: "Feed-based commerce with swipe-friendly browsing.",
    category: "Social",
    popularity: 94,
    likes: 2341,
    timeEstimate: "6 min",
    tags: ["Feed", "Swipe", "Visual", "Social"],
    image: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&w=1200&q=80",
    element: <InstagramFeedPage />,
  },
  "streetwear-drop": {
    id: "streetwear-drop",
    title: "Streetwear Drop",
    description: "High-contrast hype layout with urgency and scarcity.",
    category: "Streetwear",
    popularity: 96,
    likes: 3102,
    timeEstimate: "8 min",
    tags: ["Urgency", "Hype", "Dark", "Limited"],
    image: "https://images.unsplash.com/photo-1556906781-9a4f3af571a6?auto=format&fit=crop&w=1200&q=80",
    element: <StreetwearDropPage />,
  },
  "fast-food-compact": {
    id: "fast-food-compact",
    title: "Fast Food Compact",
    description: "Rapid add-to-cart patterns built for quick commerce.",
    category: "Food",
    popularity: 92,
    likes: 567,
    timeEstimate: "5 min",
    tags: ["Fast", "Compact", "Quick", "Order"],
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1200&q=80",
    element: <FastFoodCompactPage />,
  },
  "electronics-catalog": {
    id: "electronics-catalog",
    title: "Electronics Catalog",
    description: "Specs-first presentation with comparison-ready cards.",
    category: "Electronics",
    popularity: 93,
    likes: 734,
    timeEstimate: "10 min",
    tags: ["Specs", "Technical", "Grid", "Comparison"],
    image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=1200&q=80",
    element: <ElectronicsCatalogPage />,
  },
  "campus-marketplace": {
    id: "campus-marketplace",
    title: "Campus Marketplace",
    description: "Playful student-led trading with social trust cues.",
    category: "Marketplace",
    popularity: 91,
    likes: 445,
    timeEstimate: "7 min",
    tags: ["Student", "Social", "Trust", "Playful"],
    image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80",
    element: <CampusMarketplacePage />,
  },
  "whatsapp-catalog": {
    id: "whatsapp-catalog",
    title: "WhatsApp Catalog",
    description: "Chat-first sales flow optimized for message handoff.",
    category: "Social",
    popularity: 89,
    likes: 678,
    timeEstimate: "6 min",
    tags: ["Chat", "WhatsApp", "Conversational", "Mobile"],
    image: "https://images.unsplash.com/photo-1611605698335-8b1569810432?auto=format&fit=crop&w=1200&q=80",
    element: <WhatsAppCatalogPage />,
  },
  "one-product-focus": {
    id: "one-product-focus",
    title: "One Product Focus",
    description: "Single-product conversion funnel with zero clutter.",
    category: "Conversion",
    popularity: 94,
    likes: 892,
    timeEstimate: "8 min",
    tags: ["Focus", "Conversion", "Minimal", "Product"],
    image: "https://images.unsplash.com/photo-1517705008128-361805f42e86?auto=format&fit=crop&w=1200&q=80",
    element: <OneProductFocusPage />,
  },
} as const;

type TemplatePreviewId = keyof typeof templatePreviewRegistry;

export default function TemplatePreviewPage() {
  const navigate = useNavigate();
  const { templateId } = useParams();
  const [isLiked, setIsLiked] = useState(false);
  const [viewMode, setViewMode] = useState<"mobile" | "tablet" | "desktop">("desktop");
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showInfo, setShowInfo] = useState(false);
  
  const entry = templateId ? templatePreviewRegistry[templateId as TemplatePreviewId] : null;

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isFullscreen) {
        setIsFullscreen(false);
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isFullscreen]);

  if (!entry) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center">
          <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <X className="w-10 h-10 text-red-500" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Template Not Found</h1>
          <p className="text-gray-500 mb-6">The template you're looking for doesn't exist or has been moved.</p>
          <button
            onClick={() => navigate("/dashboard/template-selection")}
            className="inline-flex items-center gap-2 px-6 py-3 bg-gray-900 text-white rounded-xl font-medium hover:bg-gray-800 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Templates
          </button>
        </div>
      </div>
    );
  }

  const getViewportClass = () => {
    switch(viewMode) {
      case "mobile":
        return "max-w-[375px] mx-auto";
      case "tablet":
        return "max-w-[768px] mx-auto";
      default:
        return "max-w-none";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      
      {/* Sticky Header */}
      <div className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            
            {/* Left Section */}
            <div className="flex items-center gap-4">
              <button
                onClick={() => navigate("/dashboard/template-selection")}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-lg font-semibold">{entry.title}</h1>
                  <span className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded-full">
                    {entry.category}
                  </span>
                </div>
                <p className="text-xs text-gray-500 hidden sm:block">{entry.description}</p>
              </div>
            </div>

            {/* Center - View Controls */}
            <div className="hidden md:flex items-center gap-1 bg-gray-100 rounded-full p-1">
              <button
                onClick={() => setViewMode("mobile")}
                className={`p-2 rounded-full transition-all ${
                  viewMode === "mobile" ? "bg-white shadow-sm text-gray-900" : "text-gray-500 hover:text-gray-700"
                }`}
              >
                <Smartphone className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode("tablet")}
                className={`p-2 rounded-full transition-all ${
                  viewMode === "tablet" ? "bg-white shadow-sm text-gray-900" : "text-gray-500 hover:text-gray-700"
                }`}
              >
                <Tablet className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode("desktop")}
                className={`p-2 rounded-full transition-all ${
                  viewMode === "desktop" ? "bg-white shadow-sm text-gray-900" : "text-gray-500 hover:text-gray-700"
                }`}
              >
                <Monitor className="w-4 h-4" />
              </button>
            </div>

            {/* Right Section */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsFullscreen(!isFullscreen)}
                className="hidden sm:flex p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                {isFullscreen ? <Minimize2 className="w-5 h-5" /> : <Maximize2 className="w-5 h-5" />}
              </button>
              <button
                onClick={() => setShowInfo(!showInfo)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <Info className="w-5 h-5" />
              </button>
              <button
                onClick={() => setIsLiked(!isLiked)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <Heart className={`w-5 h-5 ${isLiked ? "fill-red-500 text-red-500" : ""}`} />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <Share2 className="w-5 h-5" />
              </button>
              <Link
                to="/dashboard/theme-selection"
                className="hidden sm:flex items-center gap-2 px-4 py-2 bg-gray-900 text-white rounded-lg text-sm font-medium hover:bg-gray-800 transition-colors"
              >
                Continue
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Info Panel */}
      {showInfo && (
        <div className="fixed inset-0 z-40 bg-black/50 flex items-center justify-center p-4" onClick={() => setShowInfo(false)}>
          <div className="bg-white rounded-2xl max-w-md w-full p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-start mb-4">
              <h2 className="text-xl font-bold">{entry.title}</h2>
              <button onClick={() => setShowInfo(false)} className="p-1 hover:bg-gray-100 rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold mb-2">Description</h3>
                <p className="text-gray-600 text-sm">{entry.description}</p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {entry.tags.map((tag) => (
                    <span key={tag} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Stats</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Popularity</span>
                    <span className="font-medium">{entry.popularity}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Likes</span>
                    <span className="font-medium">{entry.likes.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Setup Time</span>
                    <span className="font-medium">{entry.timeEstimate}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Preview Area */}
      <div className={`${isFullscreen ? 'fixed inset-0 z-50 bg-gray-100 overflow-auto' : 'py-6 sm:py-8'}`}>
        <div className={`px-4 sm:px-6 transition-all duration-300 ${getViewportClass()}`}>
          {/* Device Frame for Mobile/Tablet */}
          {(viewMode === "mobile" || viewMode === "tablet") && (
            <div className={`relative bg-gray-900 rounded-3xl p-3 shadow-2xl ${viewMode === "mobile" ? "max-w-[375px] mx-auto" : "max-w-[768px] mx-auto"}`}>
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-5 bg-gray-900 rounded-b-xl" />
              <div className="bg-white rounded-2xl overflow-hidden">
                {entry.element}
              </div>
              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-24 h-1 bg-gray-700 rounded-full" />
            </div>
          )}
          
          {/* Desktop View */}
          {viewMode === "desktop" && (
            <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-200">
              {entry.element}
            </div>
          )}
        </div>
      </div>

      {/* Bottom Bar for Mobile */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 md:hidden z-30">
        <div className="flex gap-3">
          <Link
            to="/dashboard/template-selection"
            className="flex-1 border border-gray-300 py-3 rounded-xl text-center font-medium"
          >
            Back
          </Link>
          <Link
            to="/dashboard/theme-selection"
            className="flex-1 bg-gray-900 text-white py-3 rounded-xl text-center font-medium"
          >
            Continue
          </Link>
        </div>
      </div>

      {/* Floating Action Button for Fullscreen Exit */}
      {isFullscreen && (
        <button
          onClick={() => setIsFullscreen(false)}
          className="fixed top-20 right-4 z-50 bg-white shadow-lg rounded-full p-3 hover:bg-gray-50 transition-colors"
        >
          <Minimize2 className="w-5 h-5" />
        </button>
      )}
    </div>
  );
}