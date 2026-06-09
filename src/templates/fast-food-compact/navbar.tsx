import { Link } from "react-router-dom";

import { FastFoodShell, useFastFoodStorefront } from "./shared";

export function Navbar() {
  const { store, cart, slug, theme } = useFastFoodStorefront();
  return (
    <FastFoodShell>
      <div className="flex items-center justify-between gap-4">
        <div>
          <div className="text-[9px] font-black uppercase tracking-[0.28em]" style={{ color: theme.muted }}>Kitchen</div>
          <div className={`text-lg font-black ${theme.headlineFont}`} style={{ fontFamily: theme.headlineFontFamily }}>{store?.store_name ?? "Fast Food Compact"}</div>
        </div>
        <div className="flex items-center gap-2">
          <span className="rounded-full border border-orange-200 px-3 py-2 text-[10px] font-black uppercase tracking-[0.2em]">{cart.length} items</span>
          <Link to={`/store/${slug}/checkout`} className="rounded-full bg-orange-600 px-3 py-2 text-[10px] font-black uppercase tracking-[0.2em] text-white">Checkout</Link>
        </div>
      </div>
    </FastFoodShell>
  );
}

export default Navbar;
