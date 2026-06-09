export { templateRegistry } from "./registry";

export const templateLoaders = {
  "luxury-editorial": () => import("./luxury-editorial"),
  "asos-marketplace": () => import("./asos-marketplace"),
  "revolve-editorial": () => import("./revolve-editorial"),
  "instagram-feed": () => import("./instagram-feed"),
  "streetwear-drop": () => import("./streetwear-drop"),
  "fast-food-compact": () => import("./fast-food-compact"),
  "electronics-catalog": () => import("./electronics-catalog"),
  "campus-marketplace": () => import("./campus-marketplace"),
  "whatsapp-catalog": () => import("./whatsapp-catalog"),
  "one-product-focus": () => import("./one-product-focus"),
} as const;

export type TemplateId = keyof typeof templateLoaders;

export const templateIdAliases: Record<string, TemplateId> = {
  minimalGrid: "asos-marketplace",
  electronics: "electronics-catalog",
  instagram: "instagram-feed",
  luxury: "luxury-editorial",
  fastFood: "fast-food-compact",
  marketplace: "asos-marketplace",
  catalog: "whatsapp-catalog",
  oneProduct: "one-product-focus",
  campusVibes: "campus-marketplace",
  streetwear: "streetwear-drop",
};

export function resolveTemplateId(templateId?: string | null): TemplateId {
  if (!templateId) return "asos-marketplace";
  if (templateId in templateLoaders) return templateId as TemplateId;
  return templateIdAliases[templateId] ?? "asos-marketplace";
}

export const templateCatalog = [
  {
    id: "luxury-editorial",
    name: "Luxury Editorial",
    description: "Serif-led boutique storytelling",
  },
  {
    id: "asos-marketplace",
    name: "ASOS Marketplace",
    description: "Dense marketplace grid with filters",
  },
  {
    id: "revolve-editorial",
    name: "Revolve Editorial",
    description: "Fashion editorial immersion",
  },
  {
    id: "instagram-feed",
    name: "Instagram Feed",
    description: "Feed-based social shopping",
  },
  {
    id: "streetwear-drop",
    name: "Streetwear Drop",
    description: "Dark hype-driven product cards",
  },
  {
    id: "fast-food-compact",
    name: "Fast Food Compact",
    description: "Rapid add-to-cart ordering",
  },
  {
    id: "electronics-catalog",
    name: "Electronics Catalog",
    description: "Specs-heavy catalog UX",
  },
  {
    id: "campus-marketplace",
    name: "Campus Marketplace",
    description: "Student-first social commerce",
  },
  {
    id: "whatsapp-catalog",
    name: "WhatsApp Catalog",
    description: "Chat-first commerce layout",
  },
  {
    id: "one-product-focus",
    name: "One Product Focus",
    description: "Hero-led conversion funnel",
  },
] as const;
