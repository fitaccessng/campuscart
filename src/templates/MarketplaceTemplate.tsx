import { createStorefrontTemplate } from "./storefrontTemplateFactory";

export default createStorefrontTemplate({
  mode: "marketplace",
  eyebrow: "Search first",
  title: "Marketplace",
  copy: "Dense, flexible, and optimized for broad catalog discovery.",
  heroPosition: "top",
  productLayoutClass: "grid grid-cols-2 gap-3",
  cardVariant: "grid",
  showSearch: true,
  showCategories: true,
  showCheckout: true,
  showFooterNav: true,
});
