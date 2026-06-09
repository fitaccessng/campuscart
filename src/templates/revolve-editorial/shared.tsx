import { Link } from "react-router-dom";

import { useStorefront } from "@/components";
import { formatCurrency } from "@/data/mvp";
import { addToCart } from "@/lib/cart";

export function useRevolveStorefront() {
  const context = useStorefront();
  const slug = context.store?.slug ?? String(context.store?.store_name ?? "store").toLowerCase().replace(/[^a-z0-9]+/g, "-");
  return { ...context, slug };
}

export function RevolveShell({ children }: { children: React.ReactNode }) {
  const { store, theme, slug } = useRevolveStorefront();
  return (
    <div className="min-h-screen bg-[#fcfaf9] px-4 py-4 sm:px-6">
      <main className={`mx-auto w-full max-w-7xl overflow-hidden ${theme.shellClass}`} style={{ backgroundColor: theme.background, color: theme.text, borderColor: theme.border, fontFamily: theme.bodyFontFamily }}>
        <header className="flex items-end justify-between border-b px-4 pb-4 pt-5" style={{ borderColor: theme.border }}>
          <div>
            <div className="text-[9px] font-black uppercase tracking-[0.34em]" style={{ color: theme.muted }}>Editorial</div>
            <Link to={`/store/${slug}`} className={`block text-3xl font-light tracking-[0.08em] ${theme.headlineFont}`} style={{ fontFamily: theme.headlineFontFamily }}>
              {store?.store_name ?? "Revolve"}
            </Link>
          </div>
          <nav className="flex items-center gap-2 text-[9px] font-black uppercase tracking-[0.26em]">
            <Link to={`/store/${slug}/products`} className="rounded-full border border-slate-300 px-3 py-2">Shop</Link>
            <Link to={`/store/${slug}/cart`} className="rounded-full border border-slate-300 px-3 py-2">Cart</Link>
          </nav>
        </header>
        <div className="space-y-5 p-4 sm:p-5">{children}</div>
      </main>
    </div>
  );
}

export function RevolveProductCard({ product }: { product: any }) {
  const { slug, theme } = useRevolveStorefront();
  return (
    <article className="overflow-hidden rounded-[24px] border border-slate-200 bg-white shadow-[0_14px_32px_-22px_rgba(15,23,42,0.22)]">
      <Link to={`/store/${slug}/product/${product.id}`} className="block">
        <div className="aspect-[4/5] overflow-hidden">
          <img src={product.images?.[0] ?? ""} alt={product.title} className="h-full w-full object-cover" />
        </div>
        <div className="space-y-2 p-5">
          <div className="text-[9px] font-black uppercase tracking-[0.3em]" style={{ color: theme.muted }}>
            {(product as any).category ?? "Collection"}
          </div>
          <h3 className={`text-2xl font-light tracking-[0.04em] ${theme.headlineFont}`} style={{ fontFamily: theme.headlineFontFamily }}>
            {product.title}
          </h3>
          <p className="text-sm leading-8" style={{ color: theme.muted }}>
            {product.description ?? ""}
          </p>
          <div className="flex items-center justify-between">
            <div className="text-base font-mono font-bold" style={{ color: theme.accent }}>
              {formatCurrency(Number(product.price ?? 0))}
            </div>
            <button
              type="button"
              className="rounded-full bg-slate-900 px-4 py-2 text-[9px] font-black uppercase tracking-[0.24em] text-white"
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
              Save
            </button>
          </div>
        </div>
      </Link>
    </article>
  );
}

export function RevolveProductGrid({ products }: { products: any[] }) {
  return <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{products.map((product) => <RevolveProductCard key={product.id} product={product} />)}</div>;
}
