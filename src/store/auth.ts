import { create } from "zustand";

type AuthState = {
  accessToken: string | null;
  setTokens: (accessToken: string, refreshToken: string) => void;
  clear: () => void;
};

export const useAuthStore = create<AuthState>((set) => ({
  accessToken: localStorage.getItem("campuscart_access_token"),
  setTokens: (accessToken, refreshToken) => {
    localStorage.setItem("campuscart_access_token", accessToken);
    localStorage.setItem("campuscart_refresh_token", refreshToken);
    set({ accessToken });
  },
  clear: () => {
    localStorage.removeItem("campuscart_access_token");
    localStorage.removeItem("campuscart_refresh_token");
    set({ accessToken: null });
  },
}));
