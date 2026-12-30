import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { PRIVATE_SCOPE } from "@/lib/queryClient";
import { fetchOrders, placeOrder } from "./api";

export const ordersKey = [PRIVATE_SCOPE, "orders"] as const;

export const useOrders = () => useQuery({ queryKey: ordersKey, queryFn: fetchOrders });

export function usePlaceOrder() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: placeOrder,
    onSettled: () => queryClient.invalidateQueries({ queryKey: ordersKey }),
  });
}
