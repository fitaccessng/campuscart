import { createStorefrontTemplate } from "./storefrontTemplateFactory";

export default createStorefrontTemplate({
  mode: "minimalGrid",
  eyebrow: "Clean grid",
  title: "Minimal Grid",
  copy: "A tidy, Shopify-style storefront with the essentials arranged in a familiar discovery flow.",
  heroPosition: "top",
  productLayoutClass: "grid grid-cols-2 gap-3",
  cardVariant: "grid",
  showSearch: true,
  showCategories: true,
  showCheckout: true,
  showFooterNav: true,
});
