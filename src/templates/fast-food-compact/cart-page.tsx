import { Link } from "react-router-dom";

import { formatCurrency } from "@/data/mvp";
import { removeFromCart, updateCartQuantity } from "@/lib/cart";

import { FastFoodShell, useFastFoodStorefront } from "./shared";

export function CartPage() {
  const { cart, slug, theme } = useFastFoodStorefront();
  return (
    <FastFoodShell>
      <div className="grid gap-4 lg:grid-cols-[1fr_0.8fr]">
        <div className="space-y-3">
          {cart.length ? cart.map((item) => (
            <article key={item.productId} className="rounded-[24px] border border-orange-100 bg-white p-4">
              <div className="flex gap-3">
                <div className="h-20 w-20 overflow-hidden rounded-2xl bg-orange-50"><img src={item.imageUrl ?? item.image ?? ""} alt={item.title} className="h-full w-full object-cover" /></div>
                <div className="flex-1">
                  <div className="text-sm font-black">{item.title}</div>
                  <div className="text-sm font-black" style={{ color: theme.accent }}>{formatCurrency(item.price)}</div>
                  <div className="mt-3 flex items-center gap-2">
                    <button type="button" onClick={() => updateCartQuantity(item.productId, Math.max(1, item.quantity - 1), slug)} className="rounded-full border border-orange-200 px-3 py-2 text-[9px] font-black uppercase">-</button>
                    <span className="text-sm font-black">{item.quantity}</span>
                    <button type="button" onClick={() => updateCartQuantity(item.productId, item.quantity + 1, slug)} className="rounded-full border border-orange-200 px-3 py-2 text-[9px] font-black uppercase">+</button>
                    <button type="button" onClick={() => removeFromCart(item.productId, slug)} className="rounded-full border border-orange-200 px-3 py-2 text-[9px] font-black uppercase">Remove</button>
                  </div>
                </div>
              </div>
            </article>
          )) : <div className="rounded-[24px] border border-orange-100 bg-white p-6">Cart is empty.</div>}
        </div>
        <aside className="rounded-[24px] border border-orange-100 bg-white p-5">
          <div className="text-[9px] font-black uppercase tracking-[0.3em]" style={{ color: theme.muted }}>Total</div>
          <div className="mt-2 text-2xl font-black" style={{ color: theme.accent }}>{formatCurrency(cart.reduce((sum, item) => sum + item.price * item.quantity, 0))}</div>
          <Link to={`/store/${slug}/checkout`} className="mt-4 inline-flex rounded-full bg-orange-600 px-5 py-3 text-[10px] font-black uppercase tracking-[0.2em] text-white">Proceed</Link>
        </aside>
      </div>
    </FastFoodShell>
  );
}

export default CartPage;
