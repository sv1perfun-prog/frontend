import { useIsMutating, useMutation, useQueryClient } from "@tanstack/react-query";
import { ordersKey } from "@/features/orders/queries";
import { checkout } from "./checkout";

const checkoutKey = ["checkout"] as const;

export function useCheckout() {
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationKey: checkoutKey,
    mutationFn: checkout,
    onSettled: () => queryClient.invalidateQueries({ queryKey: ordersKey }),
  });
  // Also true after the user left the page and came back while the orders are still being sent.
  const isRunning = useIsMutating({ mutationKey: checkoutKey }) > 0;
  return { start: () => mutation.mutate(), result: mutation.data, isRunning };
}
