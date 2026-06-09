import { useMemo, useState } from "react";

import { RevolveProductGrid, RevolveShell, useRevolveStorefront } from "./shared";

export function ProductListPage() {
  const { products, theme } = useRevolveStorefront();
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => products.filter((product) => `${product.title} ${product.description ?? ""}`.toLowerCase().includes(query.toLowerCase())), [products, query]);
  return (
    <RevolveShell>
      <div className="rounded-[28px] border border-slate-200 bg-white p-4">
        <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search the edit" className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none" />
      </div>
      <RevolveProductGrid products={filtered} />
    </RevolveShell>
  );
}

export default ProductListPage;
