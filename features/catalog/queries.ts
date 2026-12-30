import { queryOptions, useQueries, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api";
import { services } from "@/lib/config";
import type { Product } from "./types";

const productKeys = {
  list: ["products", "list"] as const,
  detail: (id: number) => ["products", "detail", id] as const,
};

const productQuery = (id: number) =>
  queryOptions({
    queryKey: productKeys.detail(id),
    queryFn: () => apiFetch<Product>(services.product, `/api/products/${id}`),
  });

export function useProducts() {
  const queryClient = useQueryClient();
  return useQuery({
    queryKey: productKeys.list,
    queryFn: async () => {
      const products = await apiFetch<Product[]>(services.product, "/api/products");
      // Product, cart and order pages can then show these products without another request.
      products.forEach((product) => queryClient.setQueryData(productKeys.detail(product.id), product));
      return products;
    },
  });
}

export const useProduct = (id: number) => useQuery(productQuery(id));

/** Loads several products by ID. Each one is requested once and shared through the cache. */
export function useProductsById(ids: number[]) {
  const uniqueIds = [...new Set(ids)];
  const results = useQueries({ queries: uniqueIds.map(productQuery) });
  return new Map(uniqueIds.map((id, index) => [id, results[index]]));
}
