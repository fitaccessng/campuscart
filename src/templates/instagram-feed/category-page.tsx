import { useState } from "react";

import { InstagramGrid, InstagramShell, useInstagramStorefront } from "./shared";

export function CategoryPage() {
  const { categories, products, theme } = useInstagramStorefront();
  const [selected, setSelected] = useState("All");
  const visible = selected === "All" ? products : products.filter((product) => (product as any).category === selected);
  return (
    <InstagramShell>
      <div className="flex flex-wrap gap-2 rounded-[24px] border border-gray-100 bg-white p-4">
        {["All", ...categories].map((category) => (
          <button key={category} type="button" onClick={() => setSelected(category)} className="rounded-full border px-3 py-2 text-[10px] font-black uppercase tracking-[0.2em]" style={{ borderColor: selected === category ? theme.accent : theme.border, color: selected === category ? theme.accent : theme.muted }}>
            {category}
          </button>
        ))}
      </div>
      <InstagramGrid products={visible} />
    </InstagramShell>
  );
}

export default CategoryPage;
