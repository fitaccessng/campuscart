import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

import { DashboardDesktopBottomNav } from "@/components";
import { useUpdateVendor, useVendor } from "@/features/vendors/hooks";
import { getThemeById, storeThemes } from "@/data/mvp";
import { getStoredTemplateId, getStoredThemeId, persistThemeId } from "@/lib/storefrontPreferences";
import { resolveTemplateId } from "@/templates";

function getThemeTierLabel(tier: string) {
  return tier === "premium" ? "Premium" : "Standard";
}

function getThemeFamilyLabel(variant: string, bestFor: string) {
  const scope = `${variant} ${bestFor}`.toLowerCase();
  if (/food|meal|snack|drink|restaurant|cafe|grocery|quick sell|compact|share/.test(scope)) return "Food & Drinks";
  if (/fashion|beauty|wear|style|boutique|luxury|editorial/.test(scope)) return "Boutique & Aesthetics";
  if (/tech|gadget|electronic|device|computer|audio|sidebar|search/.test(scope)) return "Tech & Hardware";
  if (/focus|single product/.test(scope)) return "Hero Core / Launch";
  return "General Retail";
}

const previewCategories = ["All Products", "Campus Favorites", "Gadgets", "Study", "Audio"] as const;

type PreviewProduct = {
  name: string;
  price: number;
  badge: string;
  image: string;
  category: string;
};

const previewProducts: PreviewProduct[] = [
  {
    name: 'Pro Tablet 11"',
    price: 599000,
    badge: "NEW",
    image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?q=80&w=200&auto=format&fit=crop",
    category: "Gadgets",
  },
  {
    name: "Sonic Buds Max",
    price: 149000,
    badge: "BESTSELLER",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=200&auto=format&fit=crop",
    category: "Audio",
  },
  {
    name: "Laptop Stand",
    price: 35000,
    badge: "NEW",
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?q=80&w=200&auto=format&fit=crop",
    category: "Study",
  },
  {
    name: "RGB Keyboard",
    price: 89000,
    badge: "BESTSELLER",
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?q=80&w=200&auto=format&fit=crop",
    category: "Gadgets",
  },
] as const;

export default function ThemeManagementPage() {
  const navigate = useNavigate();
  const { data: vendor } = useVendor();
  const updateVendor = useUpdateVendor();

  const [selectedThemeId, setSelectedThemeId] = useState(storeThemes[0].id);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(true);
  const [activeCategory, setActiveCategory] = useState<(typeof previewCategories)[number]>(previewCategories[0]);

  useEffect(() => {
    if (!vendor) {
      const cachedTheme = getStoredThemeId();
      setSelectedThemeId(cachedTheme ?? storeThemes[0].id);
      return;
    }
    setSelectedThemeId(vendor.theme_id ?? storeThemes[0].id);
  }, [vendor]);

  const activeTheme = useMemo(() => getThemeById(selectedThemeId), [selectedThemeId]);
  const selectedTemplateId = resolveTemplateId(vendor?.template_id ?? getStoredTemplateId(vendor?.id));
  const visibleProducts = useMemo(() => {
    if (activeCategory === "All Products" || activeCategory === "Campus Favorites") {
      return previewProducts;
    }
    return previewProducts.filter((product) => product.category === activeCategory);
  }, [activeCategory]);
  const previewCartTotal = visibleProducts.reduce((sum, product) => sum + product.price, 0);
  const previewCartCount = visibleProducts.length;

  const commitThemeAlteration = () => {
    if (!vendor) return;

    updateVendor.mutate(
      {
        vendorId: vendor.id,
        payload: {
          theme_id: selectedThemeId,
          onboarding_data: {
            ...(vendor.onboarding_data ?? {}),
            template_id: selectedTemplateId,
            theme_id: selectedThemeId,
          },
        },
      },
      {
        onSuccess: () => {
          if (vendor?.id) {
            persistThemeId(selectedThemeId, vendor.id);
          } else {
            persistThemeId(selectedThemeId);
          }
          setIsSuccess(true);
          setStatusMessage(`Successfully activated "${activeTheme.name}" skin.`);
          setTimeout(() => {
            setStatusMessage(null);
            navigate("/dashboard/branding");
          }, 900);
        },
        onError: (error: unknown) => {
          setIsSuccess(false);
          setStatusMessage(error instanceof Error ? error.message : "Unable to update storefront theme.");
        },
      },
    );
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-gradient-to-br from-slate-50 via-white to-slate-100 pb-32">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,400;0,9..144,700;1,9..144,400&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;700&display=swap');
        
        * { font-family: 'Plus Jakarta Sans', sans-serif; }
        .font-serif { font-family: 'Fraunces', serif !important; }
        .font-mono { font-family: 'JetBrains Mono', monospace !important; }
        .material-symbols-outlined { font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24; }
        .hide-scrollbar::-webkit-scrollbar { display: none; }
      `}</style>

      {/* Admin Control Bar */}
      <header className="sticky top-0 z-40 w-full border-b border-slate-200/80 bg-white/95 shadow-2xs backdrop-blur-xl">
        <div className="mx-auto flex h-14 w-full max-w-7xl items-center justify-between px-4 sm:h-16 sm:px-6">
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={() => navigate("/dashboard")}
              className="flex items-center justify-center rounded-xl border border-slate-200/60 p-1.5 text-slate-600 transition-all duration-200 hover:bg-slate-50 active:scale-95"
            >
              <span className="material-symbols-outlined text-xl">arrow_back</span>
            </button>
            <div>
              <h1 className="text-sm font-extrabold text-slate-900 sm:text-base tracking-tight">Store Branding</h1>
              <p className="text-[10px] font-medium text-slate-400 sm:text-xs">Select custom template layout token configurations</p>
            </div>
          </div>

          <button
            onClick={commitThemeAlteration}
            disabled={!vendor || updateVendor.isPending}
            className="flex items-center gap-1.5 rounded-xl bg-slate-950 px-4 py-2 text-xs font-bold text-white transition-all active:scale-98 hover:bg-slate-800 disabled:bg-slate-200 disabled:text-slate-400"
          >
            <span className="material-symbols-outlined text-sm">palette</span>
            <span>{updateVendor.isPending ? "Publishing..." : "Publish Skin"}</span>
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <section className="space-y-5 lg:col-span-7">
            <div className="relative overflow-hidden rounded-3xl bg-slate-950 p-6 text-white shadow-2xs">
              <span className="rounded-md border border-white/10 bg-white/10 px-2 py-0.5 text-[9px] font-bold uppercase tracking-widest text-slate-200">
                Aesthetic Matrix
              </span>
              <h2 className="mt-3 text-xl font-bold tracking-tight">Choose Design Template</h2>
              <p className="mt-1 max-w-xl text-xs leading-relaxed text-slate-400">
                Altering theme setups dynamically re-maps padding styles, card curves, button boundaries, and semantic text colors across customer storefront layers.
              </p>
            </div>

            <AnimatePresence>
              {statusMessage && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className={`flex items-start gap-2 rounded-xl border p-3.5 text-xs font-bold shadow-3xs ${
                    isSuccess ? "border-emerald-100 bg-emerald-50 text-emerald-800" : "border-rose-100 bg-rose-50 text-rose-800"
                  }`}
                >
                  <span className={`material-symbols-outlined text-lg ${isSuccess ? "text-emerald-600" : "text-rose-600"}`}>
                    {isSuccess ? "check_circle" : "error"}
                  </span>
                  <span>{statusMessage}</span>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {storeThemes.map((candidate) => {
                const isSelected = candidate.id === selectedThemeId;
                const familyLabel = getThemeFamilyLabel(candidate.variant, candidate.bestFor);
                const tierLabel = getThemeTierLabel(candidate.tier);

                return (
                  <button
                    key={candidate.id}
                    type="button"
                    onClick={() => {
                      setSelectedThemeId(candidate.id);
                      setStatusMessage(`Previewing layout parameters for "${candidate.name}".`);
                      setIsSuccess(true);
                    }}
                    className={`group relative flex h-48 flex-col justify-between rounded-2xl border p-4 text-left outline-none transition-all duration-300 ${
                      isSelected
                        ? "scale-[1.01] border-slate-950 bg-white ring-4 ring-slate-950/5 shadow-xs"
                        : "border-slate-200/60 bg-white hover:border-slate-300 hover:shadow-3xs"
                    }`}
                  >
                    <div className="w-full space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <div className="min-w-0 flex items-center gap-1.5">
                          <span
                            className="truncate rounded px-1.5 py-0.5 text-[8px] font-black uppercase tracking-wider"
                            style={{ backgroundColor: `${candidate.accent}12`, color: candidate.accent }}
                          >
                            {candidate.label}
                          </span>
                          <span
                            className={`shrink-0 rounded px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wider ${
                              candidate.tier === "premium" ? "bg-amber-50 text-amber-800" : "bg-slate-50 text-slate-500"
                            }`}
                          >
                            {tierLabel}
                          </span>
                        </div>
                        <div
                          className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition-all ${
                            isSelected ? "border-slate-950 bg-slate-950 text-white" : "border-slate-200 bg-white"
                          }`}
                        >
                          {isSelected && <span className="material-symbols-outlined text-[10px] font-black">done</span>}
                        </div>
                      </div>

                      <h3
                        className={`text-sm font-bold tracking-tight text-slate-900 transition-colors group-hover:text-slate-700 ${candidate.headlineFont}`}
                        style={{ fontFamily: candidate.headlineFontFamily }}
                      >
                        {candidate.name}
                      </h3>
                      <p className="text-[9px] font-bold uppercase tracking-wider text-slate-400">
                        {familyLabel}
                      </p>
                      <p className="line-clamp-2 text-[11px] leading-relaxed text-slate-400 font-medium">{candidate.description}</p>
                    </div>

                    <div className="flex items-center justify-between border-t border-slate-50 pt-2.5 text-[9px] font-bold text-slate-400">
                      <div className="flex items-center gap-1">
                        <span className="h-2 w-2 rounded-full border border-black/5" style={{ backgroundColor: candidate.background }} />
                        <span className="h-2 w-2 rounded-full border border-black/5" style={{ backgroundColor: candidate.accent }} />
                        <span className="h-2 w-2 rounded-full border border-black/5" style={{ backgroundColor: candidate.surface }} />
                      </div>
                      <span className="uppercase tracking-wider group-hover:text-slate-600">Apply Config →</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          <aside className="flex w-full flex-col items-center space-y-4 lg:col-span-5 lg:sticky lg:top-20">
            <span className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest text-slate-400 font-mono">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
              Native Emulator Mirror
            </span>

            <div
              className={`relative mx-auto flex aspect-[9/19.5] w-full max-w-[330px] overflow-hidden ${activeTheme.shellClass}`}
              style={{
                backgroundColor: activeTheme.background,
                color: activeTheme.text,
                borderColor: activeTheme.border,
                fontFamily: activeTheme.bodyFontFamily,
              }}
            >
              <div className="flex h-full w-full flex-col overflow-hidden">
                <header
                  className="flex items-center justify-between border-b px-4 pb-4 pt-5"
                  style={{ borderColor: activeTheme.border, background: `linear-gradient(180deg, ${activeTheme.surface}, transparent)` }}
                >
                  <div className="flex min-w-0 items-center gap-2">
                    <div
                      className="grid h-9 w-9 shrink-0 place-items-center"
                      style={{
                        backgroundColor: activeTheme.accent,
                        color: activeTheme.accent === "#fafafa" ? "#09090b" : "#ffffff",
                        borderRadius: activeTheme.shellClass.includes("rounded-none") ? "0px" : "14px",
                      }}
                    >
                      <span className="material-symbols-outlined text-[18px]">storefront</span>
                    </div>
                    <div className="min-w-0">
                      <div className="text-[8px] font-black uppercase tracking-[0.28em] text-slate-400 font-mono">CampusCart</div>
                      <div
                        className={`truncate text-[15px] font-black tracking-tight ${activeTheme.headlineFont}`}
                        style={{ fontFamily: activeTheme.headlineFontFamily }}
                      >
                        CampusCart
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="text-right">
                      <div className="text-[8px] font-black uppercase tracking-[0.2em] text-slate-400 font-mono">{previewCartCount} items</div>
                      <div className="text-[11px] font-extrabold font-mono" style={{ color: activeTheme.accent }}>
                        {new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 0 }).format(previewCartTotal)}
                      </div>
                    </div>
                    <div className="grid h-9 w-9 place-items-center rounded-2xl border bg-white/70" style={{ borderColor: activeTheme.border }}>
                      <span className="material-symbols-outlined text-[19px]">shopping_cart</span>
                    </div>
                  </div>
                </header>

                <div className="relative flex-1 space-y-3 overflow-y-auto px-3 pb-24 pt-3 hide-scrollbar">
                  {!activeTheme.hideBanner && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                      className={`relative overflow-hidden p-4 text-white ${activeTheme.heroClass}`}
                      style={{
                        background: activeTheme.bannerGradient,
                        borderColor: activeTheme.border,
                        boxShadow: "0 16px 36px -18px rgba(15, 23, 42, 0.45)",
                      }}
                    >
                      <div className="absolute -right-3 -top-3 opacity-20">
                        <span className="material-symbols-outlined text-6xl">local_fire_department</span>
                      </div>
                      <span className="inline-flex rounded-full border border-white/15 bg-white/18 px-2.5 py-1 text-[8px] font-black uppercase tracking-[0.24em]">
                        Campus Favorites
                      </span>
                      <h4
                        className={`mt-2 text-sm font-black leading-tight tracking-tight ${activeTheme.headlineFont}`}
                        style={{ fontFamily: activeTheme.headlineFontFamily }}
                      >
                        Flash Sale: Campus Week Deals
                      </h4>
                      <p className="mt-1 max-w-[220px] text-[10px] leading-relaxed text-white/78">
                        Fresh drops, bundle pricing, and fast-moving essentials tuned to this theme system.
                      </p>
                    </motion.div>
                  )}

                  <div
                    className={`p-3 ${activeTheme.merchantCardClass}`}
                    style={{
                      borderColor: activeTheme.border,
                      background:
                        activeTheme.variant === "social"
                          ? "rgba(255,255,255,0.15)"
                          : activeTheme.surface,
                      boxShadow: activeTheme.variant === "social" ? "0 18px 32px -24px rgba(225,48,108,0.45)" : "none",
                    }}
                  >
                    <div className="flex items-center gap-3">
                      <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border border-black/5">
                        <img
                          src={vendor?.avatar_url ?? vendor?.logo_url ?? "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=120&auto=format&fit=crop"}
                          alt={vendor?.store_name ?? "Merchant avatar"}
                          className="h-full w-full object-cover"
                        />
                        <div className="absolute bottom-0 right-0 grid h-4 w-4 place-items-center rounded-full bg-emerald-500 text-white ring-2 ring-white">
                          <span className="material-symbols-outlined text-[8px] font-black">done</span>
                        </div>
                      </div>
                      <div className="min-w-0 flex-1">
                        <h5
                          className={`truncate text-[11px] font-bold tracking-tight ${activeTheme.headlineFont}`}
                          style={{ fontFamily: activeTheme.headlineFontFamily }}
                        >
                          {vendor?.store_name ?? "TechHub Student Store"}
                        </h5>
                        <p className="line-clamp-1 text-[10px] leading-normal" style={{ color: activeTheme.muted }}>
                          Premium gadgets and campus essentials for the modern scholar.
                        </p>
                      </div>
                    </div>

                    <a
                      href="#whatsapp-action"
                      onClick={(event) => event.preventDefault()}
                      className={`mt-2 flex w-full items-center justify-center gap-1.5 px-4 py-2.5 text-[10px] font-extrabold text-white transition-transform active:scale-[0.99] ${activeTheme.buttonClass}`}
                      style={{ backgroundColor: "#25D366" }}
                    >
                      <span className="material-symbols-outlined text-xs fill-1">chat</span>
                      <span>Message Vendor on WhatsApp</span>
                    </a>
                  </div>

                  <div
                    className={`flex items-center gap-2 px-3 py-2 ${activeTheme.searchClass}`}
                    style={{ borderColor: activeTheme.border, backgroundColor: activeTheme.surface }}
                  >
                    <span className="material-symbols-outlined text-sm" style={{ color: activeTheme.muted }}>
                      search
                    </span>
                    <span className="text-[10px] font-medium" style={{ color: activeTheme.muted }}>
                      Search gadgets, books, and student finds
                    </span>
                  </div>

                  <div className={`flex items-center gap-2 overflow-x-auto px-1 py-0.5 hide-scrollbar ${activeTheme.filterRailClass}`}>
                    {previewCategories.map((category) => {
                      const isActive = activeCategory === category;
                      return (
                        <button
                          key={category}
                          type="button"
                          onClick={() => setActiveCategory(category)}
                          className={`whitespace-nowrap px-4 py-2 text-[10px] font-bold transition-all ${
                            isActive ? activeTheme.pillStyle : "border border-transparent bg-transparent"
                          }`}
                          style={
                            isActive
                              ? {
                                  backgroundColor: activeTheme.accent,
                                  color: activeTheme.accent === "#fafafa" ? "#09090b" : "#ffffff",
                                  borderColor: activeTheme.accent,
                                }
                              : {
                                  color: activeTheme.muted,
                                  borderColor: activeTheme.border,
                                }
                          }
                        >
                          {category}
                        </button>
                      );
                    })}
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    {visibleProducts.map((product) => (
                      <article
                        key={product.name}
                        className={`overflow-hidden ${activeTheme.productCardClass}`}
                        style={{ borderColor: activeTheme.border, backgroundColor: activeTheme.surface }}
                      >
                        <div className="relative aspect-square overflow-hidden">
                          <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
                          <span
                            className="absolute left-2 top-2 rounded-sm px-1.5 py-0.5 text-[7px] font-black uppercase tracking-wider text-white"
                            style={{ backgroundColor: activeTheme.accent }}
                          >
                            {product.badge}
                          </span>
                        </div>

                        <div className="space-y-1.5 p-2.5">
                          <div
                            className={`truncate text-[11px] font-bold leading-tight ${activeTheme.headlineFont}`}
                            style={{ color: activeTheme.text, fontFamily: activeTheme.headlineFontFamily }}
                          >
                            {product.name}
                          </div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[10px] font-bold font-mono" style={{ color: activeTheme.accent }}>
                              {new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 0 }).format(product.price)}
                            </span>
                            <button
                              type="button"
                              className={`grid h-7 w-7 place-items-center transition-transform active:scale-90 ${activeTheme.quickAddClass}`}
                              style={{ backgroundColor: activeTheme.accent, color: "#ffffff" }}
                              aria-label={`Add ${product.name} to cart`}
                            >
                              <span className="material-symbols-outlined text-[11px]">shopping_cart</span>
                            </button>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>

                <div
                  className={`absolute bottom-14 left-3 right-3 z-20 flex items-center justify-between gap-3 border px-3 py-3 ${activeTheme.checkoutSheetClass}`}
                  style={{
                    background:
                      activeTheme.variant === "electronics"
                        ? "rgba(15,23,42,0.96)"
                        : activeTheme.variant === "social"
                          ? "rgba(10,10,12,0.86)"
                          : activeTheme.accent,
                    borderColor: activeTheme.variant === "social" ? "rgba(255,255,255,0.14)" : activeTheme.border,
                  }}
                >
                  <div className="min-w-0">
                    <div className="block text-[8px] font-black uppercase tracking-[0.28em] text-white/60 font-mono">Cart summary</div>
                    <div className="truncate text-[11px] font-black font-mono text-white">
                      {previewCartCount} items · {new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 0 }).format(previewCartTotal)}
                    </div>
                  </div>
                  <button
                    type="button"
                    className={`flex shrink-0 items-center gap-1.5 px-3.5 py-2 text-[10px] font-extrabold text-white transition-transform active:scale-[0.98] ${activeTheme.buttonClass}`}
                    style={{ backgroundColor: "#10b981" }}
                  >
                    <span>Checkout</span>
                    <span className="material-symbols-outlined text-xs">arrow_forward</span>
                  </button>
                </div>

                <div
                  className={`absolute bottom-0 left-0 right-0 z-30 flex h-14 items-center justify-around px-2 text-[8px] font-bold ${activeTheme.tabBarClass}`}
                  style={{
                    background:
                      activeTheme.variant === "social"
                        ? "rgba(255,255,255,0.86)"
                        : activeTheme.surface,
                    borderColor: activeTheme.border,
                    color: activeTheme.muted,
                  }}
                >
                  {[
                    { icon: "home", label: "Home", active: true },
                    { icon: "search", label: "Search", active: false },
                    { icon: "shopping_bag", label: "Cart", active: false },
                    { icon: "person", label: "Account", active: false },
                  ].map((item) => (
                    <div key={item.label} className={`flex flex-col items-center gap-0.5 ${item.active ? "text-slate-900" : ""}`} style={{ color: item.active ? activeTheme.accent : activeTheme.muted }}>
                      <span className="material-symbols-outlined text-sm">{item.icon}</span>
                      <span>{item.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </aside>
        </div>
      </main>

    </div>
  );
}
