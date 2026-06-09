import { formatCurrency } from "@/data/mvp";

import { FastFoodShell, useFastFoodStorefront } from "./shared";

export function OrdersPage() {
  const { orders, theme } = useFastFoodStorefront();
  return (
    <FastFoodShell>
      {orders.length ? orders.map((order) => <article key={order.id} className="rounded-[24px] border border-orange-100 bg-white p-4"><div className="flex items-center justify-between"><div className="text-sm uppercase tracking-[0.2em]">{order.status}</div><div className="font-black" style={{ color: theme.accent }}>{formatCurrency(order.total_amount)}</div></div></article>) : <div className="rounded-[24px] border border-orange-100 bg-white p-6">No orders yet.</div>}
    </FastFoodShell>
  );
}

export default OrdersPage;
