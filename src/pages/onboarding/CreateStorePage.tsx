import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

import { useCreateVendor } from "@/features/vendors/hooks";
import { toSlug } from "@/lib/campuscart";
import { getDraftTemplateId, getDraftThemeId, persistTemplateId, persistThemeId } from "@/lib/storefrontPreferences";
import { resolveTemplateId } from "@/templates";

export default function CreateStorePage() {
  const navigate = useNavigate();
  const createVendor = useCreateVendor();

  // Integrated Production Form Fields State Matrix
  const [storeName, setStoreName] = useState("");
  const [storeSlug, setStoreSlug] = useState("");
  const [description, setDescription] = useState("");
  const [whatsappNumber, setWhatsappNumber] = useState(
    localStorage.getItem("campuscart_entry_phone") ?? localStorage.getItem("campuscart_last_whatsapp_number") ?? "",
  );
  const [category, setCategory] = useState("");
  const [location, setLocation] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  // Synchronized State Mutator with Custom Slug Fallback Handling
  const handleSlugChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "-");
    setStoreSlug(value);
  };

  // Production Backend Submit Pipeline Execution
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    const structuredSlug = storeSlug || toSlug(storeName);
    const selectedTemplateId = resolveTemplateId(getDraftTemplateId() ?? "asos-marketplace");
    const selectedThemeId = getDraftThemeId() ?? "minimal-grid";
    
    // Save state variables safely to localStorage before running mutation
    localStorage.setItem("campuscart_store_name", storeName);
    localStorage.setItem("campuscart_store_slug", structuredSlug);
    localStorage.setItem("campuscart_store_category", category);
    localStorage.setItem("campuscart_store_location", location);
    persistTemplateId(selectedTemplateId);
    persistThemeId(selectedThemeId);

    createVendor.mutate(
      {
        store_name: storeName,
        description,
        whatsapp_number: whatsappNumber,
        slug: structuredSlug,
        category,
        location,
        template_id: selectedTemplateId,
        theme_id: selectedThemeId,
        onboarding_data: {
          store_name: storeName,
          slug: structuredSlug,
          category,
          location,
          template_id: selectedTemplateId,
          theme_id: selectedThemeId,
        },
      },
      {
        onSuccess: () => {
          setError(null);
          setSuccess("Store created. Vendor role activated. Preparing your template studio...");
          setTimeout(() => navigate("/dashboard/template-selection"), 1400);
        },
        onError: (mutationError) => {
          setSuccess(null);
          setError(mutationError instanceof Error ? mutationError.message : "Unable to create the store");
        },
      }
    );
  };

  return (
    <div className="bg-background min-h-screen text-[#0b1c30] font-['Inter',_sans-serif]">
      {/* Structural Tokens Injection */}
      <style>{`
        body {
          background-color: #f8f9ff;
          color: #0b1c30;
          font-family: 'Inter', sans-serif;
          min-height: max(884px, 100dvh);
        }
        .material-symbols-outlined {
          font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
        }
        input:focus, select:focus, textarea:focus {
          box-shadow: 0 0 0 2px rgba(3, 45, 188, 0.1);
          outline: none;
        }
        .glass-effect {
          background: rgba(255, 255, 255, 0.8);
          backdrop-filter: blur(12px);
        }
      `}</style>

      {/* TopAppBar Execution */}
      

      <main className="max-w-7xl mx-auto px-4 py-8 lg:flex lg:gap-8">
        {/* Sidebar Stepper (Asymmetric Layout Element) */}
        <aside className="hidden lg:flex flex-col w-64 shrink-0">
          <div className="sticky top-24">
            <div className="text-[12px] leading-4 tracking-[0.05em] font-semibold text-on-surface-variant mb-4">SETUP PROGRESS</div>
            <div className="space-y-6">
              <div className="flex items-center gap-4 group">
                <div className="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center text-on-primary-container font-bold">1</div>
                <div className="text-[16px] leading-6 font-bold text-primary">Create Store</div>
              </div>
              <div className="flex items-center gap-4 group opacity-40">
                <div className="w-10 h-10 rounded-full border-2 border-outline-variant flex items-center justify-center text-on-surface-variant font-bold">2</div>
                <div className="text-[16px] leading-6">Select Template</div>
              </div>
              <div className="flex items-center gap-4 group opacity-40">
                <div className="w-10 h-10 rounded-full border-2 border-outline-variant flex items-center justify-center text-on-surface-variant font-bold">3</div>
                <div className="text-[16px] leading-6">Select Theme</div>
              </div>
              <div className="flex items-center gap-4 group opacity-40">
                <div className="w-10 h-10 rounded-full border-2 border-outline-variant flex items-center justify-center text-on-surface-variant font-bold">4</div>
                <div className="text-[16px] leading-6">Save & Brand</div>
              </div>
            </div>
          </div>
        </aside>

        {/* Content Canvas */}
        <section className="flex-1 max-w-2xl">
          {/* Mobile Progress Bar */}
          <div className="lg:hidden mb-6">
            <div className="flex justify-between items-end mb-2">
              <h1 className="text-[24px] leading-8 tracking-[-0.01em] font-bold text-on-surface">Create Store</h1>
              <span className="text-[12px] leading-4 tracking-[0.05em] font-semibold text-primary">STEP 1 OF 4</span>
            </div>
            <div className="h-1.5 w-full bg-surface-container rounded-full overflow-hidden">
              <div className="h-full bg-primary w-1/3 rounded-full transition-all duration-500"></div>
            </div>
          </div>

          <header className="hidden lg:block mb-8">
            <h1 className="text-[32px] leading-[40px] tracking-[-0.02em] font-bold text-on-surface mb-1">Start your business journey</h1>
            <p className="text-[16px] leading-6 text-on-surface-variant">Tell us about your store. This information helps students find your products easily.</p>
          </header>

          {/* Store Setup Form Card */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 md:p-8 shadow-sm">
            <form className="space-y-6" id="store-setup-form" onSubmit={handleSubmit}>
              {/* Store Name */}
              <div className="space-y-2">
                <label className="text-[12px] leading-4 tracking-[0.05em] font-semibold text-on-surface-variant" htmlFor="store-name">STORE NAME</label>
                <input 
                  className="w-full px-4 py-2 border border-outline-variant rounded-lg text-[16px] leading-6 focus:border-primary transition-all bg-surface" 
                  id="store-name" 
                  placeholder="e.g. Trendy Campus Wears" 
                  type="text"
                  value={storeName}
                  onChange={(e) => setStoreName(e.target.value)}
                  required
                />
              </div>

              {/* Store Slug / Username */}
              <div className="space-y-2">
                <label className="text-[12px] leading-4 tracking-[0.05em] font-semibold text-on-surface-variant" htmlFor="store-slug">STORE USERNAME (URL)</label>
                <div className="relative flex items-center">
                  <input 
                    className="w-full px-4 py-2 border border-outline-variant rounded-lg text-[16px] leading-6 focus:border-primary transition-all bg-surface pr-32" 
                    id="store-slug" 
                    placeholder="trendy-wears" 
                    type="text"
                    value={storeSlug}
                    onChange={handleSlugChange}
                    required
                  />
                  <span className="absolute right-3 text-[14px] leading-5 text-outline">.campuscart.com</span>
                </div>
                <p className="text-[11px] font-medium text-on-surface-variant/70 italic px-1">
                  This will be your unique link: <span className="text-primary font-bold" id="slug-preview">{storeSlug ? `${storeSlug}.campuscart.com` : 'yourstore.campuscart.com'}</span>
                </p>
              </div>

              {/* Category & Location Bento Row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[12px] leading-4 tracking-[0.05em] font-semibold text-on-surface-variant" htmlFor="category">CATEGORY</label>
                  <div className="relative">
                    <select 
                      className="w-full appearance-none px-4 py-2 border border-outline-variant rounded-lg text-[16px] leading-6 focus:border-primary bg-surface pr-10" 
                      id="category" 
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      required
                    >
                      <option disabled value="">Select category</option>
                      <option value="Fashion & Apparel">Fashion & Apparel</option>
                      <option value="Electronics">Electronics</option>
                      <option value="Books & Stationary">Books & Stationary</option>
                      <option value="Food & Snacks">Food & Snacks</option>
                      <option value="Home Essentials">Home Essentials</option>
                      <option value="Beauty & Health">Beauty & Health</option>
                    </select>
                    <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-outline pointer-events-none">expand_more</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[12px] leading-4 tracking-[0.05em] font-semibold text-on-surface-variant" htmlFor="location">CAMPUS LOCATION</label>
                  <div className="relative">
                    <input 
                      className="w-full px-4 py-2 pl-10 border border-outline-variant rounded-lg text-[16px] leading-6 focus:border-primary transition-all bg-surface" 
                      id="location" 
                      placeholder="e.g. Main Campus, Block C" 
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      required
                    />
                    <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline">location_on</span>
                  </div>
                </div>
              </div>

              {/* WhatsApp Number */}
              <div className="space-y-2">
                <label className="text-[12px] leading-4 tracking-[0.05em] font-semibold text-on-surface-variant" htmlFor="whatsapp">WHATSAPP NUMBER</label>
                <div className="relative">
                  <input 
                    className="w-full px-4 py-2 pl-10 border border-outline-variant rounded-lg text-[16px] leading-6 focus:border-primary transition-all bg-surface" 
                    id="whatsapp" 
                    placeholder="+234 000 000 0000" 
                    type="tel"
                    value={whatsappNumber}
                    onChange={(e) => setWhatsappNumber(e.target.value)}
                    required
                  />
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-secondary">chat</span>
                </div>
                <p className="text-[14px] leading-5 text-on-surface-variant">Customers will use this to contact you directly for orders.</p>
              </div>

              {/* Store Description */}
              <div className="space-y-2">
                <label className="text-[12px] leading-4 tracking-[0.05em] font-semibold text-on-surface-variant" htmlFor="description">STORE DESCRIPTION</label>
                <textarea 
                  className="w-full px-4 py-2 border border-outline-variant rounded-lg text-[16px] leading-6 focus:border-primary transition-all bg-surface resize-none" 
                  id="description" 
                  placeholder="Describe what you sell and why students should buy from you..." 
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </div>

              {/* Runtime API Exception Alert State */}
              <AnimatePresence mode="wait">
                {success && (
                  <motion.div
                    initial={{ opacity: 0, y: 16, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 12, scale: 0.98 }}
                    className="overflow-hidden rounded-2xl border border-emerald-200 bg-emerald-50 text-emerald-950 shadow-sm"
                  >
                    <div className="flex items-start gap-3 p-4">
                      <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-emerald-600 text-white shadow-xs">
                        <span className="material-symbols-outlined text-lg">check_circle</span>
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="text-[10px] font-black uppercase tracking-[0.24em] text-emerald-700">Setup Complete</div>
                        <h3 className="mt-1 text-sm font-bold text-emerald-950">Your vendor profile is ready</h3>
                        <p className="mt-1 text-xs leading-relaxed text-emerald-900/80">{success}</p>
                        <div className="mt-3 flex items-center gap-2 text-[10px] font-semibold text-emerald-700">
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5">
                            <span className="material-symbols-outlined text-[12px]">storefront</span>
                            Vendor active
                          </span>
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5">
                            <span className="material-symbols-outlined text-[12px]">palette</span>
                            Theme next
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="h-1 w-full bg-emerald-100">
                      <motion.div
                        initial={{ width: "0%" }}
                        animate={{ width: "100%" }}
                        transition={{ duration: 1.3, ease: "easeInOut" }}
                        className="h-full bg-emerald-500"
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
              {error && (
                <div className="text-sm text-error bg-error-container p-3 rounded-lg border border-error/20 font-medium">
                  {error}
                </div>
              )}

              {/* Action Section */}
              <div className="pt-4 flex flex-col md:flex-row gap-4 items-center justify-between border-t border-outline-variant mt-8">
                <button className="order-2 md:order-1 text-[14px] leading-5 font-semibold text-primary hover:bg-surface-container-low px-6 py-2 rounded-lg transition-colors" type="button">
                  Save as Draft
                </button>
                <button 
                  className="order-1 md:order-2 w-full md:w-auto bg-primary text-on-primary text-[14px] leading-5 font-semibold px-6 py-3 rounded-xl shadow-md hover:opacity-90 active:scale-95 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:pointer-events-none" 
                  type="submit"
                  disabled={createVendor.isPending}
                >
                  {createVendor.isPending ? (
                    <>
                      <span className="material-symbols-outlined animate-spin">sync</span> Saving...
                    </>
                  ) : (
                    <>
                      Continue
                      <span className="material-symbols-outlined">arrow_forward</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>

          {/* Trust Element */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 opacity-70">
            <div className="flex items-start gap-2">
              <span className="material-symbols-outlined text-secondary text-[20px]">verified_user</span>
              <p className="text-[12px] leading-tight">Secure & Verified Marketplace</p>
            </div>
            <div className="flex items-start gap-2">
              <span className="material-symbols-outlined text-secondary text-[20px]">speed</span>
              <p className="text-[12px] leading-tight">Instant WhatsApp Connection</p>
            </div>
            <div className="flex items-start gap-2">
              <span className="material-symbols-outlined text-secondary text-[20px]">groups</span>
              <p className="text-[12px] leading-tight">Campus-wide Reach</p>
            </div>
          </div>
        </section>

        {/* Visual Anchor Side */}
        <aside className="hidden xl:block flex-1 bg-surface-container/30 rounded-3xl overflow-hidden relative min-h-[600px] border border-outline-variant/50">
          <img 
            className="w-full h-full object-cover" 
            data-alt="A clean and minimal workspace showing a smartphone displaying a sleek e-commerce store interface..." 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAUUguRrs7gk4pLqIN7ajNcpXXSQQGFidyJCr2GyF1MTVMyF3-mliMR5ciBLBel_ux-eL6hoEOPpqfCkl95EzmJGAPOmHoK9PahS8FxfqRESXt9p16TgXLbUFiS9pFP4pd5luWouo5RgycF3zuxZnTu8U8ripm8nEwvcfUnXOji3FxeaW_nxN9lU5GeyE4GO9auCfgCto-jpJ70VtNYkyTDUetF7oVWzJcLLHzds72xsxzVY1lBPLW9swvMQ9KluQof3GV7sBgKa2c"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent flex flex-col justify-end p-8 text-on-primary">
            <h3 className="text-[20px] leading-7 font-semibold mb-1">Join 500+ Campus Vendors</h3>
            <p className="text-[16px] leading-6 opacity-90">"CampusCart helped me double my sales within the first month. Setup was incredibly easy!"</p>
            <div className="mt-4 flex items-center gap-2">
              <div className="w-8 h-8 rounded-full border-2 border-on-primary overflow-hidden">
                <img 
                  alt="Testimonial Avatar" 
                  className="w-full h-full object-cover" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuATWYaUq2ciwxnfbs8I5O4yVNjSuxvvh1Hl8_kBXuJkdKIiEgHLE9_sXDeO3AJ-V1nbMyFR5C7SjQN554WdoPpZqUwLLls7TahQCk_RXoLxytLaLtVh8k_U8QDoFEhUm8waJoszbn2FODt7l676MUWEnePK_Hkbu1S4eY5Z9EIPLaefdoalWgzUjMeuruWZJ7oMbdxN1bffbxLe3RD0XyaGZTYv0x8ZWCwtvk2LHNFpraNadbuYOYOnujXeOiW42URHS4r5IFrVE6k"
                />
              </div>
              <div className="text-[12px]">
                <span className="font-bold block">Sarah J.</span>
                <span className="opacity-70">Sarah's Thrift Store</span>
              </div>
            </div>
          </div>
        </aside>
      </main>
    </div>
  );
}
