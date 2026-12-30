import { useCartStore } from "./store";

/**
 * The only way for pages to use the cart. It is stored in the browser for now. When order-service
 * gets a server-side cart, switch the source here and the pages stay the same.
 */
export function useCart() {
  const { items, ready, add, setQuantity, remove } = useCartStore();
  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  return { items, count, ready, add, setQuantity, remove };
}
