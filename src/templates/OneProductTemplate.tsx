import { createStorefrontTemplate } from "./storefrontTemplateFactory";

export default createStorefrontTemplate({
  mode: "oneProduct",
  eyebrow: "Single focus",
  title: "One Product",
  copy: "A conversion funnel built around a single hero product and a small supporting set.",
  heroPosition: "split",
  productLayoutClass: "grid grid-cols-1 gap-3 sm:grid-cols-2",
  cardVariant: "compact",
  showSearch: true,
  showCategories: false,
  showCheckout: true,
  showFooterNav: true,
});
