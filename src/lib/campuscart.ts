export function toSlug(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function parseList(value: string) {
  return value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

export function getStorefrontUrl(slug: string) {
  if (typeof window === "undefined") {
    return `/shop/${slug}`;
  }
  return new URL(`/shop/${slug}`, window.location.origin).toString();
}
