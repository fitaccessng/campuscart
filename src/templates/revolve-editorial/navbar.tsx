import { Link } from "react-router-dom";

import { RevolveShell, useRevolveStorefront } from "./shared";

export function Navbar() {
  const { store, cart, slug, theme } = useRevolveStorefront();
  return (
    <RevolveShell>
      <div className="flex items-center justify-between gap-4">
        <div>
          <div className="text-[9px] font-black uppercase tracking-[0.34em]" style={{ color: theme.muted }}>Fashion house</div>
          <div className={`text-lg font-light tracking-[0.08em] ${theme.headlineFont}`} style={{ fontFamily: theme.headlineFontFamily }}>{store?.store_name ?? "Revolve Editorial"}</div>
        </div>
        <div className="flex items-center gap-2">
          <span className="rounded-full border border-slate-200 px-3 py-2 text-[10px] font-black uppercase tracking-[0.2em]">{cart.length} items</span>
          <Link to={`/store/${slug}/checkout`} className="rounded-full bg-slate-900 px-3 py-2 text-[10px] font-black uppercase tracking-[0.2em] text-white">Checkout</Link>
        </div>
      </div>
    </RevolveShell>
  );
}

export default Navbar;
