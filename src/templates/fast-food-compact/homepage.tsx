import { Link } from "react-router-dom";

import { formatCurrency } from "@/data/mvp";

import { FastFoodGrid, FastFoodShell, useFastFoodStorefront } from "./shared";

export function Homepage() {
  const { store, products, slug, theme } = useFastFoodStorefront();
  const featured = products.slice(0, 6);
  return (
    <FastFoodShell>
      <section className="grid gap-5 lg:grid-cols-[1fr_0.9fr]">
        <div className="space-y-4 rounded-[28px] border border-orange-100 bg-gradient-to-br from-white to-orange-50 p-6">
          <div className="text-[9px] font-black uppercase tracking-[0.32em]" style={{ color: theme.muted }}>Quick bites</div>
          <h1 className={`max-w-2xl text-5xl font-black tracking-[0.02em] ${theme.headlineFont}`} style={{ fontFamily: theme.headlineFontFamily }}>
            {store?.store_name ?? "Fast Food Compact"}
          </h1>
          <p className="max-w-xl text-sm leading-8" style={{ color: theme.muted }}>
            {store?.description ?? "A fast, compact storefront for ordering without friction."}
          </p>
          <div className="flex flex-wrap gap-3">
            <Link to={`/store/${slug}/products`} className="rounded-full bg-orange-600 px-5 py-3 text-[10px] font-black uppercase tracking-[0.24em] text-white">Open menu</Link>
            <Link to={`/store/${slug}/cart`} className="rounded-full border border-orange-200 px-5 py-3 text-[10px] font-black uppercase tracking-[0.24em]">Cart</Link>
          </div>
          <div className="text-sm font-black" style={{ color: theme.accent }}>{formatCurrency(products.reduce((sum, product) => sum + Number(product.price ?? 0), 0))}</div>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {featured.map((product, index) => (
            <article key={product.id ?? index} className={`overflow-hidden rounded-[26px] border ${index === 0 ? "sm:col-span-2" : ""}`} style={{ borderColor: theme.border, backgroundColor: theme.surface }}>
              <div className={index === 0 ? "aspect-[16/10]" : "aspect-[5/4]"}>
                <img src={product.images?.[0] ?? ""} alt={product.title} className="h-full w-full object-cover" />
              </div>
              <div className="space-y-2 p-4">
                <div className="text-[9px] font-black uppercase tracking-[0.3em]" style={{ color: theme.muted }}>{(product as any).category ?? "Item"}</div>
                <div className={`text-xl font-black ${theme.headlineFont}`} style={{ fontFamily: theme.headlineFontFamily }}>{product.title}</div>
                <div className="text-sm font-black" style={{ color: theme.accent }}>{formatCurrency(Number(product.price ?? 0))}</div>
              </div>
            </article>
          ))}
        </div>
      </section>
      <div className="pt-4">
        <FastFoodGrid products={products.slice(0, 4)} />
      </div>
    </FastFoodShell>
  );
}

export default Homepage;
