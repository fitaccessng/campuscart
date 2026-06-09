import { Link } from "react-router-dom";

import { useStorefront } from "@/components";
import { formatCurrency } from "@/data/mvp";
import { addToCart } from "@/lib/cart";

export function useFastFoodStorefront() {
  const context = useStorefront();
  const slug = context.store?.slug ?? String(context.store?.store_name ?? "store").toLowerCase().replace(/[^a-z0-9]+/g, "-");
  return { ...context, slug };
}

export function FastFoodShell({ children }: { children: React.ReactNode }) {
  const { store, theme, slug } = useFastFoodStorefront();
  return (
    <div className="min-h-screen bg-[#fff8f1] px-4 py-4 sm:px-6">
      <main className={`mx-auto w-full max-w-6xl overflow-hidden ${theme.shellClass}`} style={{ backgroundColor: theme.background, color: theme.text, borderColor: theme.border, fontFamily: theme.bodyFontFamily }}>
        <header className="sticky top-0 z-20 flex items-center justify-between border-b bg-white/90 px-4 py-4 backdrop-blur" style={{ borderColor: theme.border }}>
          <div>
            <div className="text-[9px] font-black uppercase tracking-[0.32em]" style={{ color: theme.muted }}>Fast Food Compact</div>
            <Link to={`/store/${slug}`} className={`text-2xl font-black tracking-[0.08em] ${theme.headlineFont}`} style={{ fontFamily: theme.headlineFontFamily }}>
              {store?.store_name ?? "Store"}
            </Link>
          </div>
          <div className="flex items-center gap-2">
            <Link to={`/store/${slug}/products`} className="rounded-full border border-orange-200 px-3 py-2 text-[10px] font-black uppercase tracking-[0.2em]">Menu</Link>
            <Link to={`/store/${slug}/cart`} className="rounded-full bg-orange-600 px-3 py-2 text-[10px] font-black uppercase tracking-[0.2em] text-white">Cart</Link>
          </div>
        </header>
        <div className="space-y-5 p-4 sm:p-5">{children}</div>
      </main>
    </div>
  );
}

export function FastFoodProductCard({ product, index }: { product: any; index: number }) {
  const { slug, theme } = useFastFoodStorefront();
  return (
    <article className="overflow-hidden rounded-[26px] border border-orange-100 bg-white shadow-[0_12px_28px_-20px_rgba(234,88,12,0.2)]">
      <Link to={`/store/${slug}/product/${product.id ?? index}`} className="block">
        <div className="aspect-[5/4] overflow-hidden bg-orange-50">
          <img src={product.images?.[0] ?? ""} alt={product.title} className="h-full w-full object-cover" />
        </div>
        <div className="space-y-2 p-4">
          <div className="text-[9px] font-black uppercase tracking-[0.24em]" style={{ color: theme.muted }}>
            {(product as any).category ?? "Item"}
          </div>
          <h3 className={`text-sm font-black ${theme.headlineFont}`} style={{ fontFamily: theme.headlineFontFamily }}>
            {product.title}
          </h3>
          <p className="line-clamp-2 text-xs leading-6" style={{ color: theme.muted }}>
            {product.description ?? ""}
          </p>
          <div className="flex items-center justify-between">
            <span className="text-sm font-black" style={{ color: theme.accent }}>
              {formatCurrency(Number(product.price ?? 0))}
            </span>
            <button
              type="button"
              className="rounded-full bg-orange-600 px-3 py-2 text-[9px] font-black uppercase tracking-[0.2em] text-white"
              onClick={(event) => {
                event.preventDefault();
                addToCart({
                  productId: product.id,
                  title: product.title,
                  price: Number(product.price ?? 0),
                  image: product.images?.[0] ?? undefined,
                  vendorId: product.vendor_id,
                  vendorSlug: slug,
                }, 1, slug);
              }}
            >
              Add
            </button>
          </div>
        </div>
      </Link>
    </article>
  );
}

export function FastFoodGrid({ products }: { products: any[] }) {
  return <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{products.map((product, index) => <FastFoodProductCard key={product.id ?? index} product={product} index={index} />)}</div>;
}
