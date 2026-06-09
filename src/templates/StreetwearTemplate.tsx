import { createStorefrontTemplate } from "./storefrontTemplateFactory";

export default createStorefrontTemplate({
  mode: "streetwear",
  eyebrow: "Street drop",
  title: "Streetwear",
  copy: "Dark, bold, and built for fast fashion drops with a high-contrast edge.",
  heroPosition: "top",
  productLayoutClass: "grid grid-cols-2 gap-3",
  cardVariant: "grid",
  showSearch: true,
  showCategories: true,
  showCheckout: true,
  showFooterNav: true,
});
