import axios, { type AxiosError, type InternalAxiosRequestConfig } from "axios";

import { useAuthStore } from "@/store/auth";

const baseURL = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:8000/api";

export const api = axios.create({
  baseURL,
});

const refreshClient = axios.create({
  baseURL,
});

type RetryableConfig = InternalAxiosRequestConfig & {
  _retry?: boolean;
};

type RefreshResponse = {
  access_token: string;
  refresh_token: string;
};

let refreshPromise: Promise<RefreshResponse> | null = null;

function decodeJwtPayload(token: string): { exp?: number } | null {
  try {
    const payload = token.split(".")[1];
    if (!payload) return null;
    const normalized = payload.replace(/-/g, "+").replace(/_/g, "/");
    const padded = normalized.padEnd(Math.ceil(normalized.length / 4) * 4, "=");
    return JSON.parse(atob(padded));
  } catch {
    return null;
  }
}

function isTokenExpired(token: string | null): boolean {
  if (!token) return false;
  const payload = decodeJwtPayload(token);
  if (!payload?.exp) return false;
  return Date.now() >= payload.exp * 1000 - 15000;
}

async function refreshTokens(): Promise<RefreshResponse | null> {
  const refreshToken = localStorage.getItem("campuscart_refresh_token");
  if (!refreshToken) {
    useAuthStore.getState().clear();
    return null;
  }

  if (!refreshPromise) {
    refreshPromise = refreshClient
      .post<RefreshResponse>("/auth/refresh", { refresh_token: refreshToken })
      .then((response) => response.data)
      .finally(() => {
        refreshPromise = null;
      });
  }

  try {
    const response = await refreshPromise;
    if (!response) return null;
    useAuthStore.getState().setTokens(response.access_token, response.refresh_token);
    return response;
  } catch {
    useAuthStore.getState().clear();
    return null;
  }
}

function shouldSkipRefresh(url?: string) {
  return Boolean(url && (url.includes("/auth/login") || url.includes("/auth/register") || url.includes("/auth/refresh")));
}

api.interceptors.request.use((config) => {
  const requestUrl = config.url ?? "";
  if (shouldSkipRefresh(requestUrl)) {
    const token = localStorage.getItem("campuscart_access_token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  }

  const token = localStorage.getItem("campuscart_access_token");
  if (!token) return config;

  return (async () => {
    const activeToken = isTokenExpired(token) ? (await refreshTokens())?.access_token : token;
    if (activeToken) {
      config.headers.Authorization = `Bearer ${activeToken}`;
    }
    return config;
  })();
});

api.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as RetryableConfig | undefined;
    const status = error.response?.status;

    if (status !== 401 || !originalRequest || originalRequest._retry) {
      return Promise.reject(error);
    }

    const requestUrl = originalRequest.url ?? "";
    if (requestUrl.includes("/auth/login") || requestUrl.includes("/auth/register") || requestUrl.includes("/auth/refresh")) {
      return Promise.reject(error);
    }

    const refreshToken = localStorage.getItem("campuscart_refresh_token");
    if (!refreshToken) {
      useAuthStore.getState().clear();
      return Promise.reject(error);
    }

    originalRequest._retry = true;

    try {
      const response = await refreshClient.post<RefreshResponse>("/auth/refresh", {
        refresh_token: refreshToken,
      });
      useAuthStore.getState().setTokens(response.data.access_token, response.data.refresh_token);
      originalRequest.headers.Authorization = `Bearer ${response.data.access_token}`;
      return api(originalRequest);
    } catch (refreshError) {
      useAuthStore.getState().clear();
      return Promise.reject(refreshError);
    }
  },
);
