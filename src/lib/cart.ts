export type CartItem = {
  productId: string;
  title: string;
  price: number;
  quantity: number;
  image?: string;
  imageUrl?: string;
  vendorId?: string;
  vendorSlug?: string;
};

const CART_KEY = "campuscart_cart";

function getCartKey(scope?: string) {
  if (!scope) return CART_KEY;
  const slug = scope.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  return `${CART_KEY}:${slug || "global"}`;
}

function readCart(key: string): CartItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.map((item) => ({
          ...item,
          imageUrl: item.imageUrl ?? item.image ?? undefined,
          vendorSlug: item.vendorSlug ? String(item.vendorSlug) : undefined,
        }))
      : [];
  } catch {
    return [];
  }
}

export function getCart(scope?: string): CartItem[] {
  const scopedKey = getCartKey(scope);
  const scopedCart = readCart(scopedKey);
  if (scope && scopedCart.length > 0) {
    return scopedCart;
  }

  const legacyCart = scope ? readCart(CART_KEY) : scopedCart;
  if (!scope) {
    return legacyCart;
  }

  if (legacyCart.length === 0) {
    return [];
  }

  const legacyHasVendorScopes = legacyCart.some((item) => Boolean(item.vendorSlug));
  const matchingLegacyItems = legacyCart.filter((item) => !legacyHasVendorScopes || item.vendorSlug === scope);
  if (matchingLegacyItems.length > 0) {
    const migratedItems = matchingLegacyItems.map((item) => ({
      ...item,
      vendorSlug: item.vendorSlug ?? scope,
    }));
    saveCart(migratedItems, scope);
    return migratedItems;
  }

  return matchingLegacyItems;
}

export function saveCart(items: CartItem[], scope?: string) {
  if (typeof window === "undefined") return;
  localStorage.setItem(getCartKey(scope), JSON.stringify(items));
  window.dispatchEvent(new Event("storage"));
}

export function addToCart(item: Omit<CartItem, "quantity">, quantity = 1, scope?: string) {
  const activeScope = scope ?? item.vendorSlug;
  const cart = getCart(activeScope);
  const normalizedItem = {
    ...item,
    imageUrl: item.imageUrl ?? item.image,
    vendorSlug: activeScope ?? item.vendorSlug,
  };
  const existing = cart.find(
    (entry) => entry.productId === normalizedItem.productId && (entry.vendorSlug ?? activeScope ?? "") === (normalizedItem.vendorSlug ?? activeScope ?? ""),
  );
  let next: CartItem[];

  if (existing) {
    next = cart.map((entry) =>
      entry.productId === normalizedItem.productId && (entry.vendorSlug ?? activeScope ?? "") === (normalizedItem.vendorSlug ?? activeScope ?? "")
        ? { ...entry, quantity: entry.quantity + quantity }
        : entry,
    );
  } else {
    next = [...cart, { ...normalizedItem, quantity }];
  }

  saveCart(next, activeScope);
  return next;
}

export function updateCartQuantity(productId: string, quantity: number, scope?: string) {
  const next = getCart(scope)
    .map((item) => (item.productId === productId ? { ...item, quantity } : item))
    .filter((item) => item.quantity > 0);
  saveCart(next, scope);
  return next;
}

export function removeFromCart(productId: string, scope?: string) {
  const next = getCart(scope).filter((item) => item.productId !== productId);
  saveCart(next, scope);
  return next;
}

export function clearCart(scope?: string) {
  saveCart([], scope);
}

export function cartTotal(items: CartItem[]) {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}
