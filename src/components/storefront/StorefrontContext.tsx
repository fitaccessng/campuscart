import { createContext, useContext, type ReactNode } from "react";

import type { Order, Product, Vendor } from "@/types";
import type { StorefrontTheme } from "@/data/mvp";

export type StorefrontContextValue = {
  store: Vendor | null;
  vendor: Vendor | null;
  products: Product[];
  categories: string[];
  cart: Array<{
    productId: string;
    title: string;
    price: number;
    quantity: number;
    image?: string;
    imageUrl?: string;
    vendorId?: string;
    vendorSlug?: string;
  }>;
  orders: Order[];
  wishlist: Product[];
  theme: StorefrontTheme;
};

const StorefrontContext = createContext<StorefrontContextValue | null>(null);

export function StorefrontProvider({ value, children }: { value: StorefrontContextValue; children: ReactNode }) {
  return <StorefrontContext.Provider value={value}>{children}</StorefrontContext.Provider>;
}

export function useStorefront() {
  const value = useContext(StorefrontContext);
  if (!value) {
    throw new Error("useStorefront must be used within a StorefrontProvider.");
  }
  return value;
}
