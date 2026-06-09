import { RevolveProductGrid, RevolveShell, useRevolveStorefront } from "./shared";

export function WishlistPage() {
  const { wishlist, products } = useRevolveStorefront();
  const visible = wishlist.length ? wishlist : products.filter((product) => Boolean((product as any).is_wishlisted));
  return <RevolveShell>{visible.length ? <RevolveProductGrid products={visible} /> : <div className="rounded-[28px] border border-slate-200 bg-white p-6">Wishlist is empty.</div>}</RevolveShell>;
}

export default WishlistPage;
