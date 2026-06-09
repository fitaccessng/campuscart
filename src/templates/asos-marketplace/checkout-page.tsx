import { Link } from "react-router-dom";

import { AsosShell, useAsosStorefront } from "./shared";
import { formatCurrency } from "@/data/mvp";

export function CheckoutPage() {
  const { store, cart, slug, theme } = useAsosStorefront();
  return (
    <AsosShell>
      <div className="grid gap-4 lg:grid-cols-[1fr_0.8fr]">
        <div className="rounded-3xl border border-slate-200 bg-white p-5">
          <div className="text-[9px] font-black uppercase tracking-[0.3em]" style={{ color: theme.muted }}>Payment modes</div>
          <div className="mt-3 grid gap-3 sm:grid-cols-3">
            <button className="rounded-2xl border border-slate-200 px-4 py-3 text-sm font-black">Card</button>
            <button className="rounded-2xl border border-slate-200 px-4 py-3 text-sm font-black">Transfer</button>
            <button className="rounded-2xl border border-slate-200 px-4 py-3 text-sm font-black">WhatsApp</button>
          </div>
          <div className="mt-4 text-sm leading-7" style={{ color: theme.muted }}>
            {store?.whatsapp_number ? `Chat handoff available on ${store.whatsapp_number}.` : "Payment methods come from the vendor account."}
          </div>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-5">
          <div className="text-[9px] font-black uppercase tracking-[0.3em]" style={{ color: theme.muted }}>Summary</div>
          <div className="mt-3 space-y-2">
            {cart.map((item) => <div key={item.productId} className="flex items-center justify-between text-sm"><span>{item.title}</span><span>{formatCurrency(item.price * item.quantity)}</span></div>)}
          </div>
          <div className="mt-4 border-t border-slate-200 pt-4 text-xl font-black font-mono" style={{ color: theme.accent }}>{formatCurrency(cart.reduce((sum, item) => sum + item.price * item.quantity, 0))}</div>
          <Link to={`/store/${slug}/account?tab=login`} className="mt-4 inline-flex rounded-full bg-slate-900 px-5 py-3 text-[10px] font-black uppercase tracking-[0.2em] text-white">Pay now</Link>
        </div>
      </div>
    </AsosShell>
  );
}

export default CheckoutPage;
