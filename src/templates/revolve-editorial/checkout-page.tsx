import { Link } from "react-router-dom";

import { formatCurrency } from "@/data/mvp";

import { RevolveShell, useRevolveStorefront } from "./shared";

export function CheckoutPage() {
  const { store, cart, theme, slug } = useRevolveStorefront();
  return (
    <RevolveShell>
      <div className="grid gap-4 lg:grid-cols-[1fr_0.85fr]">
        <div className="rounded-[28px] border border-slate-200 bg-white p-5">
          <div className="text-[9px] font-black uppercase tracking-[0.3em]" style={{ color: theme.muted }}>Checkout narrative</div>
          <div className="mt-3 text-sm leading-8" style={{ color: theme.muted }}>
            {store?.whatsapp_number ? `WhatsApp handoff available on ${store.whatsapp_number}.` : "Payment settings are controlled by the vendor account."}
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <button className="rounded-2xl border border-slate-200 px-4 py-3 text-sm font-black">Card checkout</button>
            <button className="rounded-2xl border border-slate-200 px-4 py-3 text-sm font-black">Bank transfer</button>
          </div>
        </div>
        <div className="rounded-[28px] border border-slate-200 bg-white p-5">
          <div className="text-[9px] font-black uppercase tracking-[0.3em]" style={{ color: theme.muted }}>Summary</div>
          <div className="mt-3 space-y-2">
            {cart.map((item) => <div key={item.productId} className="flex items-center justify-between text-sm"><span>{item.title}</span><span>{formatCurrency(item.price * item.quantity)}</span></div>)}
          </div>
          <div className="mt-4 border-t border-slate-200 pt-4 text-2xl font-mono" style={{ color: theme.accent }}>{formatCurrency(cart.reduce((sum, item) => sum + item.price * item.quantity, 0))}</div>
          <Link to={`/store/${slug}/account?tab=login`} className="mt-4 inline-flex rounded-full bg-slate-900 px-5 py-3 text-[10px] font-black uppercase tracking-[0.24em] text-white">Pay now</Link>
        </div>
      </div>
    </RevolveShell>
  );
}

export default CheckoutPage;
