import { useMemo, useState } from "react";

import { InstagramGrid, InstagramShell, useInstagramStorefront } from "./shared";

export function SearchPage() {
  const { products } = useInstagramStorefront();
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => products.filter((product) => `${product.title} ${product.description ?? ""}`.toLowerCase().includes(query.toLowerCase())), [products, query]);
  return (
    <InstagramShell>
      <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search the feed" className="w-full rounded-[24px] border border-gray-200 px-4 py-3 text-sm outline-none" />
      <InstagramGrid products={filtered} />
    </InstagramShell>
  );
}

export default SearchPage;
