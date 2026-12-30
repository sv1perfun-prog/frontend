import { placeOrder } from "@/features/orders/api";
import { ApiError, NETWORK_ERROR } from "@/lib/api";
import { useCartStore } from "./store";

export type CheckoutResult = {
  placed: number;
  /** Products that no longer exist. They stay in the cart until the user removes them. */
  unavailable: number[];
  /** Why the checkout stopped early, or null when every line was processed. */
  stoppedBy: string | null;
};

const describe = (error: unknown) => {
  if (error instanceof ApiError && error.status === NETWORK_ERROR) {
    return "The connection was lost, so the last item may or may not have been ordered. Check My orders before you try again.";
  }
  return error instanceof Error ? error.message : "Request failed.";
};

/**
 * Orders the cart. The backend accepts one unit per order, so units are sent one by one and each
 * leaves the cart as soon as it is ordered. A second attempt then never repeats a placed order.
 */
export async function checkout(): Promise<CheckoutResult> {
  const { items, takeOne } = useCartStore.getState();
  const result: CheckoutResult = { placed: 0, unavailable: [], stoppedBy: null };

  for (const { productId, quantity } of items) {
    for (let unit = 0; unit < quantity; unit++) {
      try {
        await placeOrder(productId);
      } catch (error) {
        if (error instanceof ApiError && error.status === 404) {
          result.unavailable.push(productId);
          break;
        }
        return { ...result, stoppedBy: describe(error) };
      }
      takeOne(productId);
      result.placed++;
    }
  }
  return result;
}
