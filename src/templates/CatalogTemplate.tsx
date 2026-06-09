import { createStorefrontTemplate } from "./storefrontTemplateFactory";

export default createStorefrontTemplate({
  mode: "catalog",
  eyebrow: "WhatsApp first",
  title: "Catalog Mode",
  copy: "List-based cards optimized for direct chat conversion and quick browsing.",
  heroPosition: "top",
  productLayoutClass: "grid grid-cols-1 gap-3",
  cardVariant: "catalog",
  showSearch: true,
  showCategories: true,
  showCheckout: true,
  showFooterNav: true,
});
