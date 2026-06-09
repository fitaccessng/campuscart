import { storeThemes, type StorefrontTheme } from "@/data/mvp";

const [luxuryEditorial, asosMarketplace, revolveEditorial, instagramFeed, streetwearDrop, fastFoodQuick, electronicsCatalog, campusMarketplace, whatsappCatalog, oneProductFocus] = storeThemes;

export const generatedThemes: StorefrontTheme[] = [
  {
    ...luxuryEditorial,
    productCardStyle: "rounded-none border border-stone-200 bg-[#fffdfa] shadow-none",
  },
  {
    ...asosMarketplace,
    productCardStyle: "rounded-2xl border border-slate-200 bg-white shadow-none",
  },
  {
    ...revolveEditorial,
    productCardStyle: "rounded-none border border-stone-200 bg-white/90 shadow-none",
  },
  {
    ...instagramFeed,
    productCardStyle: "rounded-[30px] border border-white/10 bg-white/12 backdrop-blur-xl",
  },
  {
    ...streetwearDrop,
    productCardStyle: "rounded-[22px] border-2 border-zinc-800 bg-zinc-950 shadow-[0_18px_40px_-20px_rgba(244,63,94,0.45)]",
  },
  {
    ...fastFoodQuick,
    productCardStyle: "rounded-[24px] border border-orange-100 bg-white shadow-[0_18px_34px_-20px_rgba(234,88,12,0.36)]",
  },
  {
    ...electronicsCatalog,
    productCardStyle: "rounded-lg border border-slate-200 bg-white shadow-[0_10px_20px_-18px_rgba(15,23,42,0.35)]",
  },
  {
    ...campusMarketplace,
    productCardStyle: "rounded-2xl border-2 border-purple-100 bg-purple-50/10 shadow-none",
  },
  {
    ...whatsappCatalog,
    productCardStyle: "rounded-xl border border-emerald-200 bg-white shadow-[0_12px_24px_-20px_rgba(22,163,74,0.35)]",
  },
  {
    ...oneProductFocus,
    productCardStyle: "rounded-3xl border border-zinc-200 bg-white shadow-xs",
  },
] satisfies StorefrontTheme[];
