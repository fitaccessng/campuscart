import { Link } from "react-router-dom";

import { InstagramShell, useInstagramStorefront } from "./shared";

export function Navbar() {
  const { store, cart, slug, theme } = useInstagramStorefront();
  return (
    <InstagramShell>
      <div className="flex items-center justify-between gap-4">
        <div>
          <div className="text-[9px] font-black uppercase tracking-[0.28em]" style={{ color: theme.muted }}>Profile</div>
          <div className={`text-lg font-black ${theme.headlineFont}`} style={{ fontFamily: theme.headlineFontFamily }}>{store?.store_name ?? "Instagram Feed"}</div>
        </div>
        <div className="flex items-center gap-2">
          <span className="rounded-full border border-gray-200 px-3 py-2 text-[10px] font-black uppercase tracking-[0.2em]">{cart.length} items</span>
          <Link to={`/store/${slug}/checkout`} className="rounded-full bg-pink-600 px-3 py-2 text-[10px] font-black uppercase tracking-[0.2em] text-white">Checkout</Link>
        </div>
      </div>
    </InstagramShell>
  );
}

export default Navbar;
