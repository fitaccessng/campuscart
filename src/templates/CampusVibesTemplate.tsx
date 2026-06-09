import { createStorefrontTemplate } from "./storefrontTemplateFactory";

export default createStorefrontTemplate({
  mode: "campusVibes",
  eyebrow: "Campus vibe",
  title: "Campus Vibes",
  copy: "Playful, social, and designed to feel energetic without losing clarity.",
  heroPosition: "top",
  productLayoutClass: "grid grid-cols-2 gap-3",
  cardVariant: "grid",
  showSearch: true,
  showCategories: true,
  showCheckout: true,
  showFooterNav: true,
});
