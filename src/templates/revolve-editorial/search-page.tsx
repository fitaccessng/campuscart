import { useMemo, useState } from "react";

import { RevolveProductGrid, RevolveShell, useRevolveStorefront } from "./shared";

export function SearchPage() {
  const { products } = useRevolveStorefront();
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => products.filter((product) => `${product.title} ${product.description ?? ""}`.toLowerCase().includes(query.toLowerCase())), [products, query]);
  return (
    <RevolveShell>
      <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search the edit" className="w-full rounded-[28px] border border-slate-200 bg-white px-4 py-3 text-sm outline-none" />
      <RevolveProductGrid products={filtered} />
    </RevolveShell>
  );
}

export default SearchPage;
