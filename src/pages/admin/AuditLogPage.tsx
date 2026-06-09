import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import { EmptyState, ErrorState, LoadingState } from "@/components";
import { useAdminAuditLogs } from "@/features/admin/hooks";
import { useMe } from "@/features/auth/hooks";

const actionOptions = [
  { value: "", label: "All operational actions" },
  { value: "vendor.suspend", label: "Suspend vendor" },
  { value: "vendor.unsuspend", label: "Restore vendor" },
  { value: "vendor.delete", label: "Delete vendor" },
  { value: "user.suspend", label: "Suspend user" },
  { value: "user.unsuspend", label: "Restore user" },
  { value: "user.role_change", label: "User role change" },
];

export default function AuditLogPage() {
  const { data: me } = useMe();
  const [query, setQuery] = useState("");
  const [action, setAction] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const { data: auditRows = [], isLoading, isError, error, refetch } = useAdminAuditLogs(
    {
      action: action || null,
      startDate: startDate || null,
      endDate: endDate || null,
    },
    me?.role === "admin",
  );

  // High performance localized filtering cache matrix
  const logs = useMemo(
    () =>
      auditRows.filter((log) => {
        const haystack = [
          log.actor_name,
          log.action,
          log.target_type,
          log.target_name ?? "",
          log.target_id,
          JSON.stringify(log.details ?? {}),
        ]
          .join(" ")
          .toLowerCase();
        return haystack.includes(query.toLowerCase());
      }),
    [auditRows, query],
  );

  const actionCounts = useMemo(() => ({
    suspend: logs.filter((log) => log.action === "vendor.suspend").length,
    unsuspend: logs.filter((log) => log.action === "vendor.unsuspend").length,
    delete: logs.filter((log) => log.action === "vendor.delete").length,
  }), [logs]);

  if (isLoading) return <LoadingState message="Decoupling secure system data pools..." />;
  if (isError) return <ErrorState message={error instanceof Error ? error.message : "Security ledger synchronization failed."} retry={() => refetch()} />;

  return (
    <div className="min-h-screen bg-slate-50/60 pb-24 text-slate-900 font-sans">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;700&display=swap');
        * { font-family: 'Inter', sans-serif; }
        .font-mono { font-family: 'JetBrains Mono', monospace !important; }
        .material-symbols-outlined { font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24; }
      `}</style>

      {/* FIXED PLATFORM HEADER REGISTRY ENTRY */}
      <div className="w-full bg-white border-b border-slate-100 mb-8 py-6 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-extrabold tracking-widest uppercase text-indigo-600 bg-indigo-50 px-2.5 py-0.5 rounded-full font-mono">
                Security Kernel Log
              </span>
              <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400 bg-slate-100 px-2 py-0.5 rounded-md flex items-center gap-1">
                <span className="material-symbols-outlined text-[11px]">gavel</span> Immutable Ledger
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">System Core Audit Stream</h1>
            <p className="text-xs sm:text-sm text-slate-400 font-medium max-w-2xl leading-relaxed">
              Every administrative workflow signature is mapped here. Safely audit identity state transformations, privilege changes, and destructive parameters instantly.
            </p>
          </div>
          <button 
            onClick={() => refetch()} 
            className="flex items-center gap-1.5 px-3.5 py-1.5 bg-white border border-slate-200 hover:border-slate-300 text-slate-600 rounded-xl text-xs font-semibold shadow-3xs transition-all active:scale-98 self-start md:self-center"
          >
            <span className="material-symbols-outlined text-sm">refresh</span>
            Sync Pool
          </button>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
        
        {/* TELEMETRY RUNTIME METRICS PANELS */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: "Suspension Events", value: actionCounts.suspend, bg: "bg-amber-50/60", border: "border-amber-100", text: "text-amber-700", icon: "block" },
            { label: "System Restores", value: actionCounts.unsuspend, bg: "bg-emerald-50/60", border: "border-emerald-100", text: "text-emerald-700", icon: "history" },
            { label: "Catalog Erasures", value: actionCounts.delete, bg: "bg-rose-50/60", border: "border-rose-100", text: "text-rose-700", icon: "delete" },
            { label: "Matches Isolated", value: logs.length, bg: "bg-slate-100/70", border: "border-slate-200/60", text: "text-slate-800", icon: "filter_alt" }
          ].map((card, idx) => (
            <div key={idx} className={`p-4 sm:p-5 rounded-2xl border ${card.border} ${card.bg} flex items-center justify-between shadow-3xs`}>
              <div className="space-y-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">{card.label}</span>
                <span className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight font-mono block">{card.value}</span>
              </div>
              <div className={`p-2 bg-white rounded-xl ${card.text} shadow-4xs border border-slate-100 hidden sm:block`}>
                <span className="material-symbols-outlined text-sm block font-bold">{card.icon}</span>
              </div>
            </div>
          ))}
        </section>

        {/* QUERY DOCK INLINE CONTROLS */}
        <section className="bg-white border border-slate-100 p-4 rounded-2xl shadow-3xs grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-center">
          <div className="lg:col-span-4 relative">
            <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-base">search</span>
            <input 
              type="text"
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-100 focus:border-indigo-500 focus:bg-white rounded-xl text-xs font-medium placeholder-slate-400 outline-none transition-all"
              placeholder="Search target profile, actor hashing nodes..." 
              value={query} 
              onChange={(e) => setQuery(e.target.value)} 
            />
          </div>

          <div className="lg:col-span-3 relative">
            <select 
              className="w-full px-3 py-2 bg-slate-50 border border-slate-100 focus:border-indigo-500 focus:bg-white rounded-xl text-xs font-semibold text-slate-700 outline-none transition-all appearance-none cursor-pointer"
              value={action} 
              onChange={(e) => setAction(e.target.value)}
            >
              {actionOptions.map((opt) => (
                <option key={opt.value || "all"} value={opt.value} className="font-sans text-xs">{opt.label}</option>
              ))}
            </select>
            <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm pointer-events-none">unfold_more</span>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-2 w-full">
            <div className="relative flex items-center">
              <span className="text-[9px] uppercase font-extrabold tracking-wide text-slate-400 absolute left-3 pointer-events-none font-mono">From</span>
              <input type="date" className="w-full pl-11 pr-3 py-2 bg-slate-50 border border-slate-100 focus:border-indigo-500 focus:bg-white rounded-xl text-[11px] font-medium text-slate-600 outline-none transition-all cursor-pointer" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
            </div>
            <div className="relative flex items-center">
              <span className="text-[9px] uppercase font-extrabold tracking-wide text-slate-400 absolute left-3 pointer-events-none font-mono">To</span>
              <input type="date" className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-100 focus:border-indigo-500 focus:bg-white rounded-xl text-[11px] font-medium text-slate-600 outline-none transition-all cursor-pointer" value={endDate} onChange={(e) => setEndDate(e.target.value)} />
            </div>
          </div>
        </section>

        {/* LOG TRANSACTIONS REVEAL CONTAINER */}
        <section className="space-y-4">
          <AnimatePresence mode="popLayout">
            {logs.map((log) => {
              const actionColors = 
                log.action.includes("suspend") ? "bg-amber-50 text-amber-700 border-amber-100" :
                log.action.includes("delete") ? "bg-rose-50 text-rose-700 border-rose-100" :
                "bg-emerald-50 text-emerald-700 border-emerald-100";

              return (
                <motion.article 
                  layout
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 500, damping: 40 }}
                  key={log.id} 
                  className="bg-white border border-slate-100 rounded-2xl shadow-3xs p-5 hover:border-slate-200 transition-all group"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-slate-50 pb-4">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className={`text-[9px] font-black tracking-widest uppercase font-mono px-2 py-0.5 rounded-md border ${actionColors}`}>
                          {log.action}
                        </span>
                        <span className="text-[10px] font-medium text-slate-400 font-mono">
                          {new Date(log.created_at).toLocaleDateString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                      <h3 className="text-base font-black text-slate-900 tracking-tight">
                        {log.target_name ?? <span className="text-slate-400 italic">Unnamed Target Entity</span>}
                      </h3>
                    </div>

                    <div className="flex items-center gap-1.5 self-start">
                      <span className="text-[10px] font-bold px-2 py-0.5 bg-slate-50 text-slate-500 border border-slate-100 rounded-md uppercase tracking-wider">
                        {log.target_type}
                      </span>
                      <span className="text-[10px] font-medium font-mono px-2 py-0.5 bg-slate-50 text-slate-400 border border-slate-100 rounded-md">
                        ID: {log.target_id.slice(0, 8)}
                      </span>
                    </div>
                  </div>

                  {/* DOUBLE BOUND GRAPH SYSTEM IDENTITIES */}
                  <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="p-3.5 bg-slate-50/70 border border-slate-100 rounded-xl space-y-1">
                      <div className="flex items-center gap-1 text-[9px] font-extrabold uppercase tracking-wider text-slate-400 font-mono">
                        <span className="material-symbols-outlined text-xs">account_circle</span> Execution Actor
                      </div>
                      <div className="text-xs font-bold text-slate-800">{log.actor_name}</div>
                      <div className="text-[10px] text-slate-400 font-mono truncate">{log.actor_id}</div>
                    </div>

                    <div className="p-3.5 bg-slate-50/70 border border-slate-100 rounded-xl space-y-1">
                      <div className="flex items-center gap-1 text-[9px] font-extrabold uppercase tracking-wider text-slate-400 font-mono">
                        <span className="material-symbols-outlined text-xs">target</span> Operation Target
                      </div>
                      <div className="text-xs font-bold text-slate-800">{log.target_name ?? "Null Primitive"}</div>
                      <div className="text-[10px] text-slate-400 font-mono truncate">{log.target_type} &middot; {log.target_id}</div>
                    </div>
                  </div>

                  {/* DYNAMIC JSON PARAMETER CONSOLE EXPLORER */}
                  {log.details && Object.keys(log.details).length > 0 ? (
                    <details className="mt-3 group/details border border-slate-100 rounded-xl overflow-hidden bg-white transition-all">
                      <summary className="list-none flex items-center justify-between px-4 py-2.5 text-xs font-bold text-slate-600 bg-slate-50/40 hover:bg-slate-50 cursor-pointer select-none outline-none">
                        <div className="flex items-center gap-1.5">
                          <span className="material-symbols-outlined text-sm text-slate-400 font-mono">data_object</span>
                          <span>Payload Context Parameters</span>
                        </div>
                        <span className="material-symbols-outlined text-sm text-slate-400 transform group-open/details:rotate-180 transition-transform">
                          keyboard_arrow_down
                        </span>
                      </summary>
                      <div className="p-4 bg-slate-900 border-t border-slate-900 overflow-x-auto">
                        <pre className="font-mono text-[11px] leading-relaxed text-slate-300 antialiased selection:bg-white/20">
                          {JSON.stringify(log.details, null, 2)}
                        </pre>
                      </div>
                    </details>
                  ) : null}
                </motion.article>
              );
            })}
          </AnimatePresence>

          {!logs.length ? (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="pt-4">
              <EmptyState title="No synchronization results matched." description="Refine your text parameters or look across broader calendar ranges." />
            </motion.div>
          ) : null}
        </section>
      </main>
    </div>
  );
}