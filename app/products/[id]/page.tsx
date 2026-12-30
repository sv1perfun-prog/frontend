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

  if (!product) {
    return (
      <div className="container">
        {error ? <QueryError message={error.message} onRetry={() => refetch()} /> : <p className="muted">Loading…</p>}
      </div>
    );
  }

  const inCart = cart.items.find((item) => item.productId === id)?.quantity ?? 0;

  return (
    <div className="container">
      <Link href="/">← All products</Link>
      <div className="product">
        {product.image && <img src={product.image} alt={product.name} />}
        <div>
          <h1>{product.name}</h1>
          <p className="muted">{product.description}</p>
          <p className="price">{formatPrice(product.price)}</p>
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
        </div>
      </div>
    </div>
  );
}
