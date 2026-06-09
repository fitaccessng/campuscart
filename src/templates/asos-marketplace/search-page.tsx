import { useMemo, useState } from "react";

import { AsosProductGrid, AsosShell, useAsosStorefront } from "./shared";

export function SearchPage() {
  const { products } = useAsosStorefront();
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => products.filter((product) => `${product.title} ${product.description ?? ""}`.toLowerCase().includes(query.toLowerCase())), [products, query]);
  return (
    <AsosShell>
      <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search products" className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none" />
      <AsosProductGrid products={filtered} />
    </AsosShell>
  );
}

export default SearchPage;
