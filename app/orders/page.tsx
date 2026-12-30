"use client";

import Link from "next/link";
import QueryError from "@/components/QueryError";
import RequireAuth from "@/features/auth/components/RequireAuth";
import { useProductsById } from "@/features/catalog/queries";
import { useOrders } from "@/features/orders/queries";

function Orders() {
  const { data: orders, error, refetch } = useOrders();
  const products = useProductsById(orders?.map((order) => order.productId) ?? []);

  return (
    <>
      <h1>My <em>orders</em></h1>
      {error && <QueryError message={`Could not load your orders: ${error.message}`} onRetry={() => refetch()} />}
      {!orders && !error && <p className="muted">Loading…</p>}
      {orders?.length === 0 && <p className="muted">No orders yet.</p>}
      {orders && orders.length > 0 && (
        <div className="table-scroll">
          <table>
            <thead>
              <tr><th>Order</th><th>Product</th><th>Placed</th></tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id}>
                  <td>#{order.id}</td>
                  <td>
                    <Link href={`/products/${order.productId}`}>
                      {products.get(order.productId)?.data?.name ?? `Product ${order.productId}`}
                    </Link>
                  </td>
                  <td>{new Date(order.createdAt).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}

export default function OrdersPage() {
  return (
    <div className="container">
      <RequireAuth action="to see your orders.">
        <Orders />
      </RequireAuth>
    </div>
  );
}
