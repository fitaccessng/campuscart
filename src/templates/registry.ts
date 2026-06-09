import * as luxuryEditorial from "./luxury-editorial";
import * as asosMarketplace from "./asos-marketplace";
import * as revolveEditorial from "./revolve-editorial";
import * as instagramFeed from "./instagram-feed";
import * as streetwearDrop from "./streetwear-drop";
import * as fastFoodCompact from "./fast-food-compact";
import * as electronicsCatalog from "./electronics-catalog";
import * as campusMarketplace from "./campus-marketplace";
import * as whatsappCatalog from "./whatsapp-catalog";
import * as oneProductFocus from "./one-product-focus";

export const templateRegistry = {
  "luxury-editorial": luxuryEditorial,
  "asos-marketplace": asosMarketplace,
  "revolve-editorial": revolveEditorial,
  "instagram-feed": instagramFeed,
  "streetwear-drop": streetwearDrop,
  "fast-food-compact": fastFoodCompact,
  "electronics-catalog": electronicsCatalog,
  "campus-marketplace": campusMarketplace,
  "whatsapp-catalog": whatsappCatalog,
  "one-product-focus": oneProductFocus,
} as const;

export type TemplateModule = (typeof templateRegistry)[keyof typeof templateRegistry];
