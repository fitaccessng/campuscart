import { useState } from "react";

import { FastFoodGrid, FastFoodShell, useFastFoodStorefront } from "./shared";

export function CategoryPage() {
  const { categories, products, theme } = useFastFoodStorefront();
  const [selected, setSelected] = useState("All");
  const visible = selected === "All" ? products : products.filter((product) => (product as any).category === selected);
  return (
    <FastFoodShell>
      <div className="flex flex-wrap gap-2 rounded-[24px] border border-orange-100 bg-white p-4">
        {["All", ...categories].map((category) => (
          <button key={category} type="button" onClick={() => setSelected(category)} className="rounded-full border px-3 py-2 text-[10px] font-black uppercase tracking-[0.2em]" style={{ borderColor: selected === category ? theme.accent : theme.border, color: selected === category ? theme.accent : theme.muted }}>
            {category}
          </button>
        ))}
      </div>
      <FastFoodGrid products={visible} />
    </FastFoodShell>
  );
}

export default CategoryPage;
