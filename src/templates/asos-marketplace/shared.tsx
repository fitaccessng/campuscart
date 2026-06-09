import { Link } from "react-router-dom";

import { useStorefront } from "@/components";
import { formatCurrency } from "@/data/mvp";
import { addToCart } from "@/lib/cart";

export function useAsosStorefront() {
  const context = useStorefront();
  const slug = context.store?.slug ?? String(context.store?.store_name ?? "store").toLowerCase().replace(/[^a-z0-9]+/g, "-");
  return { ...context, slug };
}

export function AsosShell({ children }: { children: React.ReactNode }) {
  const { store, theme, slug } = useAsosStorefront();
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-4 sm:px-6">
      <main className={`mx-auto w-full max-w-7xl overflow-hidden ${theme.shellClass}`} style={{ backgroundColor: theme.background, color: theme.text, borderColor: theme.border, fontFamily: theme.bodyFontFamily }}>
        <header className="sticky top-0 z-20 flex items-center justify-between border-b bg-white/95 px-4 py-4 backdrop-blur" style={{ borderColor: theme.border }}>
          <Link to={`/store/${slug}`} className={`text-xl font-black tracking-tight ${theme.headlineFont}`} style={{ fontFamily: theme.headlineFontFamily }}>
            {store?.store_name ?? "Marketplace"}
          </Link>
          <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em]">
            <Link to={`/store/${slug}/products`} className="rounded-full border border-slate-200 px-3 py-2">Products</Link>
            <Link to={`/store/${slug}/cart`} className="rounded-full bg-slate-900 px-3 py-2 text-white">Cart</Link>
          </div>
        </header>
        <div className="space-y-5 p-4 sm:p-5">{children}</div>
      </main>
    </div>
  );
}

export function AsosProductCard({ product }: { product: any }) {
  const { slug, theme } = useAsosStorefront();
  return (
    <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-none">
      <Link to={`/store/${slug}/product/${product.id}`} className="block">
        <div className="aspect-[4/5] overflow-hidden bg-slate-100">
          <img src={product.images?.[0] ?? ""} alt={product.title} className="h-full w-full object-cover" />
        </div>
        <div className="space-y-2 p-4">
          <div className="text-[9px] font-black uppercase tracking-[0.22em]" style={{ color: theme.muted }}>
            {(product as any).category ?? "Catalog"}
          </div>
          <h3 className={`text-sm font-black ${theme.headlineFont}`} style={{ fontFamily: theme.headlineFontFamily }}>
            {product.title}
          </h3>
          <p className="line-clamp-2 text-xs leading-6" style={{ color: theme.muted }}>
            {product.description ?? ""}
          </p>
          <div className="flex items-center justify-between">
            <div className="font-mono text-sm font-bold" style={{ color: theme.accent }}>
              {formatCurrency(Number(product.price ?? 0))}
            </div>
            <button
              type="button"
              className="rounded-full bg-slate-900 px-3 py-2 text-[9px] font-black uppercase tracking-[0.2em] text-white"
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

export function AsosProductGrid({ products }: { products: any[] }) {
  return <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">{products.map((product) => <AsosProductCard key={product.id} product={product} />)}</div>;
}
