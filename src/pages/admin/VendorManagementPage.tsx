import { useMemo, useState } from "react";
import { Link } from "react-router-dom";

import { EmptyState, ErrorState, LoadingState, PageHeader } from "@/components";
import {
  useAdminVendors,
  useBulkDeleteVendors,
  useBulkSuspendVendors,
  useBulkUnsuspendVendors,
  useDeleteVendor,
  useSuspendVendor,
  useUnsuspendVendor,
} from "@/features/admin/hooks";
import { useMe } from "@/features/auth/hooks";

export default function VendorManagementPage() {
  const { data: me } = useMe();
  const { data: vendorRows = [], isLoading, isError, error, refetch } = useAdminVendors(me?.role === "admin");
  const suspendVendor = useSuspendVendor();
  const unsuspendVendor = useUnsuspendVendor();
  const deleteVendor = useDeleteVendor();
  const bulkSuspendVendors = useBulkSuspendVendors();
  const bulkUnsuspendVendors = useBulkUnsuspendVendors();
  const bulkDeleteVendors = useBulkDeleteVendors();
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<string | null>(null);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const vendors = useMemo(
    () =>
      vendorRows.filter((vendor) => {
        const onboarding = vendor.onboarding_data ? JSON.stringify(vendor.onboarding_data) : "";
        const haystack = [
          vendor.store_name,
          vendor.slug ?? "",
          vendor.whatsapp_number ?? "",
          vendor.category ?? "",
          vendor.location ?? "",
          vendor.template_id ?? "",
          vendor.theme_id ?? "",
          vendor.suspended_reason ?? "",
          vendor.owner?.full_name ?? "",
          vendor.owner?.email ?? "",
          vendor.owner?.phone ?? "",
          onboarding,
        ]
          .join(" ")
          .toLowerCase();
        return haystack.includes(query.toLowerCase());
      }),
    [query, vendorRows],
  );

  const selectedVendors = vendors.filter((vendor) => selectedIds.includes(vendor.id));
  const selectedSuspendedIds = selectedVendors.filter((vendor) => vendor.is_suspended).map((vendor) => vendor.id);
  const selectedActiveIds = selectedVendors.filter((vendor) => !vendor.is_suspended).map((vendor) => vendor.id);

  const toggleVendor = (vendorId: string) => {
    setSelectedIds((current) =>
      current.includes(vendorId) ? current.filter((id) => id !== vendorId) : [...current, vendorId],
    );
  };

  const toggleAllVisible = () => {
    if (selectedIds.length === vendors.length) {
      setSelectedIds([]);
      return;
    }
    setSelectedIds(vendors.map((vendor) => vendor.id));
  };

  const clearSelection = () => setSelectedIds([]);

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

  const handleBulkSuspend = async () => {
    if (!selectedActiveIds.length) return;
    const reason = window.prompt("Enter a suspension reason for the selected vendors:", "Policy violation or pending review");
    if (reason === null) return;
    setStatus(null);
    try {
      const response = await bulkSuspendVendors.mutateAsync({ vendor_ids: selectedActiveIds, reason });
      setStatus(`${response.affected_count} vendor${response.affected_count === 1 ? "" : "s"} suspended successfully.`);
      clearSelection();
    } catch (mutationError) {
      setStatus(mutationError instanceof Error ? mutationError.message : "Unable to suspend selected vendors.");
    }
  };

  const handleBulkUnsuspend = async () => {
    if (!selectedSuspendedIds.length) return;
    setStatus(null);
    try {
      const response = await bulkUnsuspendVendors.mutateAsync({ vendor_ids: selectedSuspendedIds });
      setStatus(`${response.affected_count} vendor${response.affected_count === 1 ? "" : "s"} restored successfully.`);
      clearSelection();
    } catch (mutationError) {
      setStatus(mutationError instanceof Error ? mutationError.message : "Unable to restore selected vendors.");
    }
  };

  const handleBulkDelete = async () => {
    if (!selectedIds.length) return;
    const confirmed = window.confirm(`Delete ${selectedIds.length} selected vendor${selectedIds.length === 1 ? "" : "s"}? This cannot be undone.`);
    if (!confirmed) return;
    setStatus(null);
    try {
      const response = await bulkDeleteVendors.mutateAsync({ vendor_ids: selectedIds });
      setStatus(`${response.affected_count} vendor${response.affected_count === 1 ? "" : "s"} deleted successfully.`);
      clearSelection();
    } catch (mutationError) {
      setStatus(mutationError instanceof Error ? mutationError.message : "Unable to delete selected vendors.");
    }
  };

  if (isLoading) return <LoadingState message="Loading vendor moderation..." />;
  if (isError) return <ErrorState message={error instanceof Error ? error.message : "Unable to load vendor moderation."} retry={() => refetch()} />;

  return (
    <div className="space-y-6">
      <PageHeader
        kicker="Vendor management"
        title={`Search vendors, moderate accounts, and apply bulk actions${me?.role ? ` as ${me.role}` : ""}.`}
        copy="This screen exposes the full vendor record, linked owner details, onboarding data, and moderation controls."
      />

      <section className="panel space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <input className="input-field max-w-xl" placeholder="Search vendors..." value={query} onChange={(event) => setQuery(event.target.value)} />
          <div className="flex flex-wrap gap-2">
            <button type="button" className="secondary-button" onClick={toggleAllVisible}>
              {selectedIds.length === vendors.length && vendors.length ? "Clear selection" : "Select all visible"}
            </button>
            <div className="chip">{vendors.length} records</div>
          </div>
        </div>

        {selectedIds.length ? (
          <div className="rounded-[24px] border border-[#8A5A3C]/20 bg-[#F6F1E8] p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-[0.24em] text-black/45">Bulk actions</div>
                <div className="mt-1 text-sm text-black/65">
                  {selectedIds.length} selected, {selectedActiveIds.length} active, {selectedSuspendedIds.length} suspended.
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                <button type="button" className="secondary-button" onClick={handleBulkSuspend} disabled={!selectedActiveIds.length}>
                  Suspend selected
                </button>
                <button type="button" className="secondary-button" onClick={handleBulkUnsuspend} disabled={!selectedSuspendedIds.length}>
                  Restore selected
                </button>
                <button type="button" className="primary-button" onClick={handleBulkDelete}>
                  Delete selected
                </button>
              </div>
            </div>
          </div>
        ) : null}

        {status ? <div className="rounded-[22px] border border-[#8A5A3C]/20 bg-[#F6F1E8] px-4 py-3 text-sm text-[#102018]">{status}</div> : null}

        <div className="grid gap-4 xl:grid-cols-2">
          {vendors.map((vendor) => {
            const storeSlug = vendor.slug ?? vendor.store_name.toLowerCase().replace(/\s+/g, "-");
            return (
              <article key={vendor.id} className="rounded-[24px] border border-black/5 bg-white/80 p-5 shadow-sm space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      className="mt-1 h-4 w-4 rounded border-black/20 text-[#102018] focus:ring-[#102018]/20"
                      checked={selectedIds.includes(vendor.id)}
                      onChange={() => toggleVendor(vendor.id)}
                    />
                    <div>
                      <div className="text-[11px] uppercase tracking-[0.24em] text-black/45">Vendor</div>
                      <h3 className="mt-2 text-xl font-semibold">{vendor.store_name}</h3>
                      <div className="mt-1 text-sm text-black/55">
                        {vendor.slug ?? "No slug"} · {vendor.whatsapp_number ?? "No WhatsApp set"}
                      </div>
                    </div>
                  </label>
                  <div className="flex flex-wrap gap-2">
                    <span className={`chip ${vendor.is_suspended ? "border-rose-200 bg-rose-50 text-rose-700" : ""}`}>
                      {vendor.is_suspended ? "Suspended" : "Live"}
                    </span>
                    <Link to={`/shop/${storeSlug}`} className="secondary-button">
                      View Store
                    </Link>
                  </div>
                </div>

                <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
                  <div className="rounded-[20px] bg-[#f7f4ef] p-4 text-sm">
                    <div className="text-[11px] uppercase tracking-[0.24em] text-black/45">Owner</div>
                    <div className="mt-2 font-semibold">{vendor.owner?.full_name ?? "Unknown owner"}</div>
                    <div className="text-black/55">{vendor.owner?.email ?? vendor.owner?.phone ?? "No login contact"}</div>
                  </div>
                  <div className="rounded-[20px] bg-[#f7f4ef] p-4 text-sm">
                    <div className="text-[11px] uppercase tracking-[0.24em] text-black/45">Store data</div>
                    <div className="mt-2 font-semibold">{vendor.category ?? "No category"}</div>
                    <div className="text-black/55">{vendor.location ?? "No location"}</div>
                    <div className="mt-2 text-black/55">Template: {vendor.template_id ?? "No template selected"}</div>
                    <div className="mt-2 text-black/55">Theme: {vendor.theme_id ?? "No theme selected"}</div>
                  </div>
                  <div className="rounded-[20px] bg-[#f7f4ef] p-4 text-sm">
                    <div className="text-[11px] uppercase tracking-[0.24em] text-black/45">Moderation</div>
                    <div className="mt-2 font-semibold">{vendor.is_suspended ? "Suspended" : "Active"}</div>
                    <div className="text-black/55">Reason: {vendor.suspended_reason ?? "No suspension reason"}</div>
                  </div>
                  <div className="rounded-[20px] bg-[#f7f4ef] p-4 text-sm">
                    <div className="text-[11px] uppercase tracking-[0.24em] text-black/45">Created</div>
                    <div className="mt-2 font-semibold">{vendor.created_at ? new Date(vendor.created_at).toLocaleString() : "Unknown"}</div>
                    <div className="text-black/55">{vendor.template_id ?? "No template set"}</div>
                    <div className="text-black/55">{vendor.theme_id ?? "No theme set"}</div>
                  </div>
                </div>

                <details className="rounded-[20px] border border-black/5 bg-white p-4">
                  <summary className="cursor-pointer text-sm font-semibold text-[#102018]">View onboarding data</summary>
                  <pre className="mt-3 overflow-auto rounded-[16px] bg-[#102018] p-4 text-xs leading-6 text-white/80">
                    {JSON.stringify(vendor.onboarding_data ?? {}, null, 2)}
                  </pre>
                </details>

                <div className="flex flex-wrap gap-2">
                  {vendor.is_suspended ? (
                    <button type="button" className="secondary-button" onClick={() => handleUnsuspend(vendor.id)}>
                      Restore vendor
                    </button>
                  ) : (
                    <button type="button" className="secondary-button" onClick={() => handleSuspend(vendor.id)}>
                      Suspend vendor
                    </button>
                  )}
                  <button type="button" className="primary-button" onClick={() => handleDelete(vendor.id)}>
                    Delete vendor
                  </button>
                </div>
              </article>
            );
          })}

          {!vendors.length ? <EmptyState title="No vendors match this search." description="Try another search term." /> : null}
        </div>
      </section>
    </div>
  );
}
