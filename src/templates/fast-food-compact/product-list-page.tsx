import { useMemo, useState } from "react";

import { FastFoodGrid, FastFoodShell, useFastFoodStorefront } from "./shared";

export function ProductListPage() {
  const { products, theme } = useFastFoodStorefront();
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => products.filter((product) => `${product.title} ${product.description ?? ""}`.toLowerCase().includes(query.toLowerCase())), [products, query]);
  return (
    <FastFoodShell>
      <div className="rounded-[24px] border border-orange-100 bg-white p-4">
        <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search the menu" className="w-full rounded-2xl border border-orange-200 px-4 py-3 text-sm outline-none" />
      </div>
      <FastFoodGrid products={filtered} />
    </FastFoodShell>
  );
}

export default ProductListPage;
