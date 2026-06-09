import { useMemo, useState } from "react";
import { Link } from "react-router-dom";

import { EmptyState, ErrorState, LoadingState, PageHeader } from "@/components";
import { useAdminUsers, useBulkSuspendUsers, useBulkUnsuspendUsers, useBulkUpdateUserRole } from "@/features/admin/hooks";

export default function UsersManagementPage() {
  const { data: userRows = [], isLoading, isError, error, refetch } = useAdminUsers();
  const bulkSuspendUsers = useBulkSuspendUsers();
  const bulkUnsuspendUsers = useBulkUnsuspendUsers();
  const bulkUpdateUserRole = useBulkUpdateUserRole();
  const [query, setQuery] = useState("");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [status, setStatus] = useState<string | null>(null);
  const [roleTarget, setRoleTarget] = useState<"customer" | "vendor" | "admin">("customer");

  const users = useMemo(
    () =>
      userRows.filter((user) => {
        const vendor = user.vendor;
        const onboarding = vendor?.onboarding_data ? JSON.stringify(vendor.onboarding_data) : "";
        const haystack = [
          user.full_name,
          user.email ?? "",
          user.phone ?? "",
          user.role ?? "",
          vendor?.store_name ?? "",
          vendor?.slug ?? "",
          vendor?.whatsapp_number ?? "",
          vendor?.category ?? "",
          vendor?.location ?? "",
          onboarding,
        ]
          .join(" ")
          .toLowerCase();
        return haystack.includes(query.toLowerCase());
      }),
    [query, userRows],
  );

  const selectedUsers = users.filter((user) => selectedIds.includes(user.id));
  const selectedMutableUsers = selectedUsers.filter((user) => user.role !== "admin");
  const selectedAdminCount = selectedUsers.length - selectedMutableUsers.length;
  const selectedSuspendedIds = selectedMutableUsers.filter((user) => user.is_suspended).map((user) => user.id);
  const selectedActiveIds = selectedMutableUsers.filter((user) => !user.is_suspended).map((user) => user.id);

  const toggleUser = (userId: string) => {
    setSelectedIds((current) => (current.includes(userId) ? current.filter((id) => id !== userId) : [...current, userId]));
  };

  const toggleAllVisible = () => {
    if (selectedIds.length === users.length) {
      setSelectedIds([]);
      return;
    }
    setSelectedIds(users.map((user) => user.id));
  };

  const clearSelection = () => setSelectedIds([]);

  const handleCopySelectedEmails = async () => {
    const emails = selectedUsers.map((user) => user.email).filter((email): email is string => Boolean(email));
    if (!emails.length) {
      setStatus("Select at least one user with an email address to copy.");
      return;
    }

    try {
      await navigator.clipboard.writeText(emails.join("\n"));
      setStatus(`${emails.length} email${emails.length === 1 ? "" : "s"} copied to clipboard.`);
    } catch {
      setStatus("Unable to copy automatically. Your browser may be blocking clipboard access.");
    }
  };

  const handleBulkSuspend = async () => {
    if (!selectedActiveIds.length) return;
    const reason = window.prompt("Enter a suspension reason for the selected users:", "Policy violation or pending review");
    if (reason === null) return;
    setStatus(null);
    try {
      const response = await bulkSuspendUsers.mutateAsync({ user_ids: selectedActiveIds, reason });
      setStatus(`${response.affected_count} user${response.affected_count === 1 ? "" : "s"} suspended successfully.`);
      clearSelection();
    } catch (mutationError) {
      setStatus(mutationError instanceof Error ? mutationError.message : "Unable to suspend selected users.");
    }
  };

  const handleBulkUnsuspend = async () => {
    if (!selectedSuspendedIds.length) return;
    setStatus(null);
    try {
      const response = await bulkUnsuspendUsers.mutateAsync({ user_ids: selectedSuspendedIds });
      setStatus(`${response.affected_count} user${response.affected_count === 1 ? "" : "s"} restored successfully.`);
      clearSelection();
    } catch (mutationError) {
      setStatus(mutationError instanceof Error ? mutationError.message : "Unable to restore selected users.");
    }
  };

  const handleBulkRoleUpdate = async () => {
    if (!selectedMutableUsers.length) return;
    const confirmed = window.confirm(`Update ${selectedMutableUsers.length} selected user${selectedMutableUsers.length === 1 ? "" : "s"} to the ${roleTarget} role?`);
    if (!confirmed) return;
    setStatus(null);
    try {
      const response = await bulkUpdateUserRole.mutateAsync({
        user_ids: selectedMutableUsers.map((user) => user.id),
        role: roleTarget,
      });
      setStatus(`${response.affected_count} user${response.affected_count === 1 ? "" : "s"} updated to ${roleTarget}.`);
      clearSelection();
    } catch (mutationError) {
      setStatus(mutationError instanceof Error ? mutationError.message : "Unable to update selected users.");
    }
  };

  if (isLoading) return <LoadingState message="Loading admin users..." />;
  if (isError) return <ErrorState message={error instanceof Error ? error.message : "Unable to load admin users."} retry={() => refetch()} />;

  return (
    <div className="space-y-6">
      <PageHeader
        kicker="User directory"
        title="All users and their linked vendor details."
        copy="This view includes signup details, role, suspension state, timestamps, onboarding data, and bulk moderation actions for selected accounts."
      />

      <section className="panel space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <input className="input-field max-w-xl" placeholder="Search users, phone numbers, stores, or onboarding data..." value={query} onChange={(event) => setQuery(event.target.value)} />
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" className="secondary-button" onClick={toggleAllVisible}>
              {selectedIds.length === users.length && users.length ? "Clear selection" : "Select all visible"}
            </button>
            <div className="chip">{users.length} records</div>
          </div>
        </div>

        {selectedIds.length ? (
          <div className="rounded-[24px] border border-[#8A5A3C]/20 bg-[#F6F1E8] p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-[0.24em] text-black/45">Bulk selection</div>
                <div className="mt-1 text-sm text-black/65">
                  {selectedIds.length} selected, {selectedMutableUsers.length} actionable, {selectedAdminCount} admin account{selectedAdminCount === 1 ? "" : "s"} excluded.
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                <button type="button" className="secondary-button" onClick={handleCopySelectedEmails}>
                  Copy selected emails
                </button>
                <button type="button" className="secondary-button" onClick={clearSelection}>
                  Clear selection
                </button>
              </div>
            </div>
          </div>
        ) : null}

        {selectedMutableUsers.length ? (
          <div className="rounded-[24px] border border-[#102018]/10 bg-white/80 p-4 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-[0.24em] text-black/45">Bulk actions</div>
                <div className="mt-1 text-sm text-black/65">
                  Apply a role change or moderation action to the selected non-admin accounts.
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <select className="input-field min-w-[180px]" value={roleTarget} onChange={(event) => setRoleTarget(event.target.value as "customer" | "vendor" | "admin")}>
                  <option value="customer">Set role: customer</option>
                  <option value="vendor">Set role: vendor</option>
                  <option value="admin">Set role: admin</option>
                </select>
                <button type="button" className="secondary-button" onClick={handleBulkRoleUpdate}>
                  Apply role change
                </button>
                <button type="button" className="secondary-button" onClick={handleBulkSuspend} disabled={!selectedActiveIds.length}>
                  Suspend selected
                </button>
                <button type="button" className="secondary-button" onClick={handleBulkUnsuspend} disabled={!selectedSuspendedIds.length}>
                  Restore selected
                </button>
              </div>
            </div>
            {selectedAdminCount ? (
              <div className="mt-3 rounded-[18px] border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
                Admin accounts stay selected for review, but bulk actions only run on non-admin users.
              </div>
            ) : null}
          </div>
        ) : null}

        {status ? <div className="rounded-[22px] border border-[#8A5A3C]/20 bg-[#F6F1E8] px-4 py-3 text-sm text-[#102018]">{status}</div> : null}

        <div className="grid gap-4 xl:grid-cols-2">
          {users.map((user) => {
            const vendor = user.vendor;
            return (
              <article key={user.id} className={`rounded-[24px] border bg-white/80 p-5 shadow-sm space-y-4 ${selectedIds.includes(user.id) ? "border-[#8A5A3C]/30 ring-2 ring-[#8A5A3C]/10" : "border-black/5"}`}>
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      className="mt-1 h-4 w-4 rounded border-black/20 text-[#102018] focus:ring-[#102018]/20"
                      checked={selectedIds.includes(user.id)}
                      onChange={() => toggleUser(user.id)}
                    />
                    <div>
                      <div className="text-[11px] uppercase tracking-[0.24em] text-black/45">User</div>
                      <h3 className="mt-2 text-xl font-semibold">{user.full_name}</h3>
                      <div className="mt-1 text-sm text-black/55">
                        {user.email ?? "No email"} · {user.phone ?? "No phone"}
                      </div>
                    </div>
                  </label>
                  <div className="flex flex-wrap gap-2">
                    <span className="chip">{user.role}</span>
                    <span className={`chip ${user.is_suspended ? "border-rose-200 bg-rose-50 text-rose-700" : ""}`}>
                      {user.is_suspended ? "Suspended" : "Active"}
                    </span>
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-[20px] bg-[#f7f4ef] p-4">
                      <div className="text-[11px] uppercase tracking-[0.24em] text-black/45">Signup</div>
                      <div className="mt-2 text-sm leading-7 text-black/70">
                        <div>Created: {user.created_at ? new Date(user.created_at).toLocaleString() : "Unknown"}</div>
                        <div>Updated: {user.updated_at ? new Date(user.updated_at).toLocaleString() : "Unknown"}</div>
                        <div>Suspended: {user.is_suspended ? "Yes" : "No"}</div>
                        <div>Suspended reason: {user.suspended_reason ?? "None"}</div>
                        <div>User ID: {user.id}</div>
                      </div>
                    </div>

                  <div className="rounded-[20px] bg-[#f7f4ef] p-4">
                    <div className="text-[11px] uppercase tracking-[0.24em] text-black/45">Vendor link</div>
                    {vendor ? (
                      <div className="mt-2 text-sm leading-7 text-black/70">
                        <div>Store: {vendor.store_name}</div>
                        <div>Slug: {vendor.slug ?? "Not set"}</div>
                        <div>WhatsApp: {vendor.whatsapp_number ?? "Not set"}</div>
                        <div>Category: {vendor.category ?? "Not set"}</div>
                        <div>Location: {vendor.location ?? "Not set"}</div>
                        <div>Theme: {vendor.theme_id ?? "Not set"}</div>
                        <div>Brand color: {vendor.brand_color ?? "Not set"}</div>
                        <div>Status: {vendor.is_suspended ? "Suspended" : "Active"}</div>
                      </div>
                    ) : (
                      <div className="mt-2 text-sm text-black/55">No vendor record linked to this user.</div>
                    )}
                  </div>
                </div>

                {vendor ? (
                  <details className="rounded-[20px] border border-black/5 bg-white p-4">
                    <summary className="cursor-pointer text-sm font-semibold text-[#102018]">View onboarding data</summary>
                    <pre className="mt-3 overflow-auto rounded-[16px] bg-[#102018] p-4 text-xs leading-6 text-white/80">
                      {JSON.stringify(vendor.onboarding_data ?? {}, null, 2)}
                    </pre>
                  </details>
                ) : null}

                <div className="flex flex-wrap gap-2">
                  {vendor?.slug ? (
                    <Link to={`/shop/${vendor.slug}`} className="secondary-button">
                      View storefront
                    </Link>
                  ) : null}
                </div>
              </article>
            );
          })}
        </div>

        {!users.length ? <EmptyState title="No users found" description="Try a different search term." /> : null}
      </section>
    </div>
  );
}
