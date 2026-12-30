"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import Button from "@/components/Button";
import Container from "@/components/Container";
import Loading from "@/components/Loading";
import Notice from "@/components/Notice";
import QueryError from "@/components/QueryError";
import { loginUrl } from "@/features/auth/redirect";
import { useAuth } from "@/features/auth/useAuth";
import { MAX_QUANTITY } from "@/features/cart/store";
import { useCart } from "@/features/cart/useCart";
import Price from "@/features/catalog/components/Price";
import ProductImage from "@/features/catalog/components/ProductImage";
import { useProduct } from "@/features/catalog/queries";
import { usePlaceOrder } from "@/features/orders/queries";

export default function ProductPage() {
  const id = Number(useParams<{ id: string }>().id);
  const { data: product, error, refetch } = useProduct(id);
  const { status } = useAuth();
  const cart = useCart();
  const order = usePlaceOrder();

  if (!product) {
    return (
      <Container>
        {error ? <QueryError message={error.message} onRetry={() => refetch()} /> : <Loading />}
      </Container>
    );
  }

  const inCart = cart.items.find((item) => item.productId === id)?.quantity ?? 0;

  return (
    <Container>
      <Link href="/">← All products</Link>
      <div className={`mt-6 grid items-center gap-7.5 md:gap-16 ${product.image ? "md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]" : ""}`}>
        <ProductImage product={product} className="shadow-photo" />
        <div>
          <h1 className="mb-4">{product.name}</h1>
          <p className="text-muted">{product.description}</p>
          <Price value={product.price} className="my-5.5 pt-4.5 text-price-large" />
          {order.isSuccess && <Notice tone="ok" role="status">Order #{order.data.id} placed.</Notice>}
          {order.isError && <Notice tone="error" role="alert">{order.error.message}</Notice>}
          <div className="flex flex-wrap gap-3.5">
            <Button onClick={() => cart.add(id)} disabled={!cart.ready || inCart >= MAX_QUANTITY}>
              Add to cart
            </Button>
            {status === "authenticated" && (
              <Button variant="secondary" onClick={() => order.mutate(id)} disabled={order.isPending}>
                {order.isPending ? "Placing order…" : "Order one now"}
              </Button>
            )}
          </div>
          {inCart > 0 && <p role="status" className="my-4">In your cart: {inCart}. <Link href="/cart">Go to cart</Link></p>}
          {status === "anonymous" && (
            <p className="my-4"><Link href={loginUrl(`/products/${id}`)}>Log in</Link> to place an order.</p>
          )}
        </div>
      </div>
    </Container>
  );
}
