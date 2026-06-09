import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";

import { api } from "@/api/client";
import { EmptyState, ErrorState, LoadingState } from "@/components";
import { formatCurrency } from "@/data/mvp";

type PublicOrder = {
  id: string;
  status: string;
  total_amount: number;
  customer_note?: string | null;
  created_at: string;
  items: Array<{
    id: string;
    product_id: string;
    quantity: number;
    unit_price: number;
  }>;
};

const steps = ["pending", "confirmed", "shipped", "completed"];

export default function TrackOrderPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [orderId, setOrderId] = useState(searchParams.get("orderId") ?? "");
  const [order, setOrder] = useState<PublicOrder | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const currentIndex = useMemo(() => steps.indexOf(order?.status ?? "pending"), [order?.status]);

  const lookup = async () => {
    if (!orderId.trim()) {
      setError("Enter your order ID to track it.");
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const response = await api.get<PublicOrder>(`/orders/public/${orderId.trim()}`);
      setOrder(response.data);
      setSearchParams({ orderId: orderId.trim() });
    } catch (lookupError) {
      setOrder(null);
      setError(lookupError instanceof Error ? lookupError.message : "Unable to load the order.");
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingState message="Looking up your order..." />;

  return (
    <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
      <section className="panel space-y-4">
        <p className="section-kicker">Track order</p>
        <h1 className="section-title">Customer order tracking</h1>
        <p className="section-copy">Enter the order ID from your confirmation message to check live status updates.</p>

        <div className="space-y-2">
          <label className="field-label">Order ID</label>
          <input
            className="input-field"
            value={orderId}
            onChange={(event) => setOrderId(event.target.value)}
            placeholder="Paste your order ID here"
          />
        </div>

        <div className="flex flex-wrap gap-3">
          <button type="button" className="primary-button" onClick={lookup}>
            Track order
          </button>
          <Link to="/search" className="secondary-button">
            Browse store
          </Link>
        </div>

        {error ? <ErrorState message={error} /> : null}
      </section>

      <aside className="panel space-y-4">
        {order ? (
          <>
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="section-kicker">Tracking result</p>
                <h2 className="section-title">Order #{order.id.slice(-6)}</h2>
              </div>
              <span className="chip">{order.status}</span>
            </div>
            <div className="rounded-[24px] border border-black/5 bg-white/80 p-4">
              <div className="text-xs uppercase tracking-[0.24em] text-black/45">Total</div>
              <div className="mt-2 text-3xl font-semibold">{formatCurrency(order.total_amount)}</div>
            </div>
            <div className="space-y-3">
              {steps.map((step, index) => (
                <div key={step} className={`rounded-[22px] border px-4 py-3 text-sm font-semibold ${index <= currentIndex ? "border-black/10 bg-black/5" : "border-black/5 bg-white/70"}`}>
                  {index + 1}. {step}
                </div>
              ))}
            </div>
            <div className="rounded-[24px] bg-[#f7f4ef] p-4 text-sm leading-7 text-black/75">
              {order.customer_note ? order.customer_note : "No customer note on this order."}
            </div>
          </>
        ) : (
          <EmptyState title="No order loaded" description="Track your order by entering the ID above." />
        )}
      </aside>
    </div>
  );
}
