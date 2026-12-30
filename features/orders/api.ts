import { apiFetch } from "@/lib/api";
import { services } from "@/lib/config";
import type { Order } from "./types";

export const fetchOrders = () => apiFetch<Order[]>(services.order, "/api/orders", { auth: true });

/** Orders one unit of a product. The backend has no idempotency key, so never retry this blindly. */
export const placeOrder = (productId: number) =>
  apiFetch<Order>(services.order, "/api/orders", { method: "POST", body: { productId }, auth: true });
