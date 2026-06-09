import { InstagramGrid, InstagramShell, useInstagramStorefront } from "./shared";

export function WishlistPage() {
  const { wishlist, products } = useInstagramStorefront();
  const visible = wishlist.length ? wishlist : products.filter((product) => Boolean((product as any).is_wishlisted));
  return <InstagramShell>{visible.length ? <InstagramGrid products={visible} /> : <div className="rounded-[24px] border border-gray-100 bg-white p-6">Wishlist is empty.</div>}</InstagramShell>;
}

export default WishlistPage;
