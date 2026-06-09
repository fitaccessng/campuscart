import { useMutation, useQuery } from "@tanstack/react-query";

import { api } from "../../api/client";
import { useAuthStore } from "../../store/auth";
import type { Order } from "../../types";

export function useOrders() {
  const accessToken = useAuthStore((state) => state.accessToken);

  return useQuery({
    queryKey: ["orders"],
    enabled: !!accessToken,
    retry: false,
    queryFn: async () => {
      const response = await api.get<Order[]>("/orders");
      return response.data;
    },
  });
}

export function useOrder(orderId?: string) {
  const accessToken = useAuthStore((state) => state.accessToken);

  return useQuery({
    queryKey: ["order", orderId],
    enabled: !!accessToken && !!orderId,
    retry: false,
    queryFn: async () => {
      const response = await api.get<Order>(`/orders/${orderId}`);
      return response.data;
    },
  });
}

export function useUpdateOrder() {
  return useMutation({
    mutationFn: async ({ orderId, status }: { orderId: string; status: string }) => {
      const response = await api.patch<Order>(`/orders/${orderId}`, { status });
      return response.data;
    },
  });
}

export function useCreateOrder() {
  return useMutation({
    mutationFn: async (payload: { items: Array<{ product_id: string; quantity: number }>; customer_note?: string }) => {
      const response = await api.post<Order>("/orders", payload);
      return response.data;
    },
  });
}
