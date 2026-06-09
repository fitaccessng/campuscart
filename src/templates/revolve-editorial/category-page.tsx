import { useState } from "react";

import { RevolveProductGrid, RevolveShell, useRevolveStorefront } from "./shared";

export function CategoryPage() {
  const { categories, products, theme } = useRevolveStorefront();
  const [selected, setSelected] = useState("All");
  const visible = selected === "All" ? products : products.filter((product) => (product as any).category === selected);
  return (
    <RevolveShell>
      <div className="flex flex-wrap gap-2 rounded-[28px] border border-slate-200 bg-white p-4">
        {["All", ...categories].map((category) => (
          <button key={category} type="button" onClick={() => setSelected(category)} className="rounded-full border px-3 py-2 text-[10px] font-black uppercase tracking-[0.2em]" style={{ borderColor: selected === category ? theme.accent : theme.border, color: selected === category ? theme.accent : theme.muted }}>
            {category}
          </button>
        ))}
      </div>
      <RevolveProductGrid products={visible} />
    </RevolveShell>
  );
}

export default CategoryPage;
