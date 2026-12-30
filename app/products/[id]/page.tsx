"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import QueryError from "@/components/QueryError";
import { loginUrl } from "@/features/auth/redirect";
import { useAuth } from "@/features/auth/useAuth";
import { MAX_QUANTITY } from "@/features/cart/store";
import { useCart } from "@/features/cart/useCart";
import { useProduct } from "@/features/catalog/queries";
import { usePlaceOrder } from "@/features/orders/queries";
import { formatPrice } from "@/lib/format";

export default function ProductPage() {
  const id = Number(useParams<{ id: string }>().id);
  const { data: product, error, refetch } = useProduct(id);
  const { status } = useAuth();
  const cart = useCart();
  const order = usePlaceOrder();

  if (!product && error) return <QueryError message={error.message} onRetry={() => refetch()} />;
  if (!product) return <p className="muted">Loading…</p>;

  const inCart = cart.items.find((item) => item.productId === id)?.quantity ?? 0;

  return (
    <>
      <p><Link href="/">← All products</Link></p>
      <h1>{product.name}</h1>
      {product.image && <img src={product.image} alt={product.name} style={{ maxWidth: 420, borderRadius: 8 }} />}
      <p className="price" style={{ fontSize: "1.3rem" }}>{formatPrice(product.price)}</p>
      <p className="muted">{product.description}</p>
      {order.isSuccess && <p className="notice ok" role="status">Order #{order.data.id} placed.</p>}
      {order.isError && <p className="notice error" role="alert">{order.error.message}</p>}
      <div className="actions">
        <button
          type="button"
          className="button"
          onClick={() => cart.add(id)}
          disabled={!cart.ready || inCart >= MAX_QUANTITY}
        >
          Add to cart
        </button>
        {status === "authenticated" && (
          <button
            type="button"
            className="button secondary"
            onClick={() => order.mutate(id)}
            disabled={order.isPending}
          >
            {order.isPending ? "Placing order…" : "Order one now"}
          </button>
        )}
      </div>
      {inCart > 0 && <p role="status">In your cart: {inCart}. <Link href="/cart">Go to cart</Link></p>}
      {status === "anonymous" && (
        <p><Link href={loginUrl(`/products/${id}`)}>Log in</Link> to place an order.</p>
      )}
    </>
  );
}
