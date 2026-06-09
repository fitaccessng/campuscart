import { createStorefrontTemplate } from "./storefrontTemplateFactory";

export default createStorefrontTemplate({
  mode: "instagram",
  eyebrow: "Feed mode",
  title: "Instagram Shop",
  copy: "A feed-first storefront with story-like pacing and social commerce rhythm.",
  heroPosition: "stacked",
  productLayoutClass: "grid grid-cols-1 gap-3",
  cardVariant: "feed",
  showSearch: true,
  showCategories: true,
  showCheckout: true,
  showFooterNav: true,
});
