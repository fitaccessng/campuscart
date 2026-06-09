import { formatCurrency } from "@/data/mvp";

import { RevolveShell, useRevolveStorefront } from "./shared";

export function OrdersPage() {
  const { orders, theme } = useRevolveStorefront();
  return (
    <RevolveShell>
      {orders.length ? orders.map((order) => <article key={order.id} className="rounded-[28px] border border-slate-200 bg-white p-4"><div className="flex items-center justify-between"><div className="text-sm uppercase tracking-[0.2em]">{order.status}</div><div className="font-mono" style={{ color: theme.accent }}>{formatCurrency(order.total_amount)}</div></div></article>) : <div className="rounded-[28px] border border-slate-200 bg-white p-6">No orders yet.</div>}
    </RevolveShell>
  );
}

export default OrdersPage;
