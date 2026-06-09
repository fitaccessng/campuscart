import { useMemo, useState } from "react";

import { InstagramGrid, InstagramShell, useInstagramStorefront } from "./shared";

export function ProductListPage() {
  const { products, theme } = useInstagramStorefront();
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => products.filter((product) => `${product.title} ${product.description ?? ""}`.toLowerCase().includes(query.toLowerCase())), [products, query]);
  return (
    <InstagramShell>
      <div className="rounded-[24px] border border-gray-100 bg-white p-4">
        <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search the feed" className="w-full rounded-2xl border border-gray-200 px-4 py-3 text-sm outline-none" />
      </div>
      <InstagramGrid products={filtered} />
    </InstagramShell>
  );
}

export default ProductListPage;
