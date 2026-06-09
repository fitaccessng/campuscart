import { Link } from "react-router-dom";
import { motion, type Variants } from "framer-motion";

import { useMe } from "@/features/auth/hooks";
import { useAdminUsers, useAdminVendors } from "@/features/admin/hooks";
import { useOrders } from "@/features/orders/hooks";
import { useProducts } from "@/features/products/hooks";

export default function AdminDashboardPage() {
  const { data: me } = useMe();
  const { data: products } = useProducts();
  const { data: orders } = useOrders();
  const { data: users } = useAdminUsers(me?.role === "admin");
  const { data: vendors } = useAdminVendors(me?.role === "admin");
  const suspendedVendors = vendors?.filter((vendor) => vendor.is_suspended).length ?? 0;

  // Animation constants for high-fidelity kinetic feedback
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.05 } }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 12 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100, damping: 15 } }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100/50 text-slate-900 pb-24 font-sans">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap');
        * { font-family: 'Inter', sans-serif; }
        .material-symbols-outlined { font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24; }
      `}</style>

      {/* DASHBOARD HERO HEADER CONTROL HEADER */}
      <div className="w-full bg-white border-b border-slate-100/80 mb-8 py-6 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-extrabold tracking-widest uppercase text-indigo-600 bg-indigo-50 px-2.5 py-0.5 rounded-full font-mono">
                System Registry Workspace
              </span>
              {me?.role && (
                <span className="text-[9px] font-bold uppercase tracking-wider text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md flex items-center gap-1">
                  <span className="material-symbols-outlined text-[11px]">shield_person</span>
                  {me.role} Access Authorization
                </span>
              )}
            </div>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
              Platform Analytics & Gateways
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 font-medium max-w-2xl leading-relaxed">
              Real-time synchronization across database catalogs. Monitor user growth metrics, track inventory scales, and process contextual vendor moderation tasks.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-400 bg-slate-50 border border-slate-100 rounded-xl px-3 py-1.5 self-start sm:self-center font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>Live Sync Engine Online</span>
          </div>
        </div>
      </div>

      {/* METRIC CORE TELEMETRY PANELS */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.section 
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-8"
        >
          {/* METRIC 1: TOTAL USERS */}
          <motion.div variants={itemVariants} className="bg-white border border-slate-100 p-5 rounded-2xl shadow-3xs flex flex-col justify-between h-36 hover:shadow-2xs transition-all group">
            <div className="flex items-center justify-between w-full">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Total User Directory</span>
              <div className="p-2 bg-blue-50 text-blue-600 rounded-xl group-hover:bg-blue-600 group-hover:text-white transition-colors duration-200">
                <span className="material-symbols-outlined text-sm block font-bold">group</span>
              </div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight font-mono">{users?.length ?? 0}</div>
              <p className="text-[11px] text-slate-400 font-medium mt-1 truncate">Signup records from the live auth database pool.</p>
            </div>
          </motion.div>

          {/* METRIC 2: TOTAL VENDORS */}
          <motion.div variants={itemVariants} className="bg-white border border-slate-100 p-5 rounded-2xl shadow-3xs flex flex-col justify-between h-36 hover:shadow-2xs transition-all group">
            <div className="flex items-center justify-between w-full">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Registered Merchants</span>
              <div className="p-2 bg-indigo-50 text-indigo-600 rounded-xl group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-200">
                <span className="material-symbols-outlined text-sm block font-bold">storefront</span>
              </div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight font-mono">{vendors?.length ?? 0}</div>
              <p className="text-[11px] text-slate-400 font-medium mt-1 truncate">Active stores loaded from the core merchant profile node.</p>
            </div>
          </motion.div>

          {/* METRIC 3: SUSPENDED VENDORS */}
          <motion.div variants={itemVariants} className="bg-white border border-slate-100 p-5 rounded-2xl shadow-3xs flex flex-col justify-between h-36 hover:shadow-2xs transition-all group">
            <div className="flex items-center justify-between w-full">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Suspended Merchants</span>
              <div className="p-2 bg-rose-50 text-rose-600 rounded-xl group-hover:bg-rose-600 group-hover:text-white transition-colors duration-200">
                <span className="material-symbols-outlined text-sm block font-bold">gavel</span>
              </div>
            </div>
            <div>
              <div className={`text-2xl sm:text-3xl font-black tracking-tight font-mono ${suspendedVendors > 0 ? "text-rose-600" : "text-slate-900"}`}>
                {suspendedVendors}
              </div>
              <p className="text-[11px] text-slate-400 font-medium mt-1 truncate">Accounts currently isolated by content moderation sweeps.</p>
            </div>
          </motion.div>

          {/* METRIC 4: TOTAL PRODUCTS */}
          <motion.div variants={itemVariants} className="bg-white border border-slate-100 p-5 rounded-2xl shadow-3xs flex flex-col justify-between h-36 hover:shadow-2xs transition-all group">
            <div className="flex items-center justify-between w-full">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Total Live Catalog</span>
              <div className="p-2 bg-amber-50 text-amber-600 rounded-xl group-hover:bg-amber-600 group-hover:text-white transition-colors duration-200">
                <span className="material-symbols-outlined text-sm block font-bold">inventory_2</span>
              </div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight font-mono">{products?.length ?? 0}</div>
              <p className="text-[11px] text-slate-400 font-medium mt-1 truncate">Computed from campus-wide dynamic storefront indexes.</p>
            </div>
          </motion.div>
        </motion.section>

        {/* WORKSPACE OPERATIONS STRIP LAYOUT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* BENTO TASK BLOCK 1: CONTROL TASKS DESCRIPTIONS */}
          <section className="lg:col-span-6 bg-white border border-slate-100 p-6 sm:p-7 rounded-3xl shadow-3xs space-y-6">
            <div className="space-y-1.5 border-b border-slate-50 pb-4">
              <span className="text-[9px] font-extrabold tracking-widest text-slate-400 uppercase font-mono block">
                Operation Protocols
              </span>
              <h2 className="text-lg font-black text-slate-900 tracking-tight">Core Moderation Paradigms</h2>
              <p className="text-xs text-slate-400 font-medium leading-relaxed">
                Streamlined operational guidelines to protect university transaction integrity while processing administrative edits.
              </p>
            </div>

            <div className="space-y-3">
              {[
                { title: "Unified Audited Directory Search", description: "Audit individual user and system merchant metadata accounts seamlessly from one central directory layout console.", icon: "manage_search", accent: "border-blue-500" },
                { title: "E-Commerce Suspension Routing", description: "Flag, restrict, or restore vendor status. System updates force immediate token rejection payloads and notify the vendor with specific reasons.", icon: "no_accounts", accent: "border-rose-500" },
                { title: "Safe Storefront Erasure Actions", description: "Delete stale or non-compliant merchant records safely while carefully safeguarding historical transaction histories and financial tracking data.", icon: "delete_sweep", accent: "border-amber-500" }
              ].map((action, idx) => (
                <div 
                  key={idx} 
                  className={`p-4 rounded-2xl border border-slate-100 bg-slate-50/40 border-l-4 ${action.accent} flex gap-4 transition-all hover:bg-slate-50`}
                >
                  <div className="text-slate-400 pt-0.5">
                    <span className="material-symbols-outlined text-lg">{action.icon}</span>
                  </div>
                  <div className="space-y-0.5">
                    <h3 className="text-xs font-bold text-slate-900">{action.title}</h3>
                    <p className="text-[11px] text-slate-400 leading-normal font-medium">{action.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* BENTO TASK BLOCK 2: NAVIGATION MANAGEMENT PORTS */}
          <section className="lg:col-span-6 bg-slate-900 p-6 sm:p-7 rounded-3xl shadow-md text-white space-y-6">
            <div className="space-y-1.5 border-b border-white/5 pb-4">
              <span className="text-[9px] font-extrabold tracking-widest text-indigo-400 uppercase font-mono block">
                Secure Navigation Ports
              </span>
              <h2 className="text-lg font-black tracking-tight text-white">System Administrative Gateways</h2>
              <p className="text-xs text-slate-400 font-medium leading-relaxed">
                Jump directly to specialized management boards. Core directories, logs, and authentication pathways are segmented to protect workflows.
              </p>
            </div>

            {/* HIGH-FIDELITY LINK GRID ACTIONS */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { name: "User Directory", path: "/admin/users", icon: "badge", desc: "Modify system users profiles" },
                { name: "Vendor Controls", path: "/admin/vendors", icon: "storefront", desc: "Approve or audit store entities" },
                { name: "Store Management", path: "/admin/stores", icon: "domain", desc: "Manage catalog structural layouts" },
                { name: "System Audit Log", path: "/admin/audit-log", icon: "history_toggle_off", desc: "Review structural system payloads" },
              ].map((link, idx) => (
                <Link 
                  key={idx} 
                  to={link.path} 
                  className="p-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/10 transition-all duration-200 group flex flex-col justify-between h-24 relative outline-none"
                >
                  <div className="flex items-center justify-between w-full text-slate-400 group-hover:text-white transition-colors">
                    <span className="material-symbols-outlined text-lg">{link.icon}</span>
                    <span className="material-symbols-outlined text-xs opacity-0 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-0 transition-all duration-200">
                      arrow_forward
                    </span>
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white tracking-wide">{link.name}</div>
                    <div className="text-[10px] text-slate-400 truncate font-medium mt-0.5">{link.desc}</div>
                  </div>
                </Link>
              ))}

              {/* SPECIAL SYSTEM ROLE RESET ACCESS REDIRECT */}
              <Link 
                to="/admin/login" 
                className="p-4 rounded-xl bg-rose-500/10 hover:bg-rose-500/15 border border-rose-500/10 hover:border-rose-500/20 transition-all duration-200 flex flex-col justify-between h-24 sm:col-span-2 outline-none"
              >
                <div className="flex items-center justify-between w-full text-rose-400">
                  <span className="material-symbols-outlined text-lg">admin_panel_settings</span>
                  <span className="text-[9px] uppercase tracking-wider font-extrabold font-mono bg-rose-500/20 px-2 py-0.5 rounded">
                    Auth Port
                  </span>
                </div>
                <div>
                  <div className="text-xs font-bold text-rose-400 tracking-wide">Re-authenticate Environment</div>
                  <div className="text-[10px] text-rose-400/60 font-medium mt-0.5">Flush existing credential references and verify system role authority rules.</div>
                </div>
              </Link>
            </div>
          </section>

        </div>
      </main>
    </div>
  );
}
