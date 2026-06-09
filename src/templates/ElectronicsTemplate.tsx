import { createStorefrontTemplate } from "./storefrontTemplateFactory";

export default createStorefrontTemplate({
  mode: "electronics",
  eyebrow: "Specs first",
  title: "Electronics Store",
  copy: "Structured, technical, and information-rich for gadgets and hardware catalogs.",
  heroPosition: "split",
  productLayoutClass: "grid grid-cols-2 gap-3",
  cardVariant: "list",
  showSearch: true,
  showCategories: true,
  showCheckout: true,
  showFooterNav: true,
});
