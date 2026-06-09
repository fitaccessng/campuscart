import { Link } from "react-router-dom";

import { AsosProductGrid, AsosShell, useAsosStorefront } from "./shared";

export function Homepage() {
  const { store, products, slug, theme } = useAsosStorefront();
  const featured = products.slice(0, 8);
  return (
    <AsosShell>
      <section className="grid gap-5 lg:grid-cols-[320px_1fr]">
        <aside className="space-y-4 rounded-3xl border border-slate-200 bg-white p-5">
          <div className="text-[9px] font-black uppercase tracking-[0.3em]" style={{ color: theme.muted }}>Filter rail</div>
          <div className={`text-3xl font-black ${theme.headlineFont}`} style={{ fontFamily: theme.headlineFontFamily }}>{store?.store_name ?? "ASOS Marketplace"}</div>
          <p className="text-sm leading-7" style={{ color: theme.muted }}>{store?.description ?? "Dense marketplace UX with a fast browsing lane and strong catalog scanning."}</p>
          <div className="flex flex-wrap gap-2">
            <Link to={`/store/${slug}/products`} className="rounded-full bg-slate-900 px-4 py-3 text-[10px] font-black uppercase tracking-[0.2em] text-white">Browse</Link>
            <Link to={`/store/${slug}/wishlist`} className="rounded-full border border-slate-200 px-4 py-3 text-[10px] font-black uppercase tracking-[0.2em]">Wishlist</Link>
          </div>
        </aside>
        <AsosProductGrid products={featured} />
      </section>
    </AsosShell>
  );
}

export default Homepage;
