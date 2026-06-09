import { AsosProductGrid, AsosShell, useAsosStorefront } from "./shared";

export function WishlistPage() {
  const { wishlist, products } = useAsosStorefront();
  const visible = wishlist.length ? wishlist : products.filter((product) => Boolean((product as any).is_wishlisted));
  return <AsosShell>{visible.length ? <AsosProductGrid products={visible} /> : <div className="rounded-3xl border border-slate-200 bg-white p-6">Wishlist is empty.</div>}</AsosShell>;
}

export default WishlistPage;
