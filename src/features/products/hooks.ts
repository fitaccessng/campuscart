import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { api } from "../../api/client";
import type { Product } from "../../types";

export function useProducts(query?: string, vendorId?: string, enabled = true) {
  return useQuery({
    queryKey: ["products", query, vendorId],
    enabled,
    retry: false,
    queryFn: async () => {
      const response = await api.get<Product[]>("/products", {
        params: {
          ...(query ? { q: query } : {}),
          ...(vendorId ? { vendor_id: vendorId } : {}),
        },
      });
      return response.data;
    },
  });
}

export function useCreateProduct() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (payload: Partial<Product> | FormData) => {
      const response = await api.post<Product>("/products", payload);
      return response.data;
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["products"] });
    },
  });
}

export function useProduct(productId?: string) {
  return useQuery({
    queryKey: ["product", productId],
    enabled: !!productId,
    retry: false,
    queryFn: async () => {
      const response = await api.get<Product>(`/products/${productId}`);
      return response.data;
    },
  });
}

export function useUpdateProduct() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ productId, payload }: { productId: string; payload: Partial<Product> | FormData }) => {
      const response = await api.patch<Product>(`/products/${productId}`, payload);
      return response.data;
    },
    onSuccess: async (product) => {
      await queryClient.invalidateQueries({ queryKey: ["products"] });
      await queryClient.invalidateQueries({ queryKey: ["product", product.id] });
    },
  });
}

export function useDeleteProduct() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (productId: string) => {
      await api.delete(`/products/${productId}`);
      return productId;
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["products"] });
    },
  });
}
