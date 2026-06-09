import { Link } from "react-router-dom";

import { formatCurrency } from "@/data/mvp";

import { RevolveProductGrid, RevolveShell, useRevolveStorefront } from "./shared";

export function Homepage() {
  const { store, products, slug, theme } = useRevolveStorefront();
  const featured = products.slice(0, 5);
  return (
    <RevolveShell>
      <section className="grid gap-5 lg:grid-cols-[1fr_0.9fr]">
        <div className="space-y-4 rounded-[28px] border border-slate-200 bg-[#faf6f2] p-6">
          <div className="text-[9px] font-black uppercase tracking-[0.34em]" style={{ color: theme.muted }}>Campaign narrative</div>
          <h1 className={`max-w-2xl text-5xl font-light tracking-[0.06em] ${theme.headlineFont}`} style={{ fontFamily: theme.headlineFontFamily }}>
            {store?.store_name ?? "Editorial commerce"}
          </h1>
          <p className="max-w-xl text-sm leading-8" style={{ color: theme.muted }}>
            {store?.description ?? "An editorial storefront that slows the scroll and gives each product room to breathe."}
          </p>
          <div className="flex flex-wrap gap-3">
            <Link to={`/store/${slug}/products`} className="rounded-full bg-slate-900 px-5 py-3 text-[10px] font-black uppercase tracking-[0.24em] text-white">Read the edit</Link>
            <Link to={`/store/${slug}/wishlist`} className="rounded-full border border-slate-200 px-5 py-3 text-[10px] font-black uppercase tracking-[0.24em]">Wishlist</Link>
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {featured.map((product, index) => (
            <article key={product.id} className={`overflow-hidden rounded-[24px] border ${index === 0 ? "sm:col-span-2" : ""}`} style={{ borderColor: theme.border, backgroundColor: theme.surface }}>
              <div className={index === 0 ? "aspect-[16/10]" : "aspect-[4/5]"}>
                <img src={product.images?.[0] ?? ""} alt={product.title} className="h-full w-full object-cover" />
              </div>
              <div className="space-y-2 p-4">
                <div className="text-[9px] font-black uppercase tracking-[0.3em]" style={{ color: theme.muted }}>{(product as any).category ?? "Collection"}</div>
                <div className={`text-xl font-light tracking-[0.04em] ${theme.headlineFont}`} style={{ fontFamily: theme.headlineFontFamily }}>{product.title}</div>
                <div className="text-sm font-mono" style={{ color: theme.accent }}>{formatCurrency(Number(product.price ?? 0))}</div>
              </div>
            </article>
          ))}
        </div>
      </section>
      <div className="pt-4">
        <RevolveProductGrid products={products.slice(0, 4)} />
      </div>
    </RevolveShell>
  );
}

export default Homepage;
