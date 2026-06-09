import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

import { DashboardDesktopBottomNav } from "@/components";
import { useUpdateVendor, useVendor } from "@/features/vendors/hooks";
import { getStorefrontUrl, toSlug } from "@/lib/campuscart";
import { useAuthStore } from "@/store/auth";

export default function BrandingPage() {
  const navigate = useNavigate();
  const { data: vendor } = useVendor();
  const updateVendor = useUpdateVendor();
  const clearAuth = useAuthStore((state) => state.clear);
  const vendorDetails = vendor as any;

  // Active Layout Tab State
  const [activeTab, setActiveTab] = useState<"profile" | "settings">("profile");

  // --- PROFILE & BRANDING VISUAL STATES ---
  const [logoUrl, setLogoUrl] = useState("");
  const [bannerUrl, setBannerUrl] = useState("");
  const [brandColor, setBrandColor] = useState("#0f7f5d");
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [bannerFile, setBannerFile] = useState<File | null>(null);
  const [logoPreview, setLogoPreview] = useState<string | null>(null);
  const [bannerPreview, setBannerPreview] = useState<string | null>(null);

  // Business Metadata Settings States
  const [storeName, setStoreName] = useState("");
  const [description, setDescription] = useState("");
  const [phone, setPhone] = useState("");
  const [supportEmail, setSupportEmail] = useState("");
  const [whatsappNumbers, setWhatsappNumbers] = useState("");
  const storeSlug = vendor?.slug ?? toSlug(storeName || "store");
  const storefrontUrl = getStorefrontUrl(storeSlug);

  // Storefront Operational Policy Settings
  const [isVacationMode, setIsVacationMode] = useState(false);
  const [deliveryTimeline, setDeliveryTimeline] = useState("same-day");
  const [isPubliclyVisible, setIsPubliclyVisible] = useState(true);

  // --- NEW: ACCOUNT SETTINGS & SECURITY STATES ---
  const [accountEmail, setAccountEmail] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [bankName, setBankName] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  const [accountName, setAccountName] = useState("");

  // Layout Feedback Handlers
  const [onboardingSummary, setOnboardingSummary] = useState("");
  const [status, setStatus] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  // Populate data on mount / vendor update
  useEffect(() => {
    if (!vendor) return;
    setLogoUrl(vendor.logo_url ?? "");
    setBannerUrl(vendor.banner_url ?? "");
    setBrandColor(vendor.brand_color ?? "#0f7f5d");
    
    // Core Profile Field Hydration
    setStoreName(vendor.store_name ?? "");
    setDescription(vendor.description ?? "");
    setPhone(vendorDetails.phone ?? "");
    setSupportEmail(vendorDetails.support_email ?? "");
    setWhatsappNumbers(vendorDetails.whatsapp_numbers ?? "");

    // Hydrating Account Info & Payouts safely from existing or nested metadata references
    setAccountEmail(vendorDetails.email ?? vendorDetails.support_email ?? "");
    setBankName(vendorDetails.metadata?.bank_name ?? "");
    setAccountNumber(vendorDetails.metadata?.account_number ?? "");
    setAccountName(vendorDetails.metadata?.account_name ?? "");

    // Hydrating Policy Presets safely from dynamic objects
    const metadata = vendorDetails.metadata ?? {};
    setIsVacationMode(!!metadata.is_vacation_mode);
    setDeliveryTimeline(metadata.delivery_timeline ?? "same-day");
    setIsPubliclyVisible(metadata.is_publicly_visible !== false);
    
    const onboardingData = vendor.onboarding_data ?? {};
    const summary = [
      typeof onboardingData.store_name === "string" ? onboardingData.store_name : vendor.store_name,
      typeof onboardingData.category === "string" ? onboardingData.category : vendor.category,
      typeof onboardingData.location === "string" ? onboardingData.location : vendor.location,
    ]
      .filter(Boolean)
      .join(" · ");
    setOnboardingSummary(summary);
  }, [vendor]);

  // UI Local Blob previews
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

  const saveSettings = async () => {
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

      // Packaged payload updating both branding configuration arrays and explicit dashboard structures
      updateVendor.mutate(
        {
          vendorId: vendor.id,
          payload: {
            store_name: storeName,
            description: description,
            phone: phone,
            support_email: supportEmail,
            whatsapp_numbers: whatsappNumbers,
            logo_url: nextLogo || null,
            banner_url: nextBanner || null,
            brand_color: brandColor,
            metadata: {
              ...(vendorDetails.metadata ?? {}),
              is_vacation_mode: isVacationMode,
              delivery_timeline: deliveryTimeline,
              is_publicly_visible: isPubliclyVisible,
              bank_name: bankName,
              account_number: accountNumber,
              account_name: accountName,
            },
            onboarding_data: {
              ...(vendor.onboarding_data ?? {}),
              store_name: storeName,
              category: vendor.category,
              location: vendor.location,
            },
          } as any,
        },
        {
          onSuccess: () => {
            setIsSuccess(true);
            setStatus("All changes and profile preferences preserved successfully.");
            if (newPassword) {
              setCurrentPassword("");
              setNewPassword("");
            }
          },
          onError: (error: unknown) => {
            setIsSuccess(false);
            setStatus(error instanceof Error ? error.message : "Unable to preserve configurations.");
          },
        },
      );
    } catch (err) {
      setIsSuccess(false);
      setStatus(err instanceof Error ? err.message : "File processing error.");
    }
  };

  const handleLogout = () => {
    setIsLoggingOut(true);
    clearAuth();
    // Simulate slight organic delay for elegant premium feedback transitions
    setTimeout(() => {
      navigate("/login");
    }, 800);
  };

  return (
    <div className="bg-gradient-to-br from-slate-50 via-white to-indigo-50/20 min-h-screen pb-32 overflow-x-hidden">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:opsz,wght@14..32,300;14..32,400;14..32,500;14..32,600;14..32,700;14..32,800&display=swap');
        * { font-family: 'Inter', sans-serif; }
        .material-symbols-outlined { font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24; }
      `}</style>

      {/* Synchronized Header Action Bar */}
      <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-xl border-b border-gray-100 shadow-xs">
        <div className="flex items-center justify-between px-4 sm:px-6 w-full max-w-7xl mx-auto h-14 sm:h-16">
          <div className="flex items-center gap-2 sm:gap-3">
            <button 
              onClick={() => navigate("/dashboard")}
              className="p-1.5 sm:p-2 rounded-xl hover:bg-gray-100 transition-all duration-200 active:scale-95 text-gray-600 flex items-center justify-center"
            >
              <span className="material-symbols-outlined text-xl sm:text-2xl">arrow_back</span>
            </button>
            <div>
              <h1 className="text-sm sm:text-base font-bold text-gray-900">Settings & Profile</h1>
              <p className="text-[10px] sm:text-xs text-gray-400 font-medium">Configure store profiles, operational mechanics, and account security</p>
            </div>
          </div>

          <button
            onClick={saveSettings}
            disabled={!vendor || updateVendor.isPending}
            className="px-4 py-1.5 sm:py-2 text-xs font-bold rounded-xl bg-slate-900 hover:bg-slate-800 disabled:bg-slate-300 text-white shadow-xs transition-all active:scale-98 flex items-center gap-1.5"
          >
            {updateVendor.isPending ? (
              <>
                <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>Saving Configurations...</span>
              </>
            ) : (
              <>
                <span className="material-symbols-outlined text-sm">cloud_upload</span>
                <span>Save Changes</span>
              </>
            )}
          </button>
        </div>
      </header>

      {/* Main Studio Profile Workspace Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        
        {/* INTERACTIVE PROFILE BANNER BLOCK HERO */}
        <div className="w-full bg-white rounded-3xl border border-slate-100 shadow-xs overflow-hidden mb-6 relative">
          <div className="w-full h-48 sm:h-64 relative bg-slate-100 group/banner overflow-hidden">
            {bannerPreview || bannerUrl ? (
              <img src={bannerPreview || bannerUrl} alt="Store Profile Banner" className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full bg-gradient-to-tr from-slate-200 to-slate-100 flex flex-col items-center justify-center text-slate-400 gap-1.5">
                <span className="material-symbols-outlined text-3xl">landscape</span>
                <span className="text-[10px] font-bold uppercase tracking-widest opacity-75">No Cover Banner Configured</span>
              </div>
            )}
            
            <label className="absolute inset-0 bg-black/30 opacity-0 group-hover/banner:opacity-100 transition-all duration-200 flex flex-col items-center justify-center text-white cursor-pointer backdrop-blur-xs">
              <div className="p-3 rounded-full bg-white/20 backdrop-blur-md mb-2 shadow-xs transition-transform group-hover/banner:scale-110">
                <span className="material-symbols-outlined text-2xl">photo_camera</span>
              </div>
              <span className="text-xs font-bold tracking-wide">Update Cover Scenery Wallpaper</span>
              <input type="file" accept="image/*" className="hidden" onChange={(e) => setBannerFile(e.target.files?.[0] ?? null)} />
            </label>
            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/50 to-transparent" />
          </div>

          <div className="px-6 pb-6 pt-16 sm:pt-4 flex flex-col sm:flex-row sm:items-end justify-between gap-4 relative">
            <div className="absolute -top-16 left-6 w-28 h-28 rounded-2xl p-1.5 bg-white shadow-md border border-slate-100 group/logo overflow-hidden z-20">
              <div className="w-full h-full relative rounded-xl overflow-hidden bg-slate-50">
                {logoPreview || logoUrl ? (
                  <img src={logoPreview || logoUrl} alt="Store Profile Logo" className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full bg-indigo-50 flex items-center justify-center text-indigo-500 font-black text-xl">
                    {storeName ? storeName.substring(0, 2).toUpperCase() : "CC"}
                  </div>
                )}
              </div>
              <label className="absolute inset-0 bg-black/40 opacity-0 group-hover/logo:opacity-100 transition-opacity duration-200 flex items-center justify-center text-white cursor-pointer z-30">
                <span className="material-symbols-outlined text-xl">add_a_photo</span>
                <input type="file" accept="image/*" className="hidden" onChange={(e) => setLogoFile(e.target.files?.[0] ?? null)} />
              </label>
            </div>

            <div className="sm:pl-32 space-y-1">
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="text-xl sm:text-2xl font-black text-gray-900 tracking-tight">
                  {storeName || "CampusCart Store"}
                </h2>
                <span 
                  className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold text-white shadow-xs transition-colors" 
                  style={{ backgroundColor: brandColor }}
                >
                  {isVacationMode ? "Resting" : "Live Storefront"}
                </span>
              </div>
              <p className="text-xs text-blue-600 font-mono font-bold truncate" title={storefrontUrl}>
                {storefrontUrl}
              </p>
            </div>

            <div className="flex items-center gap-2 self-start sm:self-end text-gray-400">
              <span className="material-symbols-outlined text-lg">settings_applications</span>
              <span className="text-[11px] font-semibold uppercase tracking-wider">Unified Settings Space</span>
            </div>
          </div>
        </div>

        {/* MODERN SETTINGS NAVIGATION TABS */}
        <div className="flex items-center border-b border-slate-200 gap-28 mb-8">
          <button
            onClick={() => setActiveTab("profile")}
            className={`pb-3 text-xs font-bold transition-all flex items-center gap-2 border-b-2 ${
              activeTab === "profile" 
                ? "border-slate-950 text-slate-950" 
                : "border-transparent text-slate-400 hover:text-slate-600"
            }`}
          >
            <span className="material-symbols-outlined text-lg">storefront</span>
            Profile
          </button>
          <button
            onClick={() => setActiveTab("settings")}
            className={`pb-3 text-xs font-bold transition-all flex items-center gap-2 border-b-2 ${
              activeTab === "settings" 
                ? "border-slate-950 text-slate-950" 
                : "border-transparent text-slate-400 hover:text-slate-600"
            }`}
          >
            <span className="material-symbols-outlined text-lg">manage_accounts</span>
            Settings
          </button>
        </div>

        {/* WORKSPACE CONTENT LAYOUT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT COLUMN: ACTIVE VIEW CONTENT */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Interactive Transaction Responses */}
            <AnimatePresence mode="wait">
              {status && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className={`p-3.5 border rounded-xl text-xs font-semibold flex items-center gap-2.5 shadow-xs ${
                    isSuccess ? "bg-emerald-50 border-emerald-100 text-emerald-800" : "bg-rose-50 border-rose-100 text-rose-800"
                  }`}
                >
                  <span className={`material-symbols-outlined text-lg ${isSuccess ? "text-emerald-600" : "text-rose-600"}`}>
                    {isSuccess ? "verified_user" : "error"}
                  </span>
                  <span>{status}</span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* TAB VIEW 1: PROFILE MANAGEMENT */}
            {activeTab === "profile" && (
              <div className="space-y-4">
                {/* SECTION 1: REGULAR PROFILE STRINGS */}
                <div className="p-5 bg-white rounded-2xl border border-slate-100 shadow-xs space-y-4">
                  <h4 className="text-xs font-extrabold text-gray-900 uppercase tracking-wider flex items-center gap-2 border-b border-slate-50 pb-2">
                    <span className="material-symbols-outlined text-base text-slate-400">store</span>
                    Foundational Store Information
                  </h4>

                  <div className="space-y-3.5">
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-gray-700">Public Display Store Name</label>
                      <input 
                        type="text"
                        value={storeName}
                        onChange={(e) => setStoreName(e.target.value)}
                        placeholder="e.g. Divine Grills & Shakes"
                        className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs text-slate-800 bg-slate-50/30 focus:bg-white focus:ring-4 focus:ring-slate-900/5 focus:border-slate-900 outline-none transition-all"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-bold text-gray-700">Store Short Biography / Description</label>
                      <textarea 
                        rows={3}
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="Tell students what you sell, your delivery spots on campus, or special kitchen schedules..."
                        className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs text-slate-800 bg-slate-50/30 focus:bg-white focus:ring-4 focus:ring-slate-900/5 focus:border-slate-900 outline-none transition-all resize-none"
                      />
                    </div>
                  </div>
                </div>

                {/* SECTION 2: COMMUNICATION GATEWAYS */}
                <div className="p-5 bg-white rounded-2xl border border-slate-100 shadow-xs space-y-4">
                  <h4 className="text-xs font-extrabold text-gray-900 uppercase tracking-wider flex items-center gap-2 border-b border-slate-50 pb-2">
                    <span className="material-symbols-outlined text-base text-slate-400">contact_phone</span>
                    Customer Support Hotlines & Gateways
                  </h4>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-gray-700">Voice Line Contact</label>
                      <input 
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="e.g. +234 812 345 6789"
                        className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs text-slate-800 bg-slate-50/30 focus:bg-white focus:ring-4 focus:ring-slate-900/5 focus:border-slate-900 outline-none transition-all"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-bold text-gray-700">Official Support Email Address</label>
                      <input 
                        type="email"
                        value={supportEmail}
                        onChange={(e) => setSupportEmail(e.target.value)}
                        placeholder="orders@yourbrand.com"
                        className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs text-slate-800 bg-slate-50/30 focus:bg-white focus:ring-4 focus:ring-slate-900/5 focus:border-slate-900 outline-none transition-all"
                      />
                    </div>

                    <div className="space-y-1 md:col-span-2">
                      <label className="text-xs font-bold text-gray-700 flex items-center justify-between">
                        <span>WhatsApp Direct Instant Order Terminal</span>
                        <span className="text-[10px] text-emerald-600 bg-emerald-50 px-1.5 py-0.2 rounded font-mono">Autolink enabled</span>
                      </label>
                      <input 
                        type="text"
                        value={whatsappNumbers}
                        onChange={(e) => setWhatsappNumbers(e.target.value)}
                        placeholder="e.g. 2348011223344"
                        className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs text-slate-800 bg-slate-50/30 focus:bg-white focus:ring-4 focus:ring-slate-900/5 focus:border-slate-900 outline-none transition-all"
                      />
                      <p className="text-[10px] text-gray-400">Provide international digits without spaces or leading + signs for streamlined API redirection operations.</p>
                    </div>
                  </div>
                </div>

                {/* SECTION 3: ACCENT STYLING */}
                <div className="p-5 bg-white rounded-2xl border border-slate-100 shadow-xs space-y-4">
                  <div>
                    <h4 className="text-xs font-extrabold text-gray-900 uppercase tracking-wider flex items-center gap-2 border-b border-slate-50 pb-2">
                      <span className="material-symbols-outlined text-base text-slate-400">palette</span>
                      Primary Layout Accents
                    </h4>
                    <p className="text-[11px] text-gray-400 mt-1">This shade governs high-level user navigation items, custom tags, action matrices, and checkout buttons.</p>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="relative w-12 h-12 rounded-xl overflow-hidden shadow-xs border border-slate-200 shrink-0">
                      <input type="color" value={brandColor} onChange={(e) => setBrandColor(e.target.value)} className="absolute -inset-2 w-[200%] h-[200%] cursor-pointer p-0 border-0" />
                    </div>
                    <div className="flex-1 relative">
                      <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[11px] font-mono font-extrabold text-slate-400 uppercase">HEX</span>
                      <input 
                        type="text" 
                        value={brandColor.toUpperCase()} 
                        onChange={(e) => {
                          if(e.target.value.startsWith('#') && e.target.value.length <= 7) setBrandColor(e.target.value);
                          else if(!e.target.value.startsWith('#') && e.target.value.length <= 6) setBrandColor('#' + e.target.value);
                        }}
                        className="w-full pl-12 pr-4 py-2.5 rounded-xl border border-slate-100 text-xs font-mono font-bold tracking-wider text-slate-700 bg-slate-50/50 focus:bg-white focus:ring-4 focus:ring-slate-900/5 focus:border-indigo-500 outline-none transition-all"
                      />
                    </div>
                  </div>
                </div>

                {/* SECTION 4: OPERATIONAL LOGISTICS */}
                <div className="p-5 bg-white rounded-2xl border border-slate-100 shadow-xs space-y-4">
                  <h4 className="text-xs font-extrabold text-gray-900 uppercase tracking-wider flex items-center gap-2 border-b border-slate-50 pb-2">
                    <span className="material-symbols-outlined text-base text-slate-400">gavel</span>
                    Storefront Operation Rules
                  </h4>

                  <div className="divide-y divide-slate-50 space-y-3.5">
                    <div className="flex items-center justify-between pt-1">
                      <div className="max-w-[80%]">
                        <label className="text-xs font-bold text-gray-800 block">Vacation Dormancy Switch</label>
                        <span className="text-[11px] text-gray-400 block leading-normal">Temporarily prevent checkout operations on campus platforms when stock counts or logistics are offline.</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setIsVacationMode(!isVacationMode)}
                        className={`w-10 h-6 rounded-full p-0.5 transition-colors duration-200 outline-none ${isVacationMode ? "bg-red-500" : "bg-slate-200"}`}
                      >
                        <div className={`w-5 h-5 bg-white rounded-full shadow-xs transform transition-transform duration-200 ${isVacationMode ? "translate-x-4" : "translate-x-0"}`} />
                      </button>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-3">
                      <div>
                        <label className="text-xs font-bold text-gray-800 block">Fulfillment Schedule Framework</label>
                        <span className="text-[11px] text-gray-400 block">Set client expectations for general item collection metrics.</span>
                      </div>
                      <select
                        value={deliveryTimeline}
                        onChange={(e) => setDeliveryTimeline(e.target.value)}
                        className="px-3 py-1.5 text-xs font-semibold text-slate-700 rounded-xl border border-slate-200 bg-slate-50 outline-none focus:border-slate-900 focus:bg-white"
                      >
                        <option value="same-day">Instantaneous Delivery (Same Day)</option>
                        <option value="next-day">Next Day Distribution Matrix</option>
                        <option value="2-3-days">Standard Processing Window (2-3 Business Days)</option>
                      </select>
                    </div>

                    <div className="flex items-center justify-between pt-3">
                      <div className="max-w-[80%]">
                        <label className="text-xs font-bold text-gray-800 block">Public Directory Indexing Visibility</label>
                        <span className="text-[11px] text-gray-400 block leading-normal">Make this marketplace discoverable inside central university search query feeds.</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setIsPubliclyVisible(!isPubliclyVisible)}
                        className={`w-10 h-6 rounded-full p-0.5 transition-colors duration-200 outline-none ${isPubliclyVisible ? "bg-emerald-600" : "bg-slate-200"}`}
                      >
                        <div className={`w-5 h-5 bg-white rounded-full shadow-xs transform transition-transform duration-200 ${isPubliclyVisible ? "translate-x-4" : "translate-x-0"}`} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB VIEW 2: ACCOUNT & SECURITY SETTINGS */}
            {activeTab === "settings" && (
              <div className="space-y-4">
                {/* ACCOUNT PROFILE SETTINGS */}
                <div className="p-5 bg-white rounded-2xl border border-slate-100 shadow-xs space-y-4">
                  <h4 className="text-xs font-extrabold text-gray-900 uppercase tracking-wider flex items-center gap-2 border-b border-slate-50 pb-2">
                    <span className="material-symbols-outlined text-base text-slate-400">admin_panel_settings</span>
                    Administrative Credentials
                  </h4>

                  <div className="space-y-3.5">
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-gray-700">Primary Account Holder Email</label>
                      <input 
                        type="email"
                        value={accountEmail}
                        onChange={(e) => setAccountEmail(e.target.value)}
                        placeholder="vendor@campuscart.ng"
                        className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs text-slate-800 bg-slate-50/30 focus:bg-white focus:ring-4 focus:ring-slate-900/5 focus:border-slate-900 outline-none transition-all"
                      />
                      <p className="text-[10px] text-gray-400">This email governs core system access, invoice distributions, and dashboard sign-in actions.</p>
                    </div>
                  </div>
                </div>

                {/* REVENUE ESCROW BANK METADATA */}
                <div className="p-5 bg-white rounded-2xl border border-slate-100 shadow-xs space-y-4">
                  <div>
                    <h4 className="text-xs font-extrabold text-gray-900 uppercase tracking-wider flex items-center gap-2 border-b border-slate-50 pb-2">
                      <span className="material-symbols-outlined text-base text-slate-400">account_balance</span>
                      Payout Ledger Configurations
                    </h4>
                    <p className="text-[11px] text-gray-400 mt-1">Specify destination accounts where unified student order transactions will drop during automated cycles.</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1 md:col-span-2">
                      <label className="text-xs font-bold text-gray-700">Bank Settlement Provider</label>
                      <select
                        value={bankName}
                        onChange={(e) => setBankName(e.target.value)}
                        className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs text-slate-800 bg-slate-50/30 focus:bg-white focus:ring-4 focus:ring-slate-900/5 focus:border-slate-900 outline-none transition-all"
                      >
                        <option value="">Select Financial Institution...</option>
                        <option value="Access Bank">Access Bank Plc</option>
                        <option value="GTBank">Guaranty Trust Bank (GTB)</option>
                        <option value="Moniepoint">Moniepoint MFB</option>
                        <option value="Opay">OPay Digital Services</option>
                        <option value="UBA">United Bank for Africa (UBA)</option>
                        <option value="Zenith Bank">Zenith Bank Plc</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-bold text-gray-700">Account Number (10 Digits)</label>
                      <input 
                        type="text"
                        maxLength={10}
                        value={accountNumber}
                        onChange={(e) => setAccountNumber(e.target.value.replace(/\D/g, ""))}
                        placeholder="e.g. 0123456789"
                        className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs text-slate-800 bg-slate-50/30 focus:bg-white focus:ring-4 focus:ring-slate-900/5 focus:border-slate-900 outline-none transition-all font-mono"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-bold text-gray-700">Account Verified Name</label>
                      <input 
                        type="text"
                        value={accountName}
                        onChange={(e) => setAccountName(e.target.value)}
                        placeholder="e.g. JOHN DOE ENTERPRISES"
                        className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs text-slate-800 bg-slate-50/30 focus:bg-white focus:ring-4 focus:ring-slate-900/5 focus:border-slate-900 outline-none transition-all"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* RIGHT COLUMN: PERMANENT ONBOARDING CONTEXT & ACCOUNT ACTION MATRICES */}
          <aside className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
            <div className="p-5 bg-white border border-slate-100 rounded-2xl shadow-xs space-y-3.5">
              <h3 className="text-xs font-extrabold text-gray-900 uppercase tracking-wider flex items-center gap-2">
                <span className="material-symbols-outlined text-base text-slate-400">assignment_turned_in</span>
                Onboarding Meta Context
              </h3>
              
              <div className="p-3.5 bg-slate-50/70 border border-slate-100 rounded-xl space-y-1">
                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Verified Node Index</span>
                <p className="text-xs font-semibold text-slate-700 leading-relaxed">
                  {onboardingSummary || "No explicit localized tags configured for this vendor profile."}
                </p>
              </div>
            </div>

            {/* CLASSIC PREMIUM LOGOUT CONTROL MODULE */}
            <div className="p-5 bg-white border border-rose-100/60 rounded-2xl shadow-xs space-y-4">
              <div>
                <h3 className="text-xs font-extrabold text-rose-900 uppercase tracking-wider flex items-center gap-2">
                  <span className="material-symbols-outlined text-base text-rose-500">logout</span>
                  Session Management
                </h3>
                <p className="text-[11px] text-gray-400 mt-1">Disconnect this machine environment from active operational dashboard states securely.</p>
              </div>

              <button
                type="button"
                onClick={handleLogout}
                disabled={isLoggingOut}
                className="w-full py-2.5 rounded-xl border border-rose-200 hover:bg-rose-50/60 active:bg-rose-50 text-rose-600 text-xs font-bold transition-all flex items-center justify-center gap-2 shadow-2xs active:scale-99 disabled:opacity-50 outline-none"
              >
                {isLoggingOut ? (
                  <>
                    <span className="w-3.5 h-3.5 border-2 border-rose-500/30 border-t-rose-600 rounded-full animate-spin" />
                    <span>Clearing Terminal Space...</span>
                  </>
                ) : (
                  <>
                    <span className="material-symbols-outlined text-sm font-bold">power_settings_new</span>
                    <span>Sign Out of Account</span>
                  </>
                )}
              </button>
            </div>
          </aside>

        </div>
      </main>

      <DashboardDesktopBottomNav />
    </div>
  );
}
