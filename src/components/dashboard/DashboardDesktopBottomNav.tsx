import { NavLink } from "react-router-dom";

const dashboardItems = [
  { to: "/dashboard", label: "Dashboard", icon: "dashboard" },
  { to: "/dashboard/products", label: "Products", icon: "inventory_2" },
  { to: "/dashboard/orders", label: "Orders", icon: "receipt_long" },
  { to: "/dashboard/theme", label: "Theme", icon: "palette" },
  { to: "/dashboard/settings", label: "Settings", icon: "settings" },
  { to: "/dashboard/share", label: "Share", icon: "share" },
];

export default function DashboardDesktopBottomNav() {
  return (
    <nav className="fixed inset-x-0 bottom-5 z-40 hidden justify-center px-4 lg:flex">
      <div className="flex w-full max-w-5xl items-center justify-between gap-2 rounded-[26px] border border-slate-200/70 bg-white/92 px-3 py-2.5 shadow-[0_18px_55px_-24px_rgba(15,23,42,0.3)] backdrop-blur-xl">
        {dashboardItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === "/dashboard"}
            className={({ isActive }) =>
              `flex min-w-0 flex-1 items-center justify-center gap-2 rounded-[20px] px-4 py-3 text-xs font-bold tracking-wide transition-all ${
                isActive
                  ? "bg-slate-950 text-white shadow-lg"
                  : "text-slate-500 hover:bg-slate-100 hover:text-slate-900"
              }`
            }
          >
            <span className="material-symbols-outlined text-[18px]">{item.icon}</span>
            <span className="truncate">{item.label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
