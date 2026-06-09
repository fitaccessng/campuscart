import { NavLink, Outlet, Link } from "react-router-dom";

import { LoadingState } from "@/components";
import { useMe } from "@/features/auth/hooks";

const accountNav = [
  { to: "/account/profile", label: "Profile", icon: "person" },
  { to: "/account/orders", label: "Orders", icon: "receipt_long" },
  { to: "/account/settings", label: "Settings", icon: "settings" },
];

export function AccountLayout() {
  const { data: me, isLoading } = useMe();

  return (
    <div className="space-y-6 pb-28">
      <section className="panel overflow-hidden">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <Link to="/" className="secondary-button h-12 w-12 p-0" aria-label="Back to home">
              <span className="material-symbols-outlined">arrow_back</span>
            </Link>
            <div>
              <p className="section-kicker">Account hub</p>
              <h1 className="section-title">{isLoading ? "Loading account..." : me?.full_name ?? "My account"}</h1>
              <p className="section-copy">
                One place for your profile, saved orders, and checkout preferences.
              </p>
            </div>
          </div>

          <Link to="/search" className="secondary-button">
            Continue shopping
          </Link>
        </div>

        {isLoading ? (
          <div className="mt-6">
            <LoadingState message="Loading account details..." />
          </div>
        ) : (
          <div className="mt-6 grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="metric-card">
              <div className="text-xs uppercase tracking-[0.24em] text-black/45">Signed in as</div>
              <div className="mt-2 text-lg font-semibold">{me?.full_name ?? "Account"}</div>
              <div className="mt-1 text-sm text-black/55">{me?.email ?? me?.phone ?? "No contact details set"}</div>
            </div>

            <div className="rounded-[24px] border border-black/5 bg-white/75 p-2">
              <div className="grid gap-2 sm:grid-cols-3">
                {accountNav.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    className={({ isActive }) =>
                      `flex items-center justify-center gap-2 rounded-[20px] px-4 py-3 text-sm font-semibold transition ${
                        isActive ? "bg-[#102018] text-white" : "bg-white/0 text-black/60 hover:bg-black/5 hover:text-black"
                      }`
                    }
                  >
                    <span className="material-symbols-outlined text-[18px]">{item.icon}</span>
                    <span>{item.label}</span>
                  </NavLink>
                ))}
              </div>
            </div>
          </div>
        )}
      </section>

      <Outlet />
    </div>
  );
}
