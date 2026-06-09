import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "axios";

import { api } from "../../api/client";
import { useAuthStore } from "../../store/auth";
import type { Notification, Vendor, WhatsAppSession } from "../../types";

export function useVendor() {
  const accessToken = useAuthStore((state) => state.accessToken);

  return useQuery({
    queryKey: ["vendor", "me"],
    enabled: !!accessToken,
    retry: false,
    queryFn: async () => {
      try {
        const response = await api.get<Vendor>("/vendors/me");
        return response.data;
      } catch (error) {
        if (axios.isAxiosError(error) && error.response?.status === 404) {
          return null;
        }
        throw error;
      }
    },
  });
}

export function useVendorById(vendorId?: string) {
  return useQuery({
    queryKey: ["vendor", vendorId],
    enabled: !!vendorId,
    retry: false,
    queryFn: async () => {
      try {
        const response = await api.get<Vendor>(`/vendors/${vendorId}`);
        return response.data;
      } catch (error) {
        if (axios.isAxiosError(error) && error.response?.status === 404) {
          return null;
        }
        throw error;
      }
    },
  });
}

export function useVendorBySlug(slug?: string) {
  return useQuery({
    queryKey: ["vendor", "slug", slug],
    enabled: !!slug,
    retry: false,
    queryFn: async () => {
      try {
        const response = await api.get<Vendor>(`/vendors/slug/${slug}`);
        return response.data;
      } catch (error) {
        if (axios.isAxiosError(error) && error.response?.status === 404) {
          return null;
        }
        throw error;
      }
    },
  });
}

export function useVendors(enabled = true) {
  const accessToken = useAuthStore((state) => state.accessToken);

  return useQuery({
    queryKey: ["vendors"],
    enabled: !!accessToken && enabled,
    retry: false,
    queryFn: async () => {
      try {
        const response = await api.get<Vendor[]>("/vendors");
        return response.data;
      } catch (error) {
        if (axios.isAxiosError(error) && error.response?.status === 403) {
          return [];
        }
        throw error;
      }
    },
  });
}

export function useWhatsAppSession() {
  const accessToken = useAuthStore((state) => state.accessToken);

  return useQuery({
    queryKey: ["whatsapp-session"],
    enabled: !!accessToken,
    retry: false,
    queryFn: async () => {
      try {
        const response = await api.get<WhatsAppSession>("/whatsapp/session");
        return response.data;
      } catch (error) {
        if (axios.isAxiosError(error) && error.response?.status === 404) {
          return null;
        }
        throw error;
      }
    },
  });
}

export function useCreateWhatsAppSession() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      const response = await api.post<WhatsAppSession>("/whatsapp/session");
      return response.data;
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["whatsapp-session"] });
    },
  });
}

export function useCreateVendor() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (payload: Partial<Vendor>) => {
      const response = await api.post<Vendor>("/vendors", payload);
      return response.data;
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["vendor", "me"] });
    },
  });
}

export function useUpdateVendor() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ vendorId, payload }: { vendorId: string; payload: Partial<Vendor> }) => {
      const response = await api.patch<Vendor>(`/vendors/${vendorId}`, payload);
      return response.data;
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["vendor", "me"] });
    },
  });
}

export function useNotifications() {
  const accessToken = useAuthStore((state) => state.accessToken);

  return useQuery({
    queryKey: ["notifications"],
    enabled: !!accessToken,
    retry: false,
    queryFn: async () => {
      const response = await api.get<Notification[]>("/notifications");
      return response.data;
    },
  });
}

export function useMarkNotificationRead() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (notificationId: string) => {
      const response = await api.patch<Notification>(`/notifications/${notificationId}`);
      return response.data;
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["notifications"] });
    },
  });
}
