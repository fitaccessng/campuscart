import { useState } from "react";

import { AsosProductGrid, AsosShell, useAsosStorefront } from "./shared";

export function CategoryPage() {
  const { categories, products, theme } = useAsosStorefront();
  const [selected, setSelected] = useState("All");
  const visible = selected === "All" ? products : products.filter((product) => (product as any).category === selected);
  return (
    <AsosShell>
      <div className="sticky top-[76px] z-10 rounded-3xl border border-slate-200 bg-white p-4">
        <div className="flex flex-wrap gap-2">
          {["All", ...categories].map((category) => (
            <button key={category} type="button" onClick={() => setSelected(category)} className="rounded-full border px-3 py-2 text-[10px] font-black uppercase tracking-[0.2em]" style={{ borderColor: selected === category ? theme.accent : theme.border, color: selected === category ? theme.accent : theme.muted }}>
              {category}
            </button>
          ))}
        </div>
      </div>
      <AsosProductGrid products={visible} />
    </AsosShell>
  );
}

export default CategoryPage;
