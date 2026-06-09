import { createStorefrontTemplate } from "./storefrontTemplateFactory";

export default createStorefrontTemplate({
  mode: "luxury",
  eyebrow: "Quiet luxury",
  title: "Luxury Boutique",
  copy: "Editorial spacing, restrained pacing, and premium presentation for refined catalogs.",
  heroPosition: "top",
  productLayoutClass: "grid grid-cols-1 gap-3 sm:grid-cols-2",
  cardVariant: "feature",
  showSearch: true,
  showCategories: true,
  showCheckout: true,
  showFooterNav: true,
});
