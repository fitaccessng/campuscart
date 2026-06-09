import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  Grid3x3,
  LayoutGrid,
  Sparkles,
  TrendingUp,
  ShoppingBag,
  Zap,
  MessageCircle,
  Camera,
  Package,
  Smartphone,
  Monitor,
  Star,
  Users,
  Clock,
  ChevronRight,
  Eye,
  Heart,
  Shield
} from "lucide-react";

import { useUpdateVendor, useVendor } from "@/features/vendors/hooks";
import { getStoredTemplateId, persistTemplateId } from "@/lib/storefrontPreferences";
import { resolveTemplateId, templateCatalog } from "@/templates";

export default function TemplateSelectionPage() {
  const navigate = useNavigate();
  const { data: vendor } = useVendor();
  const updateVendor = useUpdateVendor();

  const [selectedTemplateId, setSelectedTemplateId] = useState<(typeof templateCatalog)[number]["id"]>(templateCatalog[0].id);
  const [status, setStatus] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(true);
  const [hoveredTemplate, setHoveredTemplate] = useState<string | null>(null);

  useEffect(() => {
    const storedTemplateId = vendor?.id ? getStoredTemplateId(vendor.id) : getStoredTemplateId();
    const resolvedTemplateId = resolveTemplateId(vendor?.template_id ?? storedTemplateId);
    const matchedTemplateId = templateCatalog.find((template) => template.id === resolvedTemplateId)?.id;
    if (matchedTemplateId) setSelectedTemplateId(matchedTemplateId);
  }, [vendor]);

  const selectedTemplate = useMemo(
    () => templateCatalog.find((template) => template.id === selectedTemplateId) ?? templateCatalog[0],
    [selectedTemplateId],
  );

  const saveTemplate = () => {
    if (!vendor) {
      navigate("/dashboard/theme-selection");
      return;
    }

    updateVendor.mutate(
      {
        vendorId: vendor.id,
        payload: {
          template_id: selectedTemplateId,
          onboarding_data: {
            ...(vendor.onboarding_data ?? {}),
            template_id: selectedTemplateId,
            theme_id: vendor.theme_id ?? "minimal-grid",
          },
        },
      },
      {
        onSuccess: () => {
          persistTemplateId(selectedTemplateId, vendor.id);
          setIsSuccess(true);
          setStatus(`✨ Template set to "${selectedTemplate.name}" successfully!`);
          setTimeout(() => navigate("/dashboard/theme-selection"), 900);
        },
        onError: (error: unknown) => {
          setIsSuccess(false);
          setStatus(error instanceof Error ? error.message : "Unable to save template selection.");
        },
      },
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100">
      
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white">
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 backdrop-blur-sm rounded-full text-sm mb-4">
                <Sparkles className="w-4 h-4" />
                <span className="text-xs font-medium">Step 2 of 4</span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-3">
                Choose Your Template
              </h1>
              <p className="text-lg text-slate-300 max-w-2xl">
                Templates control the layout and structure of your store. 
                Pick one that matches your brand's personality.
              </p>
            </div>
            <button
              onClick={saveTemplate}
              className="group bg-white text-slate-900 px-6 py-3 rounded-xl font-semibold flex items-center gap-2 hover:shadow-lg transition-all active:scale-95"
            >
              Continue to Themes
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        
        {/* Status Message */}
        <AnimatePresence>
          {status && (
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              className={`mb-8 rounded-2xl border p-4 shadow-lg ${
                isSuccess 
                  ? "border-emerald-200 bg-emerald-50 text-emerald-800" 
                  : "border-rose-200 bg-rose-50 text-rose-800"
              }`}
            >
              <div className="flex items-center gap-3">
                {isSuccess ? <Check className="w-5 h-5" /> : <Zap className="w-5 h-5" />}
                <p className="font-medium">{status}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Template Gallery */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">Available Templates</h2>
              <p className="text-slate-500 mt-1">Choose from 10 professionally designed layouts</p>
            </div>
            <div className="text-sm text-slate-400">
              {templateCatalog.length} templates available
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {templateCatalog.map((template) => {
              const isSelected = template.id === selectedTemplateId;
              
              return (
                <motion.div
                  key={template.id}
                  className={`group relative transition-all duration-300 ${
                    isSelected ? 'scale-[1.02]' : 'scale-100'
                  }`}
                  whileHover={{ y: -4 }}
                >
                  <div className={`relative rounded-2xl overflow-hidden border-2 transition-all duration-300 ${
                    isSelected 
                      ? 'border-slate-900 bg-white shadow-xl' 
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}>
                    
                    <div className="relative h-48 overflow-hidden bg-gradient-to-br from-slate-100 via-white to-slate-200">
                      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(15,23,42,0.08),_transparent_45%),radial-gradient(circle_at_bottom_right,_rgba(15,23,42,0.06),_transparent_40%)]" />
                      <div className="absolute inset-0 flex items-end justify-between p-4">
                        <div className="max-w-[70%]">
                          <div className="text-[10px] font-black uppercase tracking-[0.22em] text-slate-500">Template layout</div>
                          <div className="mt-2 text-xl font-black text-slate-900">{template.name}</div>
                        </div>
                        <div className="rounded-full bg-slate-900 px-3 py-1 text-[10px] font-black uppercase tracking-[0.22em] text-white">
                          Live-ready
                        </div>
                      </div>
                    </div>
                    
                    <div className="p-5">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <div className="inline-flex p-2 rounded-xl bg-slate-900 text-white mb-3">
                            <LayoutGrid className="w-4 h-4" />
                          </div>
                          <h3 className="text-lg font-bold text-slate-900">{template.name}</h3>
                        </div>
                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                          isSelected 
                            ? 'border-slate-900 bg-slate-900' 
                            : 'border-slate-300 bg-white'
                        }`}>
                          {isSelected && <Check className="w-3 h-3 text-white" />}
                        </div>
                      </div>
                      
                      <p className="text-sm text-slate-500 leading-relaxed mb-4">
                        {template.description}
                      </p>
                      
                      {/* Action Buttons */}
                      <div className="flex gap-2 pt-3 border-t border-slate-100">
                        <button
                          onClick={() => {
                            setSelectedTemplateId(template.id);
                            setStatus(`Previewing "${template.name}".`);
                            setIsSuccess(true);
                          }}
                          className="flex-1 py-2 rounded-lg bg-slate-100 text-slate-700 text-sm font-medium hover:bg-slate-200 transition-colors"
                        >
                          Select
                        </button>
                        <Link
                          to={`/dashboard/template-preview/${template.id}`}
                          className="flex-1 py-2 rounded-lg border border-slate-200 text-slate-600 text-sm font-medium hover:border-slate-300 hover:bg-slate-50 transition-colors flex items-center justify-center gap-1"
                        >
                          <Eye className="w-3 h-3" />
                          View
                        </Link>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Preview Gallery Section */}
        <div className="rounded-3xl bg-gradient-to-br from-slate-50 to-white border border-slate-200 p-6 lg:p-8">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-100 rounded-full text-sm mb-3">
                <Eye className="w-4 h-4 text-slate-600" />
                <span className="text-xs font-medium text-slate-600">Live Previews</span>
              </div>
              <h2 className="text-2xl font-bold text-slate-900">See Templates in Action</h2>
              <p className="text-slate-500 mt-1">Explore full interactive previews before making your choice</p>
            </div>
            <Link
              to="/dashboard/template-preview/luxury-editorial"
              className="inline-flex items-center gap-2 px-6 py-3 bg-slate-900 text-white rounded-xl font-medium hover:bg-slate-800 transition-all group"
            >
              Browse Gallery
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {templateCatalog.slice(0, 5).map((template) => (
              <Link
                key={template.id}
                to={`/dashboard/template-preview/${template.id}`}
                className="group relative rounded-xl overflow-hidden border border-slate-200 bg-white transition-all hover:shadow-lg hover:-translate-y-1"
              >
                <div className="aspect-[4/3] overflow-hidden bg-gradient-to-br from-slate-100 via-white to-slate-200">
                  <div className="flex h-full items-end p-3">
                    <div className="rounded-full bg-white/80 px-3 py-1 text-[10px] font-black uppercase tracking-[0.22em] text-slate-900 backdrop-blur">
                      Preview ready
                    </div>
                  </div>
                </div>
                <div className="p-3">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="text-sm font-semibold text-slate-900">{template.name}</h3>
                    <div className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                  </div>
                  <p className="text-xs text-slate-500 line-clamp-2">{template.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Features Section */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: Shield, title: "Mobile Optimized", desc: "All templates are fully responsive" },
            { icon: Zap, title: "Fast Loading", desc: "Optimized for performance" },
            { icon: Smartphone, title: "Touch Friendly", desc: "Perfect for mobile shoppers" },
            { icon: Heart, title: "Customizable", desc: "Extensive styling options" }
          ].map((feature, idx) => (
            <div key={idx} className="text-center p-4">
              <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <feature.icon className="w-5 h-5 text-slate-600" />
              </div>
              <h3 className="text-sm font-semibold text-slate-900 mb-1">{feature.title}</h3>
              <p className="text-xs text-slate-500">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Mobile Bottom Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 p-4 md:hidden z-30">
        <div className="flex gap-3">
          <button
            onClick={saveTemplate}
            className="flex-1 bg-slate-900 text-white py-3 rounded-xl font-medium"
          >
            Continue
          </button>
        </div>
      </div>
    </div>
  );
}
