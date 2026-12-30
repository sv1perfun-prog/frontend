"use client";

import Link from "next/link";
import Container from "@/components/Container";
import Loading from "@/components/Loading";
import QueryError from "@/components/QueryError";
import TableHead from "@/components/TableHead";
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
      {!orders && !error && <Loading />}
      {orders?.length === 0 && <p className="text-muted">No orders yet.</p>}
      {orders && orders.length > 0 && (
        <div className="overflow-x-auto">
          <table className="w-full tabular-nums">
            <TableHead columns={["Order", "Product", "Placed"]} />
            <tbody>
              {orders.map((order) => (
                <tr key={order.id} className="border-b border-line">
                  <td className="py-4.5 pr-4">#{order.id}</td>
                  <td className="py-4.5 pr-4">
                    <Link href={`/products/${order.productId}`}>
                      {products.get(order.productId)?.data?.name ?? `Product ${order.productId}`}
                    </Link>
                  </td>
                  <td className="py-4.5">{new Date(order.createdAt).toLocaleString()}</td>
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
    <Container>
      <RequireAuth action="to see your orders.">
        <Orders />
      </RequireAuth>
    </Container>
  );
}
