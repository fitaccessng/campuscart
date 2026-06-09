import { useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";

export function useLiveNotifications(enabled = true) {
  const queryClient = useQueryClient();

  useEffect(() => {
    if (!enabled || typeof window === "undefined" || typeof WebSocket === "undefined") {
      return;
    }

    const socketBase = import.meta.env.VITE_WS_BASE_URL ?? "ws://localhost:8000/ws";
    let socket: WebSocket | null = null;
    let cancelled = false;
    const timeout = window.setTimeout(() => {
      if (cancelled) return;
      socket = new WebSocket(`${socketBase}/notifications`);
      socket.onmessage = () => {
        void queryClient.invalidateQueries({ queryKey: ["notifications"] });
      };
    }, 150);

    return () => {
      cancelled = true;
      window.clearTimeout(timeout);
      if (socket && socket.readyState === WebSocket.OPEN) {
        socket.close();
      }
    };
  }, [enabled, queryClient]);
}
