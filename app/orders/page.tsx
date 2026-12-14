"use client";

import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import { apiFetch } from "@/lib/api";
import { AUTH_CHANGED_EVENT, getToken } from "@/lib/auth";
import { services } from "@/lib/config";
import type { Order } from "@/lib/types";

const subscribe = (onChange: () => void) => {
  window.addEventListener(AUTH_CHANGED_EVENT, onChange);
  return () => window.removeEventListener(AUTH_CHANGED_EVENT, onChange);
};

export default function OrdersPage() {
  // On the server (and during hydration) there is no token, so the page renders the login prompt first.
  const token = useSyncExternalStore(subscribe, getToken, () => null);
  const [orders, setOrders] = useState<Order[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (token === null) return;
    apiFetch<Order[]>(services.order, "/api/orders")
      .then(setOrders)
      .catch((e: Error) => setError(e.message));
  }, [token]);

  if (token === null) {
    return <p><Link href="/login">Log in</Link> to see your orders.</p>;
  }

  return (
    <>
      <h1>My orders</h1>
      {error && <p className="notice error">{error}</p>}
      {!orders && !error && <p className="muted">Loading…</p>}
      {orders && orders.length === 0 && <p className="muted">No orders yet.</p>}
      {orders && orders.length > 0 && (
        <table>
          <thead>
            <tr><th>Order</th><th>Product</th><th>Placed</th></tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o.id}>
                <td>#{o.id}</td>
                <td><Link href={`/products/${o.productId}`}>Product {o.productId}</Link></td>
                <td>{new Date(o.createdAt).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}
