import { Link } from "react-router-dom";

import { formatCurrency } from "@/data/mvp";

import { FastFoodShell, useFastFoodStorefront } from "./shared";

export function CheckoutPage() {
  const { store, cart, slug, theme } = useFastFoodStorefront();
  return (
    <FastFoodShell>
      <div className="grid gap-4 lg:grid-cols-[1fr_0.8fr]">
        <div className="rounded-[24px] border border-orange-100 bg-white p-5">
          <div className="text-[9px] font-black uppercase tracking-[0.3em]" style={{ color: theme.muted }}>Checkout flow</div>
          <p className="mt-3 text-sm leading-8" style={{ color: theme.muted }}>
            {store?.whatsapp_number ? `WhatsApp handoff available on ${store.whatsapp_number}.` : "Payment details come from the vendor profile."}
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <button className="rounded-2xl border border-orange-200 px-4 py-3 text-sm font-black">Card</button>
            <button className="rounded-2xl border border-orange-200 px-4 py-3 text-sm font-black">Transfer</button>
            <button className="rounded-2xl border border-orange-200 px-4 py-3 text-sm font-black">Chat</button>
          </div>
        </div>
        <div className="rounded-[24px] border border-orange-100 bg-white p-5">
          <div className="text-[9px] font-black uppercase tracking-[0.3em]" style={{ color: theme.muted }}>Summary</div>
          <div className="mt-3 space-y-2">
            {cart.map((item) => <div key={item.productId} className="flex items-center justify-between text-sm"><span>{item.title}</span><span>{formatCurrency(item.price * item.quantity)}</span></div>)}
          </div>
          <div className="mt-4 border-t border-orange-100 pt-4 text-2xl font-black" style={{ color: theme.accent }}>{formatCurrency(cart.reduce((sum, item) => sum + item.price * item.quantity, 0))}</div>
          <Link to={`/store/${slug}/account?tab=login`} className="mt-4 inline-flex rounded-full bg-orange-600 px-5 py-3 text-[10px] font-black uppercase tracking-[0.2em] text-white">Pay now</Link>
        </div>
      </div>
    </FastFoodShell>
  );
}

export default CheckoutPage;
