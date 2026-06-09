export interface StorefrontTheme {
  id: string;
  name: string;
  label: string;
  tier: "standard" | "premium";
  bestFor: string;
  description: string;
  variant: "electronics" | "fashion" | "food" | "marketplace" | "editorial" | "focus" | "social" | "feed" | "compact" | "chat";
  accent: string;
  accentSoft: string;
  background: string;
  surface: string;
  text: string;
  muted: string;
  border: string;
  headlineFont: string;
  bodyFont: string;
  headlineFontFamily: string;
  bodyFontFamily: string;
  monoFont?: string;
  cardStyle: string;
  productCardStyle?: string;
  pillStyle: string;
  bannerGradient: string;
  shellClass: string;
  heroClass: string;
  merchantCardClass: string;
  searchClass: string;
  filterRailClass: string;
  productCardClass: string;
  checkoutSheetClass: string;
  tabBarClass: string;
  buttonClass: string;
  quickAddClass: string;
  hideBanner: boolean;
}

const SANS_FONT = "'Plus Jakarta Sans', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
const SERIF_FONT = "'Fraunces', Georgia, serif";
const MONO_FONT = "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace";

const serifLuxuryTokens = {
  headlineFont: "font-serif tracking-[0.03em]",
  bodyFont: "font-serif",
  headlineFontFamily: SERIF_FONT,
  bodyFontFamily: SERIF_FONT,
  monoFont: MONO_FONT,
  cardStyle: "rounded-none border border-stone-200 bg-white/80 shadow-none",
  pillStyle: "rounded-none border border-stone-300 bg-transparent px-3 text-stone-900",
  shellClass: "rounded-[22px] border border-stone-200 bg-[#fbf7f0] shadow-[0_24px_60px_-24px_rgba(28,25,23,0.24)]",
  heroClass: "rounded-none border border-stone-200 bg-[#f6efe5]",
  merchantCardClass: "rounded-none border border-stone-200 bg-white/75 backdrop-blur-sm",
  searchClass: "rounded-none border border-stone-200 bg-white",
  filterRailClass: "rounded-none border border-stone-200 bg-[#f8f2e8]",
  productCardClass: "rounded-none border border-stone-200 bg-white/90 shadow-none",
  checkoutSheetClass: "rounded-none border border-stone-900 bg-stone-900 text-white",
  tabBarClass: "border-t border-stone-200 bg-[#fcfaf6]/95 backdrop-blur-xl",
  buttonClass: "rounded-none border border-stone-900 bg-stone-900 text-white tracking-[0.18em] uppercase",
  quickAddClass: "rounded-none border border-stone-900 bg-stone-900 text-white",
} as const;

const marketTokens = {
  headlineFont: "font-sans font-bold tracking-tight",
  bodyFont: "font-sans",
  headlineFontFamily: SANS_FONT,
  bodyFontFamily: SANS_FONT,
  monoFont: MONO_FONT,
  cardStyle: "rounded-2xl border border-slate-200 bg-white p-3 shadow-none",
  pillStyle: "rounded-full bg-slate-900 text-white px-4",
  shellClass: "rounded-[28px] border border-slate-200 bg-white shadow-[0_28px_70px_-26px_rgba(15,23,42,0.16)]",
  heroClass: "rounded-[24px] border border-slate-200 bg-slate-950",
  merchantCardClass: "rounded-2xl border border-slate-200 bg-white/92 backdrop-blur-xl",
  searchClass: "rounded-full border border-slate-200 bg-white",
  filterRailClass: "rounded-full border border-slate-200 bg-white/95",
  productCardClass: "rounded-2xl border border-slate-200 bg-white shadow-xs",
  checkoutSheetClass: "rounded-2xl border border-slate-900 bg-slate-900 text-white shadow-xl",
  tabBarClass: "border-t border-slate-200 bg-white/96 backdrop-blur-2xl",
  buttonClass: "rounded-xl bg-slate-900 text-white",
  quickAddClass: "rounded-lg bg-slate-900 text-white",
} as const;

const streetTokens = {
  headlineFont: "font-sans font-black uppercase tracking-[0.2em]",
  bodyFont: "font-sans font-semibold",
  headlineFontFamily: SANS_FONT,
  bodyFontFamily: SANS_FONT,
  monoFont: MONO_FONT,
  cardStyle: "rounded-[22px] border-2 border-zinc-800 bg-zinc-950 p-3 shadow-[0_18px_40px_-20px_rgba(244,63,94,0.45)]",
  pillStyle: "rounded-full bg-rose-500 px-4 text-white",
  shellClass: "rounded-[30px] border-2 border-zinc-800 bg-[#050507] shadow-[0_30px_80px_-28px_rgba(0,0,0,0.78)]",
  heroClass: "rounded-[28px] border-2 border-zinc-700 bg-gradient-to-br from-[#160b10] via-[#09090b] to-[#220814]",
  merchantCardClass: "rounded-[24px] border-2 border-zinc-800 bg-zinc-950/95 backdrop-blur-xl",
  searchClass: "rounded-full border-2 border-zinc-700 bg-zinc-950/80",
  filterRailClass: "rounded-full border border-rose-500/30 bg-zinc-950/90",
  productCardClass: "rounded-[22px] border-2 border-zinc-800 bg-zinc-950 shadow-none",
  checkoutSheetClass: "rounded-[22px] border-2 border-rose-500/30 bg-zinc-950 text-white shadow-[0_20px_50px_-20px_rgba(244,63,94,0.4)]",
  tabBarClass: "border-t border-zinc-800 bg-zinc-950/96 backdrop-blur-2xl",
  buttonClass: "rounded-full bg-rose-500 text-white uppercase tracking-[0.18em]",
  quickAddClass: "rounded-full bg-rose-500 text-white",
} as const;

const glassTokens = {
  headlineFont: "font-sans font-bold",
  bodyFont: "font-sans",
  headlineFontFamily: SANS_FONT,
  bodyFontFamily: SANS_FONT,
  monoFont: MONO_FONT,
  cardStyle: "rounded-[28px] border border-white/10 bg-white/10 shadow-none backdrop-blur-xl",
  pillStyle: "rounded-full border border-white/15 bg-white/85 px-4 text-slate-900",
  shellClass: "rounded-[38px] border border-white/12 bg-white/10 shadow-[0_28px_90px_-30px_rgba(225,48,108,0.42)] backdrop-blur-3xl",
  heroClass: "rounded-[30px] border border-white/15 bg-white/10 backdrop-blur-2xl",
  merchantCardClass: "rounded-[28px] border border-white/14 bg-white/12 backdrop-blur-2xl",
  searchClass: "rounded-full border border-white/14 bg-white/12 backdrop-blur-xl",
  filterRailClass: "rounded-full border border-white/14 bg-white/10 backdrop-blur-xl",
  productCardClass: "rounded-[28px] border border-white/10 bg-white/12 backdrop-blur-xl",
  checkoutSheetClass: "rounded-[28px] border border-white/15 bg-black/55 text-white backdrop-blur-2xl",
  tabBarClass: "border-t border-white/10 bg-white/12 backdrop-blur-3xl",
  buttonClass: "rounded-full bg-slate-900/85 text-white backdrop-blur-sm",
  quickAddClass: "rounded-full bg-slate-900/85 text-white",
} as const;

const techTokens = {
  headlineFont: "font-mono font-bold uppercase tracking-[0.18em]",
  bodyFont: "font-mono",
  headlineFontFamily: MONO_FONT,
  bodyFontFamily: MONO_FONT,
  monoFont: MONO_FONT,
  cardStyle: "rounded-lg border border-slate-200 bg-white p-3 shadow-none",
  pillStyle: "rounded-md bg-sky-700 px-3 text-white font-mono",
  shellClass: "rounded-[24px] border border-slate-300 bg-slate-50 shadow-[0_24px_60px_-24px_rgba(15,23,42,0.22)]",
  heroClass: "rounded-[22px] border border-slate-300 bg-slate-950",
  merchantCardClass: "rounded-lg border border-slate-300 bg-slate-50/95 backdrop-blur-sm",
  searchClass: "rounded-md border border-slate-300 bg-white",
  filterRailClass: "rounded-md border border-slate-300 bg-slate-50",
  productCardClass: "rounded-lg border border-slate-300 bg-white shadow-none",
  checkoutSheetClass: "rounded-lg border border-slate-900 bg-slate-900 text-white",
  tabBarClass: "border-t border-slate-300 bg-slate-50/96 backdrop-blur-xl",
  buttonClass: "rounded-md bg-slate-900 text-white font-mono uppercase tracking-[0.18em]",
  quickAddClass: "rounded-md bg-sky-700 text-white",
} as const;

const foodTokens = {
  headlineFont: "font-sans font-extrabold text-orange-950",
  bodyFont: "font-sans",
  headlineFontFamily: SANS_FONT,
  bodyFontFamily: SANS_FONT,
  monoFont: MONO_FONT,
  cardStyle: "rounded-[26px] border border-orange-100 bg-white p-3 shadow-[0_16px_34px_-18px_rgba(234,88,12,0.35)]",
  pillStyle: "rounded-full bg-orange-600 px-4 text-white",
  shellClass: "rounded-[34px] border border-amber-100 bg-[#fff8f1] shadow-[0_24px_60px_-18px_rgba(234,88,12,0.24)]",
  heroClass: "rounded-[28px] border border-amber-100 bg-gradient-to-br from-orange-500 via-orange-500 to-amber-500",
  merchantCardClass: "rounded-[28px] border border-amber-100 bg-white shadow-sm",
  searchClass: "rounded-full border border-amber-100 bg-amber-50",
  filterRailClass: "rounded-full border border-amber-100 bg-white",
  productCardClass: "rounded-[26px] border border-amber-100 bg-white shadow-lg",
  checkoutSheetClass: "rounded-[28px] border border-orange-400 bg-orange-600 text-white shadow-[0_18px_44px_-16px_rgba(234,88,12,0.45)]",
  tabBarClass: "border-t border-amber-100 bg-white/96 backdrop-blur-xl",
  buttonClass: "rounded-full bg-orange-600 text-white",
  quickAddClass: "rounded-full bg-orange-600 text-white",
} as const;

const themePresets = {
  serifLuxuryTokens,
  marketTokens,
  streetTokens,
  glassTokens,
  techTokens,
  foodTokens,
} as const;

export const storeThemes: StorefrontTheme[] = [
  {
    id: "classic-serif-premium-minimalist",
    name: "Classic Serif & Premium Minimalist",
    label: "Editorial luxury",
    tier: "premium",
    bestFor: "Artisanal food, campus luxury, and contemporary premium boutiques",
    description: "An ivory, serif-led storefront for artisanal food, luxury campus goods, and refined boutiques.",
    variant: "editorial",
    accent: "#1c1917",
    accentSoft: "#f5f5f4",
    background: "#faf7f2",
    surface: "#fffdfa",
    text: "#1c1917",
    muted: "#78716c",
    border: "#e7e5e4",
    ...themePresets.serifLuxuryTokens,
    cardStyle: "rounded-none border border-stone-200 bg-[#fffdfa] shadow-none",
    pillStyle: "rounded-none border border-stone-300 bg-transparent px-3 text-stone-900",
    bannerGradient: "linear-gradient(135deg, #1c1917 0%, #57534e 100%)",
    hideBanner: false,
  },
  {
    id: "minimal-grid",
    name: "Minimal Grid",
    label: "Clean and direct",
    tier: "standard",
    bestFor: "General stores and first-time vendors",
    description: "Simple cards, white space, and a clean Shopify-style product grid.",
    variant: "marketplace",
    accent: "#000000",
    accentSoft: "#f1f5f9",
    background: "#ffffff",
    surface: "#ffffff",
    text: "#0f172a",
    muted: "#64748b",
    border: "#e2e8f0",
    ...themePresets.marketTokens,
    cardStyle: "rounded-none border border-slate-200 bg-white p-2.5 shadow-none",
    pillStyle: "rounded-md bg-slate-900 text-white px-3",
    bannerGradient: "linear-gradient(135deg, #0f172a 0%, #334155 100%)",
    hideBanner: false,
  },
  {
    id: "bold-street-store",
    name: "Bold Street Store",
    label: "Dark and loud",
    tier: "premium",
    bestFor: "Fashion drops and streetwear",
    description: "Large visuals, punchy prices, and a Gen Z-heavy high-contrast storefront aesthetic.",
    variant: "fashion",
    accent: "#f43f5e",
    accentSoft: "#1f1214",
    background: "#09090b",
    surface: "#111114",
    text: "#fafafa",
    muted: "#a1a1aa",
    border: "#27272a",
    ...themePresets.streetTokens,
    cardStyle: "rounded-2xl border-2 border-zinc-800 bg-zinc-900 p-3",
    pillStyle: "rounded-xl bg-rose-500 text-white px-4",
    bannerGradient: "linear-gradient(45deg, #f43f5e 0%, #e11d48 100%)",
    hideBanner: false,
  },
  {
    id: "instagram-shop",
    name: "Instagram Shop",
    label: "Feed first",
    tier: "premium",
    bestFor: "Beauty, lifestyle, and creator-led stores",
    description: "Story-like visual asset matrices with an immersive vertical layout architecture.",
    variant: "social",
    accent: "#e1306c",
    accentSoft: "#fdf2f8",
    background: "#ffffff",
    surface: "#ffffff",
    text: "#18181b",
    muted: "#71717a",
    border: "#f4f4f5",
    ...themePresets.glassTokens,
    cardStyle: "rounded-[30px] border border-white/10 bg-white/12 p-2 shadow-none backdrop-blur-xl",
    pillStyle: "rounded-full border border-white/15 bg-white/88 px-4 text-slate-900",
    bannerGradient: "linear-gradient(135deg, #8a3ab9 0%, #e1306c 50%, #fbad50 100%)",
    hideBanner: true,
  },
  {
    id: "luxury-boutique",
    name: "Luxury Boutique",
    label: "Refined and quiet",
    tier: "premium",
    bestFor: "Premium accessories and fashion",
    description: "Elegant serif typography hierarchy, quiet soft tones, and spacious layouts.",
    variant: "editorial",
    accent: "#44403c",
    accentSoft: "#f5f5f4",
    background: "#fcfbf9",
    surface: "#fffaf5",
    text: "#1c1917",
    muted: "#878680",
    border: "#ecebe6",
    ...themePresets.serifLuxuryTokens,
    cardStyle: "rounded-xl border border-stone-200/70 bg-stone-50/40 p-3",
    pillStyle: "rounded-full border border-stone-300 bg-transparent px-3.5 text-stone-800",
    bannerGradient: "linear-gradient(180deg, #44403c 0%, #292524 100%)",
    hideBanner: false,
  },
  {
    id: "fast-food",
    name: "Fast Food / Quick Sell",
    label: "Compact and fast",
    tier: "standard",
    bestFor: "Food vendors and daily specials",
    description: "Dense informational cards and rapid add-to-order pipelines for instant high-volume commerce.",
    variant: "compact",
    accent: "#ea580c",
    accentSoft: "#fff7ed",
    background: "#fdfcfb",
    surface: "#ffffff",
    text: "#431407",
    muted: "#9a3412",
    border: "#ffedd5",
    ...themePresets.foodTokens,
    cardStyle: "rounded-2xl border border-orange-100 bg-white p-2.5 shadow-[0_18px_34px_-20px_rgba(234,88,12,0.36)]",
    pillStyle: "rounded-xl bg-orange-600 text-white px-3",
    bannerGradient: "linear-gradient(135deg, #ea580c 0%, #c2410c 100%)",
    hideBanner: false,
  },
  {
    id: "electronics-store",
    name: "Electronics Store",
    label: "Specs-first",
    tier: "standard",
    bestFor: "Phones, gadgets, and devices",
    description: "Structured high-density interface with quick-action metrics and technical information cards.",
    variant: "electronics",
    accent: "#2563eb",
    accentSoft: "#eff6ff",
    background: "#f8fafc",
    surface: "#ffffff",
    text: "#0f172a",
    muted: "#475569",
    border: "#e2e8f0",
    ...themePresets.techTokens,
    cardStyle: "rounded-lg border border-slate-200 bg-white p-3 shadow-[0_10px_20px_-18px_rgba(15,23,42,0.35)]",
    pillStyle: "rounded bg-blue-600 text-white px-2.5 font-mono",
    bannerGradient: "linear-gradient(135deg, #1e40af 0%, #0f172a 100%)",
    hideBanner: false,
  },
  {
    id: "campus-vibes",
    name: "Campus Vibes",
    label: "Playful and social",
    tier: "standard",
    bestFor: "Campus brands and student sellers",
    description: "Vibrant high-contrast accents, custom promotional highlights, and fluid mobile cards.",
    variant: "marketplace",
    accent: "#7c3aed",
    accentSoft: "#f5f3ff",
    background: "#ffffff",
    surface: "#ffffff",
    text: "#1e1b4b",
    muted: "#6d28d9",
    border: "#eedffc",
    ...themePresets.marketTokens,
    headlineFont: "font-sans font-black tracking-tight text-purple-950",
    cardStyle: "rounded-2xl border-2 border-purple-100 bg-purple-50/10 p-3.5",
    pillStyle: "rounded-full bg-purple-600 text-white px-3.5",
    bannerGradient: "linear-gradient(135deg, #6d28d9 0%, #4c1d95 100%)",
    hideBanner: false,
  },
  {
    id: "catalog-mode",
    name: "Catalog Mode",
    label: "WhatsApp-first",
    tier: "premium",
    bestFor: "Reposting in statuses and group chats",
    description: "Optimized specifically for deep link asset sharing, instant pre-filled text actions, and rapid closures inside chats.",
    variant: "chat",
    accent: "#16a34a",
    accentSoft: "#f0fdf4",
    background: "#f4fbf7",
    surface: "#ffffff",
    text: "#113c20",
    muted: "#166534",
    border: "#dcfce7",
    ...themePresets.marketTokens,
    cardStyle: "rounded-xl border border-emerald-200 bg-white p-3 shadow-[0_12px_24px_-20px_rgba(22,163,74,0.35)]",
    pillStyle: "rounded-lg bg-emerald-600 text-white px-3",
    bannerGradient: "linear-gradient(135deg, #15803d 0%, #166534 100%)",
    hideBanner: true,
  },
  {
    id: "marketplace-classic",
    name: "Marketplace Classic",
    label: "Search-first",
    tier: "standard",
    bestFor: "Broad catalogs with mixed products",
    description: "Classic multi-category navigation matrices featuring prominent conversion markers and rapid discovery paths.",
    variant: "marketplace",
    accent: "#f97316",
    accentSoft: "#fff7ed",
    background: "#f1f5f9",
    surface: "#ffffff",
    text: "#0f172a",
    muted: "#64748b",
    border: "#e2e8f0",
    ...themePresets.marketTokens,
    cardStyle: "rounded-xl border border-transparent bg-white p-3 shadow-2xs",
    pillStyle: "rounded-md bg-orange-500 text-white px-3",
    bannerGradient: "linear-gradient(90deg, #ea580c 0%, #f97316 100%)",
    hideBanner: false,
  },
  {
    id: "one-product-focus",
    name: "One Product Focus",
    label: "Hero product",
    tier: "premium",
    bestFor: "Launch products and side-hustle offers",
    description: "Isolated layout structures built explicitly to drive focus into a single product conversion pipeline.",
    variant: "focus",
    accent: "#4f46e5",
    accentSoft: "#e0e7ff",
    background: "#fafafa",
    surface: "#ffffff",
    text: "#09090b",
    muted: "#52525b",
    border: "#e4e4e7",
    ...themePresets.marketTokens,
    headlineFont: "font-sans font-black tracking-tighter text-center",
    cardStyle: "rounded-3xl border border-zinc-200 bg-white p-5 shadow-xs w-full",
    pillStyle: "rounded-full bg-zinc-950 text-white px-4",
    bannerGradient: "linear-gradient(135deg, #4f46e5 0%, #312e81 100%)",
    hideBanner: false,
  },
] satisfies StorefrontTheme[];

const storeThemeLookup = new Map(storeThemes.map((theme) => [theme.id, theme] as const));

export function getThemeById(id: string): StorefrontTheme {
  return storeThemeLookup.get(id) || storeThemes[0];
}

export function formatCurrency(value: number) {
  return `₦${value.toLocaleString("en-NG")}`;
}

export function buildOrderMessage({
  storeName,
  productName,
  price,
  quantity,
  customerName,
}: {
  storeName: string;
  productName: string;
  price: number;
  quantity: number;
  customerName: string;
}) {
  return [
    `Hello ${storeName} 👋`,
    "",
    "I want to order:",
    "",
    `Product: ${productName}`,
    `Price: ${formatCurrency(price)}`,
    `Quantity: ${quantity}`,
    "",
    `Name: ${customerName}`,
  ].join("\n");
}

export function buildWhatsAppLink(phoneNumber: string, message: string) {
  const digits = phoneNumber.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export const botCommands = [
  {
    command: "ADD PRODUCT",
    title: "Create product by text",
    description: "The vendor sends structured text, and the backend turns it into a product record.",
  },
  {
    command: "LIST PRODUCTS",
    title: "Return product inventory",
    description: "The bot replies with active and inactive items plus quick edit cues.",
  },
  {
    command: "DELETE PRODUCT",
    title: "Remove a listing",
    description: "Structured deletion keeps the vendor in control without AI ambiguity.",
  },
  {
    command: "TOGGLE PRODUCT",
    title: "Switch active state",
    description: "A quick active or inactive change for low-stock or seasonal items.",
  },
];
