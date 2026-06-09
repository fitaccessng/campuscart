import { FastFoodGrid, FastFoodShell, useFastFoodStorefront } from "./shared";

export function WishlistPage() {
  const { wishlist, products } = useFastFoodStorefront();
  const visible = wishlist.length ? wishlist : products.filter((product) => Boolean((product as any).is_wishlisted));
  return <FastFoodShell>{visible.length ? <FastFoodGrid products={visible} /> : <div className="rounded-[24px] border border-orange-100 bg-white p-6">Wishlist is empty.</div>}</FastFoodShell>;
}

export default WishlistPage;
