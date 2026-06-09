import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

import { DashboardDesktopBottomNav } from "@/components";
import { useUpdateVendor, useVendor } from "@/features/vendors/hooks";
import { getStorefrontUrl, toSlug } from "@/lib/campuscart";
import { getStoredTemplateId, getStoredThemeId, persistTemplateId, persistThemeId } from "@/lib/storefrontPreferences";

export default function BrandingPage() {
  const navigate = useNavigate();
  const { data: vendor } = useVendor();
  const updateVendor = useUpdateVendor();

  const [logoUrl, setLogoUrl] = useState("");
  const [bannerUrl, setBannerUrl] = useState("");
  const [brandColor, setBrandColor] = useState("#0f7f5d");
  const [onboardingSummary, setOnboardingSummary] = useState("");
  const [status, setStatus] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [bannerFile, setBannerFile] = useState<File | null>(null);

  // Local helper objects for real-time transient UI previews without waiting for mutation loops
  const [logoPreview, setLogoPreview] = useState<string | null>(null);
  const [bannerPreview, setBannerPreview] = useState<string | null>(null);
  const storeSlug = vendor?.slug ?? toSlug(vendor?.store_name ?? "store");
  const storefrontUrl = getStorefrontUrl(storeSlug);

  useEffect(() => {
    if (!vendor) return;
    setLogoUrl(vendor.logo_url ?? "");
    setBannerUrl(vendor.banner_url ?? "");
    setBrandColor(vendor.brand_color ?? "#0f7f5d");
    
    const onboardingData = vendor.onboarding_data ?? {};
    const summary = [
      typeof onboardingData.store_name === "string" ? onboardingData.store_name : vendor.store_name,
      typeof onboardingData.category === "string" ? onboardingData.category : vendor.category,
      typeof onboardingData.location === "string" ? onboardingData.location : vendor.location,
      typeof onboardingData.template_id === "string" ? onboardingData.template_id : vendor.template_id,
      typeof onboardingData.theme_id === "string" ? onboardingData.theme_id : vendor.theme_id,
    ]
      .filter(Boolean)
      .join(" · ");
    setOnboardingSummary(summary);
  }, [vendor]);

  // Hook into local file states to generate clean UI-layer mock blob references
  useEffect(() => {
    if (!logoFile) {
      setLogoPreview(null);
      return;
    }
    const objectUrl = URL.createObjectURL(logoFile);
    setLogoPreview(objectUrl);
    return () => URL.revokeObjectURL(objectUrl);
  }, [logoFile]);

  useEffect(() => {
    if (!bannerFile) {
      setBannerPreview(null);
      return;
    }
    const objectUrl = URL.createObjectURL(bannerFile);
    setBannerPreview(objectUrl);
    return () => URL.revokeObjectURL(objectUrl);
  }, [bannerFile]);

  const fileToDataUrl = (file: File) =>
    new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result ?? ""));
      reader.onerror = () => reject(new Error("Unable to read the selected file"));
      reader.readAsDataURL(file);
    });

  const saveBranding = async () => {
    if (!vendor) return;
    setStatus(null);
    setIsSuccess(false);

    let nextLogo = logoUrl;
    let nextBanner = bannerUrl;

    try {
      if (logoFile) {
        nextLogo = await fileToDataUrl(logoFile);
        setLogoUrl(nextLogo);
      }
      if (bannerFile) {
        nextBanner = await fileToDataUrl(bannerFile);
        setBannerUrl(nextBanner);
      }

      updateVendor.mutate(
        {
          vendorId: vendor.id,
          payload: {
            logo_url: nextLogo || null,
            banner_url: nextBanner || null,
            brand_color: brandColor,
            template_id: vendor.template_id ?? getStoredTemplateId(vendor.id) ?? "asos-marketplace",
            theme_id: vendor.theme_id ?? getStoredThemeId(vendor.id) ?? "minimal-grid",
            onboarding_data: {
              ...(vendor.onboarding_data ?? {}),
              store_name: vendor.store_name,
              category: vendor.category,
              location: vendor.location,
              template_id: vendor.template_id ?? getStoredTemplateId(vendor.id) ?? "asos-marketplace",
              theme_id: vendor.theme_id ?? getStoredThemeId(vendor.id) ?? "minimal-grid",
            },
          },
        },
        {
          onSuccess: () => {
            if (vendor.id) {
              if (vendor.template_id) persistTemplateId(vendor.template_id, vendor.id);
              if (vendor.theme_id) persistThemeId(vendor.theme_id, vendor.id);
            }
            setIsSuccess(true);
            setStatus("Branding assets updated successfully.");
            // Direct system redirection directly following active pipeline changes
            navigate("/dashboard");
          },
          onError: (error: unknown) => {
            setIsSuccess(false);
            setStatus(error instanceof Error ? error.message : "Unable to save branding.");
          },
        },
      );
    } catch (err) {
      setIsSuccess(false);
      setStatus(err instanceof Error ? err.message : "File preparation failed.");
    }
  };

  return (
    <div className="bg-gradient-to-br from-slate-50 via-white to-indigo-50/20 min-h-screen pb-32 overflow-x-hidden">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:opsz,wght@14..32,300;14..32,400;14..32,500;14..32,600;14..32,700;14..32,800&display=swap');
        
        * {
          font-family: 'Inter', sans-serif;
        }
        
        .material-symbols-outlined {
          font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
        }

        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}</style>

      {/* Synchronized Studio Header Action Bar */}
      <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-xl border-b border-gray-100 shadow-sm">
        <div className="flex items-center justify-between px-4 sm:px-6 w-full max-w-7xl mx-auto h-14 sm:h-16">
          <div className="flex items-center gap-2 sm:gap-3">
            <button 
              onClick={() => navigate("/dashboard")}
              className="p-1.5 sm:p-2 rounded-xl hover:bg-gray-100 transition-all duration-200 active:scale-95 text-gray-600 flex items-center justify-center"
            >
              <span className="material-symbols-outlined text-xl sm:text-2xl">arrow_back</span>
            </button>
            <div>
              <h1 className="text-sm sm:text-base font-bold text-gray-900">Brand Identity</h1>
              <p className="text-[10px] sm:text-xs text-gray-400 font-medium">Configure permanent public storefront cosmetics</p>
            </div>
          </div>

          <button
            onClick={saveBranding}
            disabled={!vendor || updateVendor.isPending}
            className="px-4 py-1.5 sm:py-2 text-xs font-bold rounded-xl bg-slate-900 hover:bg-slate-800 disabled:bg-slate-300 text-white shadow-xs transition-all active:scale-98 flex items-center gap-1.5"
          >
            {updateVendor.isPending ? (
              <>
                <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>Saving...</span>
              </>
            ) : (
              <>
                <span className="material-symbols-outlined text-sm">cloud_upload</span>
                <span>Save Assets</span>
              </>
            )}
          </button>
        </div>
      </header>

      {/* Main Studio Workspace container */}
      <main className="px-4 sm:px-6 py-6 sm:py-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT 7-COLUMNS: IDENTITY CONFIGURATION FORM NODES */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="text-[10px] font-extrabold text-indigo-600 uppercase tracking-wider bg-indigo-50 px-2 py-1 rounded-md">
                Asset Manager
              </span>
              <h2 className="text-xl font-black text-gray-900 mt-2">Upload Store Identity Pack</h2>
              <p className="text-xs text-gray-400 mt-1 leading-relaxed">
                Configure your media collateral tokens. These branding configurations map dynamically onto native customer WhatsApp product interfaces, web view indexes, and global lookups.
              </p>
            </div>

            {/* Response Alert Feedback Banner */}
            <AnimatePresence>
              {status && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className={`p-3.5 border rounded-xl text-xs font-semibold flex items-center gap-2.5 shadow-xs ${
                    isSuccess 
                      ? "bg-emerald-50 border-emerald-100 text-emerald-800" 
                      : "bg-rose-50 border-rose-100 text-rose-800"
                  }`}
                >
                  <span className={`material-symbols-outlined text-lg ${isSuccess ? "text-emerald-600" : "text-rose-600"}`}>
                    {isSuccess ? "verified_user" : "error"}
                  </span>
                  <span>{status}</span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Media Upload Grid fields */}
            <div className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* BRAND LOGO INTERACTIVE CARD DROPZONE */}
                <div className="p-4 bg-white rounded-2xl border border-slate-100 shadow-xs flex flex-col justify-between group">
                  <div>
                    <label className="text-xs font-bold text-gray-700 block">Logo Thumbnail</label>
                    <p className="text-[11px] text-gray-400 mt-0.5 leading-tight">Square aspect 1:1 format vector or PNG.</p>
                  </div>
                  
                  <div className="mt-4 relative border border-dashed border-slate-200 rounded-xl bg-slate-50/50 p-4 transition-all group-hover:border-indigo-400 group-hover:bg-indigo-50/10 flex flex-col items-center justify-center min-h-[110px] text-center overflow-hidden">
                    {logoPreview || logoUrl ? (
                      <div className="relative group/thumb w-16 h-16 rounded-xl overflow-hidden shadow-xs border border-white">
                        <img 
                          src={logoPreview || logoUrl} 
                          alt="Logo View" 
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/thumb:opacity-100 transition-opacity flex items-center justify-center text-white">
                          <span className="material-symbols-outlined text-sm">edit</span>
                        </div>
                      </div>
                    ) : (
                      <>
                        <span className="material-symbols-outlined text-slate-400 text-2xl mb-1">add_photo_alternate</span>
                        <span className="text-[10px] font-bold text-gray-400">Choose custom image</span>
                      </>
                    )}
                    <input 
                      type="file" 
                      accept="image/*" 
                      className="absolute inset-0 opacity-0 cursor-pointer" 
                      onChange={(e) => setLogoFile(e.target.files?.[0] ?? null)}
                    />
                  </div>
                </div>

                {/* BRAND BANNER INTERACTIVE CARD DROPZONE */}
                <div className="p-4 bg-white rounded-2xl border border-slate-100 shadow-xs flex flex-col justify-between group">
                  <div>
                    <label className="text-xs font-bold text-gray-700 block">Cover Banner</label>
                    <p className="text-[11px] text-gray-400 mt-0.5 leading-tight">Landscape aspect 16:9 panoramic wallpaper.</p>
                  </div>
                  
                  <div className="mt-4 relative border border-dashed border-slate-200 rounded-xl bg-slate-50/50 p-4 transition-all group-hover:border-indigo-400 group-hover:bg-indigo-50/10 flex flex-col items-center justify-center min-h-[110px] text-center overflow-hidden">
                    {bannerPreview || bannerUrl ? (
                      <div className="relative group/thumb w-full h-16 rounded-xl overflow-hidden shadow-xs border border-white">
                        <img 
                          src={bannerPreview || bannerUrl} 
                          alt="Banner View" 
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/thumb:opacity-100 transition-opacity flex items-center justify-center text-white">
                          <span className="material-symbols-outlined text-sm">edit</span>
                        </div>
                      </div>
                    ) : (
                      <>
                        <span className="material-symbols-outlined text-slate-400 text-2xl mb-1">landscape</span>
                        <span className="text-[10px] font-bold text-gray-400">Choose scenery cover</span>
                      </>
                    )}
                    <input 
                      type="file" 
                      accept="image/*" 
                      className="absolute inset-0 opacity-0 cursor-pointer" 
                      onChange={(e) => setBannerFile(e.target.files?.[0] ?? null)}
                    />
                  </div>
                </div>

              </div>

              {/* INTEGRATED BRAND TOKENS INTERACTIVE BLOCK */}
              <div className="p-4 bg-white rounded-2xl border border-slate-100 shadow-xs space-y-4">
                <div>
                  <label className="text-xs font-bold text-gray-700 block">Primary Theme Token Color</label>
                  <p className="text-[11px] text-gray-400 mt-0.5">Used to color structural canvas points, primary action button layouts, and badges.</p>
                </div>

                <div className="flex items-center gap-3">
                  <div className="relative w-12 h-12 rounded-xl overflow-hidden shadow-xs border border-slate-200 shrink-0">
                    <input 
                      type="color" 
                      value={brandColor} 
                      onChange={(e) => setBrandColor(e.target.value)} 
                      className="absolute -inset-2 w-[200%] h-[200%] cursor-pointer p-0 border-0"
                    />
                  </div>
                  <div className="flex-1 relative">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[11px] font-mono font-extrabold text-slate-400 uppercase">HEX</span>
                    <input 
                      type="text" 
                      value={brandColor.toUpperCase()} 
                      onChange={(e) => {
                        if(e.target.value.startsWith('#') && e.target.value.length <= 7) {
                          setBrandColor(e.target.value);
                        } else if(!e.target.value.startsWith('#') && e.target.value.length <= 6) {
                          setBrandColor('#' + e.target.value);
                        }
                      }}
                      className="w-full pl-12 pr-4 py-2.5 rounded-xl border border-slate-100 text-xs font-mono font-bold tracking-wider text-slate-700 bg-slate-50/50 focus:bg-white focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500 outline-hidden transition-all"
                    />
                  </div>
                </div>
              </div>

              {/* READ-ONLY METADATA AUDIT BANNER SUMMARY */}
              <div className="p-3.5 bg-slate-900 text-slate-300 rounded-xl flex items-start gap-3 shadow-xs">
                <span className="material-symbols-outlined text-indigo-400 text-lg mt-0.5">info_i</span>
                <div className="space-y-0.5">
                  <div className="text-[10px] font-black text-white uppercase tracking-widest">Onboarding Registration Index</div>
                  <p className="text-[11px] text-slate-400 leading-relaxed font-medium">
                    {onboardingSummary ? onboardingSummary : "No registry summary index loaded yet."}
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* RIGHT 5-COLUMNS: REAL-TIME CLIENT PREVIEW SIMULATOR CARD */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 flex flex-col items-center">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
              Store Card Render Engine
            </span>

            {/* High Fidelity Card Shell Model Layout Frame */}
            <div className="w-full max-w-[340px] bg-white rounded-[32px] border border-slate-100 shadow-xl overflow-hidden group/card relative">
              
              {/* Virtual Simulated Banner Wallpaper view element */}
              <div className="w-full h-32 relative bg-slate-100 overflow-hidden">
                {bannerPreview || bannerUrl ? (
                  <img 
                    src={bannerPreview || bannerUrl} 
                    alt="Cover preview" 
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-linear-to-tr from-slate-200 to-slate-100 flex flex-col items-center justify-center text-slate-400 gap-1">
                    <span className="material-symbols-outlined text-xl">landscape</span>
                    <span className="text-[9px] font-bold uppercase tracking-wider opacity-60">Banner Canvas Template</span>
                  </div>
                )}
                <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/40 to-transparent" />
              </div>

              {/* Dynamic Absolute Position Logo Node Anchor */}
              <div className="absolute top-20 left-5 w-16 h-16 rounded-2xl p-1 bg-white shadow-md border border-slate-100/50 overflow-hidden z-20">
                {logoPreview || logoUrl ? (
                  <img 
                    src={logoPreview || logoUrl} 
                    alt="Logo preview" 
                    className="w-full h-full object-cover rounded-xl"
                  />
                ) : (
                  <div className="w-full h-full bg-indigo-50 flex items-center justify-center text-indigo-500 rounded-xl font-black text-xs">
                    {vendor?.store_name ? vendor.store_name.substring(0, 2).toUpperCase() : "CC"}
                  </div>
                )}
              </div>

              {/* Card Meta Container Content System */}
              <div className="p-5 pt-7 space-y-4">
                <div>
                  <div className="flex items-center gap-1.5">
                    <h3 className="text-base font-black text-gray-900 tracking-tight truncate max-w-[180px]">
                      {vendor?.store_name ?? "CampusCart Store"}
                    </h3>
                    <span 
                      className="w-2 h-2 rounded-full inline-block shrink-0 shadow-xs" 
                      style={{ backgroundColor: brandColor }}
                    />
                  </div>
                  
                  {/* Public Slug Reference display bar */}
                  <div className="text-[10px] text-blue-600 font-mono font-bold mt-0.5 truncate" title={storefrontUrl}>
                    {storefrontUrl}
                  </div>
                </div>

                {/* Simulated Customer UI Interactive Interface Layout */}
                <div className="pt-3 border-t border-slate-50 space-y-2.5">
                  <div className="flex justify-between items-center text-[11px] text-gray-400 font-medium">
                    <span>Storefront Color Accents</span>
                    <span className="font-mono text-[10px] font-bold bg-slate-50 px-1.5 py-0.5 rounded text-slate-600">
                      {brandColor.toUpperCase()}
                    </span>
                  </div>

                  {/* Component Demonstration Button Instance */}
                  <button
                    type="button"
                    style={{ backgroundColor: brandColor }}
                    className="w-full py-2 rounded-xl text-center text-white text-xs font-bold shadow-xs active:scale-98 transition-transform flex items-center justify-center gap-1.5 cursor-default"
                  >
                    <span className="material-symbols-outlined text-xs">shopping_bag</span>
                    <span>Browse Catalog</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

        </div>
      </main>

    </div>
  );
}
