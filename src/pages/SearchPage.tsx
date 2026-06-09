import { useMemo, useState } from "react";
import { Link } from "react-router-dom";

import { useProducts } from "@/features/products/hooks";
import { formatCurrency } from "../data/mvp";
import { EmptyState } from "@/components";

type SearchProduct = {
  id: string;
  name: string;
  description: string;
  category: string;
  tags: string[];
  status: string;
  price: number;
  imageLabel: string;
};

export function SearchPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const { data: liveProducts } = useProducts(query || undefined);

  const categories = useMemo(() => {
    const values = new Set<string>(["All"]);
    (liveProducts ?? []).forEach((product) => values.add(product.status));
    return Array.from(values);
  }, [liveProducts]);

  const products: SearchProduct[] = (liveProducts ?? []).map((product) => ({
    id: product.id,
    name: product.title,
    description: product.description ?? "",
    category: product.status,
    tags: [product.status],
    status: product.status,
    price: Number(product.price),
    imageLabel: product.images[0] ?? product.title,
  })).filter((product) => {
    const matchesQuery =
      query.trim().length === 0 ||
      [product.name, product.description, product.category, product.tags.join(" ")].join(" ").toLowerCase().includes(query.toLowerCase());
    const matchesCategory = category === "All" || category === product.category;
    return matchesQuery && matchesCategory;
  });

  return (
    <div className="space-y-6">
      <section className="panel space-y-4">
        <p className="section-kicker">Marketplace classic</p>
        <h1 className="section-title">Search-first discovery with category navigation</h1>
        <p className="section-copy">
          This is the browse layer for broad catalogs. It keeps discovery quick and the WhatsApp order path obvious.
        </p>

        <div className="grid gap-3 md:grid-cols-[1fr_auto]">
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="input-field"
            placeholder="Search by product, tag, or category"
          />
          <Link to="/dashboard/products" className="secondary-button">
            Open storefront
          </Link>
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setCategory(item)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                category === item ? "bg-[#102018] text-white" : "bg-white/85 text-black/65 hover:bg-white"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {products.map((product) => (
          <article key={product.id} className="panel space-y-4">
            <div className="flex h-32 items-end rounded-[24px] bg-[linear-gradient(135deg,rgba(15,127,93,0.15),rgba(15,127,93,0.04))] p-4 text-lg font-semibold">
              {product.imageLabel}
            </div>
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-xs uppercase tracking-[0.24em] text-black/45">{product.category}</div>
                <h2 className="mt-2 text-2xl font-semibold">{product.name}</h2>
              </div>
              <span className="chip">{product.status}</span>
            </div>
            <p className="text-sm leading-6 text-black/65">{product.description}</p>
            <div className="flex items-center justify-between">
              <div className="text-lg font-semibold">{formatCurrency(product.price)}</div>
              <Link to={`/products/${product.id}`} className="primary-button">
                View
              </Link>
            </div>
          </article>
        ))}
        {!products.length ? <EmptyState title="No products found" description="Add products in the dashboard to make them searchable." /> : null}
      </section>
    </div>
  );
}
