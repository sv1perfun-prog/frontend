import { beforeEach, describe, expect, it } from "vitest";
import { checkout } from "@/features/cart/checkout";
import { CART_STORAGE_KEY, MAX_QUANTITY, parseItems, useCartStore } from "@/features/cart/store";
import { json, logIn, stubFetch } from "./helpers";

const items = () => useCartStore.getState().items;
beforeEach(() => useCartStore.setState({ items: [], ready: false }));

describe("cart store", () => {
  it("adds, limits and removes", () => {
    const { add, setQuantity } = useCartStore.getState();
    add(1);
    add(1);
    add(2);
    expect(items()).toEqual([{ productId: 1, quantity: 2 }, { productId: 2, quantity: 1 }]);
    setQuantity(1, 99);
    expect(items()[0].quantity).toBe(MAX_QUANTITY);
    setQuantity(1, 0);
    expect(items()).toEqual([{ productId: 2, quantity: 1 }]);
  });

  it("becomes ready with an empty storage and restores a saved cart", async () => {
    await useCartStore.persist.rehydrate();
    expect(useCartStore.getState()).toMatchObject({ ready: true, items: [] });
    const saved = { state: { items: [{ productId: 3, quantity: 2 }] }, version: 0 };
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(saved));
    await useCartStore.persist.rehydrate();
    expect(items()).toEqual([{ productId: 3, quantity: 2 }]);
  });

  it("ignores malformed stored lines", () => {
    expect(parseItems({ items: [null, { productId: "1", quantity: 1 }, { productId: 1, quantity: 1.5 }, { productId: 2, quantity: 1 }] }))
      .toEqual([{ productId: 2, quantity: 1 }]);
    expect(parseItems(undefined)).toEqual([]);
  });
});

describe("checkout", () => {
  beforeEach(() => {
    logIn();
    useCartStore.setState({ items: [{ productId: 1, quantity: 2 }, { productId: 2, quantity: 1 }] });
  });

  it("orders every unit and empties the cart", async () => {
    const fetchMock = stubFetch(() => json(201, { id: 1 }));
    expect(await checkout()).toEqual({ placed: 3, unavailable: [], stoppedBy: null });
    expect(fetchMock).toHaveBeenCalledTimes(3);
    expect(items()).toEqual([]);
  });

  it("keeps only what was not ordered after a failure", async () => {
    let calls = 0;
    stubFetch(() => (++calls === 2 ? json(503, { message: "Catalog is down" }) : json(201, { id: 1 })));
    expect(await checkout()).toEqual({ placed: 1, unavailable: [], stoppedBy: "Catalog is down" });
    expect(items()).toEqual([{ productId: 1, quantity: 1 }, { productId: 2, quantity: 1 }]);
  });

  it("skips a missing product and orders the rest", async () => {
    stubFetch((_, body) => ((body as { productId: number }).productId === 1 ? json(404) : json(201, { id: 1 })));
    expect(await checkout()).toEqual({ placed: 1, unavailable: [1], stoppedBy: null });
    expect(items()).toEqual([{ productId: 1, quantity: 2 }]);
  });

  it("stops and warns when it is unknown if the order was placed", async () => {
    const fetchMock = stubFetch(() => Promise.reject(new TypeError("Failed to fetch")));
    expect((await checkout()).stoppedBy).toMatch(/may or may not have been ordered/);
    expect(fetchMock).toHaveBeenCalledOnce();
  });
});
