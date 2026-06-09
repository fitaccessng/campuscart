import { createStorefrontTemplate } from "./storefrontTemplateFactory";

export default createStorefrontTemplate({
  mode: "fastFood",
  eyebrow: "Quick sell",
  title: "Fast Food",
  copy: "Compact cards, urgent promos, and a category-first ordering rhythm.",
  heroPosition: "inline",
  productLayoutClass: "grid grid-cols-1 gap-3",
  cardVariant: "list",
  showSearch: true,
  showCategories: true,
  showCheckout: true,
  showFooterNav: true,
});
