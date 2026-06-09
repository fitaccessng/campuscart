import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { api } from "@/api/client";
import type { AdminAuditLog, AdminUser, AdminVendor } from "@/types";

type VendorSuspensionPayload = {
  reason?: string;
};

type BulkVendorActionPayload = {
  vendor_ids: string[];
  reason?: string;
};

type VendorDeletionResponse = {
  detail: string;
  vendor_id: string;
  owner_id: string;
};

type BulkVendorActionResponse = {
  detail: string;
  affected_vendor_ids: string[];
  affected_count: number;
};

type BulkUserActionPayload = {
  user_ids: string[];
  reason?: string;
};

type BulkUserRolePayload = {
  user_ids: string[];
  role: "admin" | "vendor" | "customer";
};

type BulkUserActionResponse = {
  detail: string;
  affected_user_ids: string[];
  affected_count: number;
};

type AuditLogFilters = {
  action?: string | null;
  startDate?: string | null;
  endDate?: string | null;
};

export function useAdminUsers(enabled = true) {
  return useQuery({
    queryKey: ["admin", "users"],
    enabled,
    retry: false,
    queryFn: async () => {
      const response = await api.get<AdminUser[]>("/admin/users");
      return response.data;
    },
  });
}

export function useAdminVendors(enabled = true) {
  return useQuery({
    queryKey: ["admin", "vendors"],
    enabled,
    retry: false,
    queryFn: async () => {
      const response = await api.get<AdminVendor[]>("/admin/vendors");
      return response.data;
    },
  });
}

export function useSuspendVendor() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ vendorId, payload }: { vendorId: string; payload: VendorSuspensionPayload }) => {
      const response = await api.patch<AdminVendor>(`/admin/vendors/${vendorId}/suspend`, payload);
      return response.data;
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["admin", "users"] });
      await queryClient.invalidateQueries({ queryKey: ["admin", "vendors"] });
      await queryClient.invalidateQueries({ queryKey: ["vendors"] });
      await queryClient.invalidateQueries({ queryKey: ["vendor"] });
    },
  });
}

export function useUnsuspendVendor() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (vendorId: string) => {
      const response = await api.post<AdminVendor>(`/admin/vendors/${vendorId}/unsuspend`);
      return response.data;
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["admin", "users"] });
      await queryClient.invalidateQueries({ queryKey: ["admin", "vendors"] });
      await queryClient.invalidateQueries({ queryKey: ["vendors"] });
      await queryClient.invalidateQueries({ queryKey: ["vendor"] });
    },
  });
}

export function useDeleteVendor() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (vendorId: string) => {
      const response = await api.delete<VendorDeletionResponse>(`/admin/vendors/${vendorId}`);
      return response.data;
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["admin", "users"] });
      await queryClient.invalidateQueries({ queryKey: ["admin", "vendors"] });
      await queryClient.invalidateQueries({ queryKey: ["vendors"] });
      await queryClient.invalidateQueries({ queryKey: ["vendor"] });
    },
  });
}

export function useBulkSuspendVendors() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (payload: BulkVendorActionPayload) => {
      const response = await api.post<BulkVendorActionResponse>("/admin/vendors/bulk-suspend", payload);
      return response.data;
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["admin", "users"] });
      await queryClient.invalidateQueries({ queryKey: ["admin", "vendors"] });
      await queryClient.invalidateQueries({ queryKey: ["admin", "audit-logs"] });
      await queryClient.invalidateQueries({ queryKey: ["vendors"] });
      await queryClient.invalidateQueries({ queryKey: ["vendor"] });
    },
  });
}

export function useBulkUnsuspendVendors() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (payload: BulkVendorActionPayload) => {
      const response = await api.post<BulkVendorActionResponse>("/admin/vendors/bulk-unsuspend", payload);
      return response.data;
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["admin", "users"] });
      await queryClient.invalidateQueries({ queryKey: ["admin", "vendors"] });
      await queryClient.invalidateQueries({ queryKey: ["admin", "audit-logs"] });
      await queryClient.invalidateQueries({ queryKey: ["vendors"] });
      await queryClient.invalidateQueries({ queryKey: ["vendor"] });
    },
  });
}

export function useBulkDeleteVendors() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (payload: BulkVendorActionPayload) => {
      const response = await api.post<BulkVendorActionResponse>("/admin/vendors/bulk-delete", payload);
      return response.data;
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["admin", "users"] });
      await queryClient.invalidateQueries({ queryKey: ["admin", "vendors"] });
      await queryClient.invalidateQueries({ queryKey: ["admin", "audit-logs"] });
      await queryClient.invalidateQueries({ queryKey: ["vendors"] });
      await queryClient.invalidateQueries({ queryKey: ["vendor"] });
    },
  });
}

export function useAdminAuditLogs(filters: AuditLogFilters = {}, enabled = true) {
  return useQuery({
    queryKey: ["admin", "audit-logs", filters],
    enabled,
    retry: false,
    queryFn: async () => {
      const response = await api.get<AdminAuditLog[]>("/admin/audit-logs", {
        params: {
          action: filters.action || undefined,
          start_date: filters.startDate || undefined,
          end_date: filters.endDate || undefined,
        },
      });
      return response.data;
    },
  });
}

export function useBulkSuspendUsers() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (payload: BulkUserActionPayload) => {
      const response = await api.post<BulkUserActionResponse>("/admin/users/bulk-suspend", payload);
      return response.data;
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["admin", "users"] });
      await queryClient.invalidateQueries({ queryKey: ["admin", "audit-logs"] });
      await queryClient.invalidateQueries({ queryKey: ["vendors"] });
      await queryClient.invalidateQueries({ queryKey: ["vendor"] });
    },
  });
}

export function useBulkUnsuspendUsers() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (payload: BulkUserActionPayload) => {
      const response = await api.post<BulkUserActionResponse>("/admin/users/bulk-unsuspend", payload);
      return response.data;
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["admin", "users"] });
      await queryClient.invalidateQueries({ queryKey: ["admin", "audit-logs"] });
      await queryClient.invalidateQueries({ queryKey: ["vendors"] });
      await queryClient.invalidateQueries({ queryKey: ["vendor"] });
    },
  });
}

export function useBulkUpdateUserRole() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (payload: BulkUserRolePayload) => {
      const response = await api.post<BulkUserActionResponse>("/admin/users/bulk-role", payload);
      return response.data;
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["admin", "users"] });
      await queryClient.invalidateQueries({ queryKey: ["admin", "audit-logs"] });
      await queryClient.invalidateQueries({ queryKey: ["vendors"] });
      await queryClient.invalidateQueries({ queryKey: ["vendor"] });
    },
  });
}
