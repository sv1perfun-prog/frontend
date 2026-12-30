"use client";

import { useEffect } from "react";
import { CART_STORAGE_KEY, useCartStore } from "../store";

/** Loads the saved cart after hydration and keeps it equal in all open tabs. Renders nothing. */
export default function CartHydrator() {
  useEffect(() => {
    const load = () => void useCartStore.persist.rehydrate();
    const onStorage = (event: StorageEvent) => {
      if (event.key === null || event.key === CART_STORAGE_KEY) load();
    };
    load();
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  return null;
}
