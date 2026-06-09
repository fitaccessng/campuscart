import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import { useAdminUsers, useAdminVendors } from "@/features/admin/hooks";
import { useMe } from "@/features/auth/hooks";
import { useAuthStore } from "@/store/auth";

const primaryNav = [
  { to: "/admin", label: "Dashboard", icon: "space_dashboard" },
  { to: "/admin/users", label: "Users", icon: "group" },
  { to: "/admin/vendors", label: "Vendors", icon: "storefront" },
  { to: "/admin/stores", label: "Stores", icon: "store" },
  { to: "/admin/audit-log", label: "Audit Log", icon: "history_toggle_off" },
];

const authNav = [
  { to: "/admin/login", label: "Admin Login" },
  { to: "/admin/signup", label: "Admin Signup" },
  { to: "/admin/forgot-password", label: "Recovery Port" },
];

export function AdminLayout() {
  const { data: me } = useMe();
  const { data: users } = useAdminUsers(me?.role === "admin");
  const { data: vendors } = useAdminVendors(me?.role === "admin");
  const clearAuth = useAuthStore((state) => state.clear);
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const totalUsers = users?.length ?? 0;
  const totalVendors = vendors?.length ?? 0;
  const suspendedUsers = users?.filter((user) => user.is_suspended).length ?? 0;
  const suspendedVendors = vendors?.filter((vendor) => vendor.is_suspended).length ?? 0;
  const suspendedAccounts = suspendedUsers + suspendedVendors;

  const handleLogout = () => {
    clearAuth();
    navigate("/admin/login", { replace: true });
  };

  const navClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-3 rounded-xl px-4 py-3 text-xs font-bold tracking-wide transition-all relative ${
      isActive 
        ? "bg-slate-900 text-white shadow-sm" 
        : "text-slate-500 hover:bg-slate-100/80 hover:text-slate-900"
    }`;

  return (
    <div className="min-h-screen bg-slate-50/50 text-slate-900 font-sans antialiased">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;700&display=swap');
        * { font-family: 'Inter', sans-serif; }
        .font-mono { font-family: 'JetBrains Mono', monospace !important; }
        .material-symbols-outlined { font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24; }
      `}</style>

      {/* CORE WORKSPACE PACKAGING CONTAINER */}
      <div className="mx-auto flex w-full max-w-[1600px] gap-6 p-4 md:p-6 lg:p-8">
        
        {/* DESKTOP SIDEBAR COCKPIT BLOCK */}
        <aside className="sticky top-6 hidden h-[calc(100vh-4rem)] w-[290px] shrink-0 flex-col overflow-y-auto rounded-2xl border border-slate-200/60 bg-white p-4 shadow-3xs xl:flex scrollbar-none">
          
          {/* PRIMARY BRAND CONSOLE BANNER */}
          <div className="rounded-xl bg-slate-900 p-5 text-white shadow-sm relative overflow-hidden group">
            <div className="absolute -right-6 -top-6 w-24 h-24 bg-white/5 rounded-full blur-xl group-hover:scale-125 transition-transform" />
            <span className="text-[9px] font-extrabold tracking-widest uppercase text-indigo-400 font-mono block">
              Core Kernel Console
            </span>
            <h2 className="mt-2 text-base font-black tracking-tight leading-snug">CampusCart HQ</h2>
            <p className="mt-1.5 text-[11px] font-medium leading-relaxed text-slate-400">
              Administrative workspace engine routing permissions across nodes.
            </p>

            {/* QUICK TELEMETRY INLINE BLOCKS */}
            <div className="mt-4 grid grid-cols-3 gap-1.5 pt-4 border-t border-white/5">
              <div className="text-center bg-white/5 p-2 rounded-lg">
                <span className="text-[8px] font-bold uppercase tracking-wider text-slate-500 font-mono block">Users</span>
                <span className="text-xs font-black font-mono text-slate-200 block mt-0.5">{totalUsers}</span>
              </div>
              <div className="text-center bg-white/5 p-2 rounded-lg">
                <span className="text-[8px] font-bold uppercase tracking-wider text-slate-500 font-mono block">Stores</span>
                <span className="text-xs font-black font-mono text-slate-200 block mt-0.5">{totalVendors}</span>
              </div>
              <div className="text-center bg-white/5 p-2 rounded-lg border border-rose-500/10">
                <span className="text-[8px] font-bold uppercase tracking-wider text-rose-400/70 font-mono block">Susp</span>
                <span className="text-xs font-black font-mono text-rose-400 block mt-0.5">{suspendedAccounts}</span>
              </div>
            </div>
          </div>

          {/* SIDEBAR NAVIGATION DOCK INDEX */}
          <nav className="mt-6 space-y-1">
            <span className="px-4 text-[9px] font-extrabold uppercase tracking-widest text-slate-400 font-mono block mb-2">
              System Nodes
            </span>
            {primaryNav.map((item) => (
              <NavLink key={item.to} to={item.to} className={navClass} end={item.to === "/admin"}>
                {({ isActive }) => (
                  <>
                    <span className="material-symbols-outlined text-lg">{item.icon}</span>
                    <span className="flex-1 font-semibold">{item.label}</span>
                    {item.to === "/admin/users" && (
                      <span className={`text-[10px] font-bold font-mono px-1.5 py-0.5 rounded ${isActive ? "bg-white/10 text-slate-300" : "bg-slate-100 text-slate-500"}`}>
                        {totalUsers}
                      </span>
                    )}
                    {item.to === "/admin/vendors" && (
                      <span className={`text-[10px] font-bold font-mono px-1.5 py-0.5 rounded ${isActive ? "bg-white/10 text-slate-300" : "bg-slate-100 text-slate-500"}`}>
                        {totalVendors}
                      </span>
                    )}
                    {item.to === "/admin/audit-log" && !!suspendedAccounts && (
                      <span className={`text-[9px] font-black uppercase font-mono px-1.5 py-0.5 rounded ${isActive ? "bg-rose-500/20 text-rose-300" : "bg-rose-50 text-rose-600"}`}>
                        {suspendedAccounts} Flagged
                      </span>
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* CREDENTIAL LINKS GATEWAY BAR */}
          <div className="mt-6 bg-slate-50/70 border border-slate-200/60 p-3 rounded-xl space-y-2">
            <span className="px-1 text-[9px] font-extrabold uppercase tracking-widest text-slate-400 font-mono block">
              Authorization Overrides
            </span>
            <div className="grid grid-cols-1 gap-1">
              {authNav.map((item) => (
                <Link key={item.to} to={item.to} className="px-3 py-1.5 rounded-lg border border-slate-200/40 bg-white text-[11px] font-bold text-slate-600 hover:text-slate-900 hover:border-slate-300 transition-all shadow-4xs">
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          {/* IDENTITY PROFILE DECK FOOTER */}
          <div className="mt-auto pt-4 border-t border-slate-100 space-y-3">
            <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white text-xs font-black shadow-4xs uppercase tracking-wider">
                {(me?.full_name ?? "A").slice(0, 2)}
              </div>
              <div className="space-y-0.5 overflow-hidden">
                <div className="text-xs font-bold text-slate-800 truncate">{me?.full_name ?? "Admin Operator"}</div>
                <div className="text-[10px] text-slate-400 font-medium font-mono truncate">{me?.email ?? "root@campuscart.local"}</div>
              </div>
            </div>
            <button 
              type="button" 
              className="w-full py-2 bg-white hover:bg-rose-50 border border-slate-200 hover:border-rose-200 text-slate-600 hover:text-rose-600 rounded-xl text-xs font-bold shadow-4xs transition-all flex items-center justify-center gap-1.5"
              onClick={handleLogout}
            >
              <span className="material-symbols-outlined text-sm">logout</span>
              Disconnect Port
            </button>
          </div>
        </aside>

        {/* COMPONENT OUTLET CANVAS STAGE */}
        <div className="flex-1 flex flex-col min-w-0">
          
          {/* SECURE RESPONSIVE TOP HEADER PORT (MOBILE VIEWPORTS ONLY) */}
          <header className="xl:hidden mb-6 bg-white border border-slate-200/80 rounded-2xl p-4 flex items-center justify-between shadow-3xs">
            <div className="space-y-0.5">
              <span className="text-[9px] font-black tracking-wider uppercase text-indigo-600 font-mono">Command Terminal</span>
              <h1 className="text-sm font-black text-slate-900 tracking-tight">CampusCart Control</h1>
            </div>
            <div className="flex items-center gap-2">
              <button 
                onClick={handleLogout}
                className="p-2 bg-slate-50 text-slate-500 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-all border border-slate-100"
              >
                <span className="material-symbols-outlined text-sm block">logout</span>
              </button>
              <button 
                onClick={() => setMobileMenuOpen(true)}
                className="px-3 py-1.5 bg-slate-900 text-white rounded-xl text-xs font-bold flex items-center gap-1 shadow-sm"
              >
                <span className="material-symbols-outlined text-sm">menu_open</span>
                Workspace
              </button>
            </div>
          </header>

          {/* LIVE CHILD VIEW INTERCEPTOR PLUG */}
          <main className="w-full">
            <Outlet />
          </main>
        </div>
      </div>

      {/* MOBILE HUD SHEET OVERLAY SYSTEM */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* BACKDROP BLUR SHIELD */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-slate-950/20 backdrop-blur-xs z-40 xl:hidden"
            />
            
            {/* DRAWER LAYER MODAL CONSOLE */}
            <motion.div 
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", bounce: 0, duration: 0.35 }}
              className="fixed bottom-0 left-0 right-0 max-h-[85vh] bg-white rounded-t-3xl border-t border-slate-200 shadow-xl p-5 z-50 overflow-y-auto xl:hidden space-y-6"
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div className="space-y-0.5">
                  <div className="text-[9px] font-extrabold uppercase font-mono text-slate-400">Navigation Gateway</div>
                  <div className="text-sm font-black text-slate-900 tracking-tight">Switch Dashboard Console</div>
                </div>
                <button 
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1.5 bg-slate-100 rounded-lg text-slate-400 hover:text-slate-900 transition-colors"
                >
                  <span className="material-symbols-outlined text-base block">close</span>
                </button>
              </div>

              {/* GRID SELECTION DECK FOR MOBILE VIEWPORTS */}
              <div className="grid grid-cols-2 gap-2">
                {primaryNav.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    onClick={() => setMobileMenuOpen(false)}
                    className={({ isActive }) => 
                      `p-3.5 rounded-xl border flex flex-col justify-between h-20 transition-all ${
                        isActive 
                          ? "bg-slate-900 border-slate-900 text-white shadow-sm" 
                          : "bg-slate-50/60 border-slate-100 text-slate-700 hover:bg-slate-100"
                      }`
                    }
                    end={item.to === "/admin"}
                  >
                    <span className="material-symbols-outlined text-base">{item.icon}</span>
                    <span className="text-xs font-bold tracking-wide">{item.label}</span>
                  </NavLink>
                ))}
              </div>

              {/* DOCK OVERRIDES REDIRECT CHIPS */}
              <div className="space-y-2 pt-2 border-t border-slate-100">
                <span className="text-[9px] font-extrabold uppercase font-mono text-slate-400 block px-1">Authorization Port Links</span>
                <div className="flex flex-wrap gap-1.5">
                  {authNav.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={() => setMobileMenuOpen(false)}
                      className="px-3 py-1.5 bg-slate-50 border border-slate-100 text-slate-600 rounded-lg text-xs font-bold hover:bg-slate-100"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}