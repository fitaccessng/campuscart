import { useMutation, useQuery } from "@tanstack/react-query";

import { api } from "../../api/client";
import { useAuthStore } from "../../store/auth";
import type { LoginPayload } from "@/lib/authIdentity";

type TokenResponse = {
  access_token: string;
  refresh_token: string;
};

export function useRegister() {
  const setTokens = useAuthStore((state) => state.setTokens);
  return useMutation({
    mutationFn: async (payload: Record<string, string>) => {
      const response = await api.post<TokenResponse>("/auth/register", payload);
      return response.data;
    },
    onSuccess: (data) => setTokens(data.access_token, data.refresh_token),
  });
}

export function useLogin() {
  const setTokens = useAuthStore((state) => state.setTokens);
  return useMutation({
    mutationFn: async (payload: LoginPayload) => {
      const response = await api.post<TokenResponse>("/auth/login", payload);
      return response.data;
    },
    onSuccess: (data) => setTokens(data.access_token, data.refresh_token),
  });
}

export function usePasswordReset() {
  return useMutation({
    mutationFn: async (payload: { email?: string; phone?: string }) => {
      const response = await api.post<{ sent: boolean }>("/auth/password-reset", payload);
      return response.data;
    },
  });
}

export function useAccountStatus() {
  return useMutation({
    mutationFn: async (phone: string) => {
      const response = await api.get<{ exists: boolean }>("/auth/account-status", { params: { phone } });
      return response.data;
    },
  });
}

export function useMe() {
  const accessToken = useAuthStore((state) => state.accessToken);
  return useQuery({
    queryKey: ["auth", "me"],
    enabled: !!accessToken,
    retry: false,
    queryFn: async () => {
      const response = await api.get<{ id: string; email?: string | null; phone?: string | null; role: string; full_name: string }>("/auth/me");
      return response.data;
    },
  });
}
