import { useMemo, useState } from "react";

import { AsosProductGrid, AsosShell, useAsosStorefront } from "./shared";

export function ProductListPage() {
  const { products, theme } = useAsosStorefront();
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState<"latest" | "price">("latest");
  const visible = useMemo(() => {
    const list = products.filter((product) => `${product.title} ${product.description ?? ""}`.toLowerCase().includes(query.toLowerCase()));
    return sortBy === "price" ? [...list].sort((a, b) => Number(a.price ?? 0) - Number(b.price ?? 0)) : list;
  }, [products, query, sortBy]);
  return (
    <AsosShell>
      <div className="grid gap-3 rounded-3xl border border-slate-200 bg-white p-4 md:grid-cols-[1fr_auto_auto]">
        <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search products" className="rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none" />
        <button type="button" className="rounded-2xl border border-slate-200 px-4 py-3 text-sm font-black" onClick={() => setSortBy("latest")} style={{ backgroundColor: sortBy === "latest" ? `${theme.accent}10` : theme.surface }}>Latest</button>
        <button type="button" className="rounded-2xl border border-slate-200 px-4 py-3 text-sm font-black" onClick={() => setSortBy("price")} style={{ backgroundColor: sortBy === "price" ? `${theme.accent}10` : theme.surface }}>Price</button>
      </div>
      <AsosProductGrid products={visible} />
    </AsosShell>
  );
}

export default ProductListPage;
