import { Link, useNavigate } from "react-router-dom";

import { EmptyState, ErrorState, LoadingState } from "@/components";
import { useOrders } from "@/features/orders/hooks";
import { useMe } from "@/features/auth/hooks";
import { useAuthStore } from "@/store/auth";
import { formatCurrency } from "@/data/mvp";

export default function ProfilePage() {
  const navigate = useNavigate();
  const { data: me, isLoading, isError } = useMe();
  const { data: orders } = useOrders();
  const clearAuth = useAuthStore((state) => state.clear);

  const totalSpent = (orders ?? []).reduce((sum, order) => sum + Number(order.total_amount), 0);
  const latestOrder = [...(orders ?? [])].sort(
    (left, right) => new Date(right.created_at ?? 0).getTime() - new Date(left.created_at ?? 0).getTime(),
  )[0];

  if (isLoading) return <LoadingState message="Loading your profile..." />;
  if (isError) return <ErrorState message="Unable to load your profile." />;
  if (!me) return <EmptyState title="Profile unavailable" description="Your account session could not be loaded." />;

  return (
    <div className="space-y-6">
      <section className="panel space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <Link to="/" className="secondary-button h-12 w-12 p-0" aria-label="Go back to home">
              <span className="material-symbols-outlined">arrow_back</span>
            </Link>
            <div>
              <p className="section-kicker">Profile</p>
              <h1 className="section-title">{me.full_name}</h1>
              <p className="section-copy">Your account details, contact info, and recent purchasing activity.</p>
            </div>
          </div>
          <span className="chip">{me.role}</span>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <div className="metric-card">
            <div className="text-xs uppercase tracking-[0.24em] text-black/45">Email</div>
            <div className="mt-2 text-sm font-semibold">{me.email ?? "Not set"}</div>
          </div>
          <div className="metric-card">
            <div className="text-xs uppercase tracking-[0.24em] text-black/45">Phone</div>
            <div className="mt-2 text-sm font-semibold">{me.phone ?? "Not set"}</div>
          </div>
          <div className="metric-card">
            <div className="text-xs uppercase tracking-[0.24em] text-black/45">Orders</div>
            <div className="mt-2 text-3xl font-semibold">{orders?.length ?? 0}</div>
          </div>
          <div className="metric-card">
            <div className="text-xs uppercase tracking-[0.24em] text-black/45">Spent</div>
            <div className="mt-2 text-3xl font-semibold">{formatCurrency(totalSpent)}</div>
          </div>
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="panel space-y-4">
          <p className="section-kicker">Quick actions</p>
          <h2 className="section-title">Stay in control</h2>
          <div className="grid gap-3">
            <Link to="/account/orders" className="primary-button">
              View orders
            </Link>
            <Link to="/account/settings" className="secondary-button">
              Open settings
            </Link>
            <button
              type="button"
              className="secondary-button"
              onClick={() => {
                clearAuth();
                navigate("/login");
              }}
            >
              Log out
            </button>
          </div>
        </div>

        <div className="panel space-y-4">
          <p className="section-kicker">Latest activity</p>
          <h2 className="section-title">Recent order</h2>
          {latestOrder ? (
            <div className="rounded-[24px] border border-black/5 bg-white/80 p-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="text-xs uppercase tracking-[0.24em] text-black/45">Order #{latestOrder.id.slice(-6)}</div>
                  <div className="mt-2 text-2xl font-semibold">{formatCurrency(latestOrder.total_amount)}</div>
                  <div className="mt-1 text-sm text-black/55">{new Date(latestOrder.created_at ?? Date.now()).toLocaleString()}</div>
                </div>
                <span className="chip">{latestOrder.status}</span>
              </div>
            </div>
          ) : (
            <EmptyState
              title="No orders yet"
              description="Start shopping to build your order history."
              action={{ label: "Browse stores", to: "/" }}
            />
          )}
        </div>
      </section>
    </div>
  );
}
