import { AsosShell, useAsosStorefront } from "./shared";
import { formatCurrency } from "@/data/mvp";

export function OrdersPage() {
  const { orders, theme } = useAsosStorefront();
  return (
    <AsosShell>
      {orders.length ? orders.map((order) => <article key={order.id} className="rounded-3xl border border-slate-200 bg-white p-4"><div className="flex items-center justify-between"><div className="text-sm uppercase tracking-[0.2em]">{order.status}</div><div className="font-mono" style={{ color: theme.accent }}>{formatCurrency(order.total_amount)}</div></div></article>) : <div className="rounded-3xl border border-slate-200 bg-white p-6">No orders yet.</div>}
    </AsosShell>
  );
}

export default OrdersPage;
