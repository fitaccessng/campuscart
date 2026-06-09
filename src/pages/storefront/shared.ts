import { useEffect, useMemo, useState } from "react";

import { getCart, type CartItem } from "@/lib/cart";

export function getStoreSlug(vendor: any, fallbackSlug: string) {
  return (
    vendor?.slug ??
    fallbackSlug ??
    String(vendor?.store_name ?? "store")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
  );
}

export function useStoreCart(slug?: string) {
  const [cart, setCart] = useState<CartItem[]>(() => getCart(slug));

  useEffect(() => {
    const sync = () => setCart(getCart(slug));
    sync();
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, [slug]);

  const storeCart = useMemo(() => cart.filter((item) => !slug || item.vendorSlug === slug), [cart, slug]);

  return { cart, setCart, storeCart };
}
