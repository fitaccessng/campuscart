import { useMutation } from "@tanstack/react-query";

import { api } from "../../api/client";

export function useInitPayment() {
  return useMutation({
    mutationFn: async (order_id: string) => {
      const response = await api.post("/payments/init", { order_id });
      return response.data as { reference: string; status: string; authorization_url?: string };
    },
  });
}
