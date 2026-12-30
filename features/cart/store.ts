import { create } from "zustand";
import { persist } from "zustand/middleware";

export const CART_STORAGE_KEY = "bigtech.cart";
export const MAX_QUANTITY = 10;

/** Names and prices are not stored: they come from the catalog, so they cannot become outdated. */
export type CartItem = { productId: number; quantity: number };

type CartState = {
  items: CartItem[];
  /** False until the cart is read from localStorage, which happens after hydration. */
  ready: boolean;
  add: (productId: number) => void;
  setQuantity: (productId: number, quantity: number) => void;
  /** Takes one unit out, for example after it was ordered. */
  takeOne: (productId: number) => void;
  remove: (productId: number) => void;
};

const quantityOf = (items: CartItem[], productId: number) =>
  items.find((item) => item.productId === productId)?.quantity ?? 0;

function withQuantity(items: CartItem[], productId: number, quantity: number): CartItem[] {
  if (!Number.isInteger(quantity)) return items;
  if (quantity <= 0) return items.filter((item) => item.productId !== productId);
  const updated = { productId, quantity: Math.min(quantity, MAX_QUANTITY) };
  return items.some((item) => item.productId === productId)
    ? items.map((item) => (item.productId === productId ? updated : item))
    : [...items, updated];
}

/** localStorage can hold anything, so only well-formed lines are accepted. */
export function parseItems(stored: unknown): CartItem[] {
  const lines = (stored as { items?: unknown } | null | undefined)?.items;
  if (!Array.isArray(lines)) return [];
  return lines.reduce<CartItem[]>(
    (items, line) => (Number.isInteger(line?.productId) ? withQuantity(items, line.productId, line.quantity) : items),
    [],
  );
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => {
      const change = (productId: number, next: (current: number) => number) =>
        set(({ items }) => ({ items: withQuantity(items, productId, next(quantityOf(items, productId))) }));
      return {
        items: [],
        ready: false,
        add: (productId) => change(productId, (current) => current + 1),
        setQuantity: (productId, quantity) => change(productId, () => quantity),
        takeOne: (productId) => change(productId, (current) => current - 1),
        remove: (productId) => change(productId, () => 0),
      };
    },
    {
      name: CART_STORAGE_KEY,
      partialize: ({ items }) => ({ items }),
      merge: (stored, current) => ({ ...current, items: parseItems(stored), ready: true }),
      // Reading the storage during the first render would break hydration. See CartHydrator.
      skipHydration: true,
    },
  ),
);
