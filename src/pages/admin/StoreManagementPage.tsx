import { useMemo, useState } from "react";
import { Link } from "react-router-dom";

import { EmptyState, ErrorState, LoadingState, PageHeader } from "@/components";
import { useAdminVendors, useDeleteVendor, useSuspendVendor, useUnsuspendVendor } from "@/features/admin/hooks";
import { useMe } from "@/features/auth/hooks";

export default function StoreManagementPage() {
  const { data: me } = useMe();
  const { data: storeRows = [], isLoading, isError, error, refetch } = useAdminVendors(me?.role === "admin");
  const suspendVendor = useSuspendVendor();
  const unsuspendVendor = useUnsuspendVendor();
  const deleteVendor = useDeleteVendor();
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<string | null>(null);

  const stores = useMemo(
    () =>
      storeRows.filter((store) => {
        const onboarding = store.onboarding_data ? JSON.stringify(store.onboarding_data) : "";
        const haystack = [
          store.store_name,
          store.slug ?? "",
          store.whatsapp_number ?? "",
          store.category ?? "",
          store.location ?? "",
          store.template_id ?? "",
          store.theme_id ?? "",
          store.suspended_reason ?? "",
          store.owner?.full_name ?? "",
          store.owner?.email ?? "",
          store.owner?.phone ?? "",
          onboarding,
        ]
          .join(" ")
          .toLowerCase();
        return haystack.includes(query.toLowerCase());
      }),
    [query, storeRows],
  );

  const handleSuspend = async (vendorId: string) => {
    const reason = window.prompt("Enter a suspension reason for the vendor:", "Policy violation or pending review");
    if (reason === null) return;
    setStatus(null);
    try {
      await suspendVendor.mutateAsync({ vendorId, payload: { reason } });
      setStatus("Vendor suspended successfully.");
    } catch (mutationError) {
      setStatus(mutationError instanceof Error ? mutationError.message : "Unable to suspend vendor.");
    }
  };

  const handleUnsuspend = async (vendorId: string) => {
    setStatus(null);
    try {
      await unsuspendVendor.mutateAsync(vendorId);
      setStatus("Vendor restored successfully.");
    } catch (mutationError) {
      setStatus(mutationError instanceof Error ? mutationError.message : "Unable to restore vendor.");
    }
  };

  const handleDelete = async (vendorId: string) => {
    const confirmed = window.confirm("Delete this vendor? This removes the vendor record and associated store data.");
    if (!confirmed) return;
    setStatus(null);
    try {
      await deleteVendor.mutateAsync(vendorId);
      setStatus("Vendor deleted successfully.");
    } catch (mutationError) {
      setStatus(mutationError instanceof Error ? mutationError.message : "Unable to delete vendor.");
    }
  };

  if (isLoading) return <LoadingState message="Loading store moderation..." />;
  if (isError) return <ErrorState message={error instanceof Error ? error.message : "Unable to load store moderation."} retry={() => refetch()} />;

  return (
    <div className="space-y-6">
      <PageHeader
        kicker="Store management"
        title={`All vendors, stores, and moderation controls${me?.role ? ` for ${me.role}` : ""}.`}
        copy="This screen shows complete vendor records including onboarding data, signup contacts, current status, and action controls."
      />
      <section className="panel space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <input
            className="input-field max-w-xl"
            placeholder="Search stores, owners, onboarding data, themes, or status..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          <div className="chip">{stores.length} records</div>
        </div>

        {status ? <div className="rounded-[22px] border border-[#8A5A3C]/20 bg-[#F6F1E8] px-4 py-3 text-sm text-[#102018]">{status}</div> : null}

        <div className="grid gap-4 xl:grid-cols-2">
          {stores.map((store) => {
            const storeSlug = store.slug ?? store.store_name.toLowerCase().replace(/\s+/g, "-");
            return (
              <article key={store.id} className="rounded-[24px] border border-black/5 bg-white/80 p-5 shadow-sm space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="text-[11px] uppercase tracking-[0.24em] text-black/45">Vendor store</div>
                    <h3 className="mt-2 text-xl font-semibold">{store.store_name}</h3>
                    <div className="mt-1 text-sm text-black/55">
                      {storeSlug} · {store.whatsapp_number ?? "No WhatsApp set"}
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <span className={`chip ${store.is_suspended ? "border-rose-200 bg-rose-50 text-rose-700" : ""}`}>
                      {store.is_suspended ? "Suspended" : "Live"}
                    </span>
                    <Link to={`/shop/${storeSlug}`} className="secondary-button">
                      View Store
                    </Link>
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                  <div className="rounded-[20px] bg-[#f7f4ef] p-4 text-sm">
                    <div className="text-[11px] uppercase tracking-[0.24em] text-black/45">Owner</div>
                    <div className="mt-2 font-semibold">{store.owner?.full_name ?? "Unknown owner"}</div>
                    <div className="text-black/55">{store.owner?.email ?? store.owner?.phone ?? "No login contact"}</div>
                    <div className="mt-2 text-black/55">Role: {store.owner?.role ?? "Unknown"}</div>
                  </div>
                  <div className="rounded-[20px] bg-[#f7f4ef] p-4 text-sm">
                    <div className="text-[11px] uppercase tracking-[0.24em] text-black/45">Store data</div>
                    <div className="mt-2 font-semibold">{store.category ?? "No category"}</div>
                    <div className="text-black/55">{store.location ?? "No location"}</div>
                    <div className="mt-2 text-black/55">Template: {store.template_id ?? "No template selected"}</div>
                    <div className="text-black/55">Theme: {store.theme_id ?? "No theme selected"}</div>
                  </div>
                  <div className="rounded-[20px] bg-[#f7f4ef] p-4 text-sm">
                    <div className="text-[11px] uppercase tracking-[0.24em] text-black/45">Moderation</div>
                    <div className="mt-2 font-semibold">{store.is_suspended ? "Suspended" : "Active"}</div>
                    <div className="text-black/55">Reason: {store.suspended_reason ?? "No suspension reason"}</div>
                    <div className="mt-2 text-black/55">
                      Suspended at: {store.suspended_at ? new Date(store.suspended_at).toLocaleString() : "Not suspended"}
                    </div>
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-[20px] bg-[#f7f4ef] p-4 text-sm">
                    <div className="text-[11px] uppercase tracking-[0.24em] text-black/45">Signup / onboarding</div>
                    <div className="mt-2 leading-7 text-black/70">
                      <div>Created: {store.created_at ? new Date(store.created_at).toLocaleString() : "Unknown"}</div>
                      <div>Updated: {store.updated_at ? new Date(store.updated_at).toLocaleString() : "Unknown"}</div>
                      <div>Vendor ID: {store.id}</div>
                    </div>
                  </div>
                  <div className="rounded-[20px] bg-[#f7f4ef] p-4 text-sm">
                    <div className="text-[11px] uppercase tracking-[0.24em] text-black/45">Branding</div>
                    <div className="mt-2 leading-7 text-black/70">
                      <div>Logo: {store.logo_url ?? "Not set"}</div>
                      <div>Banner: {store.banner_url ?? "Not set"}</div>
                      <div>Brand color: {store.brand_color ?? "Not set"}</div>
                    </div>
                  </div>
                </div>

                <details className="rounded-[20px] border border-black/5 bg-white p-4">
                  <summary className="cursor-pointer text-sm font-semibold text-[#102018]">View onboarding data</summary>
                  <pre className="mt-3 overflow-auto rounded-[16px] bg-[#102018] p-4 text-xs leading-6 text-white/80">
                    {JSON.stringify(store.onboarding_data ?? {}, null, 2)}
                  </pre>
                </details>

                <div className="flex flex-wrap gap-2">
                  {store.is_suspended ? (
                    <button type="button" className="secondary-button" onClick={() => handleUnsuspend(store.id)}>
                      Restore vendor
                    </button>
                  ) : (
                    <button type="button" className="secondary-button" onClick={() => handleSuspend(store.id)}>
                      Suspend vendor
                    </button>
                  )}
                  <button type="button" className="primary-button" onClick={() => handleDelete(store.id)}>
                    Delete vendor
                  </button>
                </div>
              </article>
            );
          })}

          {!stores.length ? <EmptyState title="No stores match this search." description="Try another search term." /> : null}
        </div>
      </section>
    </div>
  );
}
