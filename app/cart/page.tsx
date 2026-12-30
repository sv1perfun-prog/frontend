"use client";

import Link from "next/link";
import { loginUrl } from "@/features/auth/redirect";
import { useAuth } from "@/features/auth/useAuth";
import { MAX_QUANTITY } from "@/features/cart/store";
import { useCart } from "@/features/cart/useCart";
import { useCheckout } from "@/features/cart/useCheckout";
import { useProductsById } from "@/features/catalog/queries";
import { ApiError } from "@/lib/api";
import { formatPrice } from "@/lib/format";

const QUANTITIES = Array.from({ length: MAX_QUANTITY }, (_, index) => index + 1);

export default function CartPage() {
  const { items, count, ready, setQuantity, remove } = useCart();
  const { status } = useAuth();
  const { start, result, isRunning } = useCheckout();
  const products = useProductsById(items.map((item) => item.productId));

  const lines = items.map((item) => {
    const query = products.get(item.productId);
    return {
      ...item,
      product: query?.data,
      missing: query?.error instanceof ApiError && query.error.status === 404,
      failed: query?.isError ?? false,
      name: query?.data?.name ?? `Product ${item.productId}`,
    };
  });
  const total = lines.every((line) => line.product)
    ? lines.reduce((sum, line) => sum + line.product!.price * line.quantity, 0)
    : null;

  return (
    <div className="container">
      <h1>Cart</h1>
      {result && !isRunning && (
        <>
          {result.placed > 0 && (
            <p className="notice ok" role="status">
              Items ordered: {result.placed}. <Link href="/orders">See my orders</Link>
            </p>
          )}
          {result.unavailable.length > 0 && (
            <p className="notice error" role="alert">
              Some products are no longer available and were not ordered. Remove them from the cart.
            </p>
          )}
          {result.stoppedBy && <p className="notice error" role="alert">{result.stoppedBy}</p>}
        </>
      )}
      {!ready && <p className="muted">Loading…</p>}
      {ready && items.length === 0 && (
        <p className="muted">Your cart is empty. <Link href="/">Browse products</Link></p>
      )}
      {items.length > 0 && (
        <>
          <table className="cart-table">
            <thead>
              <tr><th>Product</th><th>Price</th><th>Quantity</th><th>Subtotal</th><th></th></tr>
            </thead>
            <tbody>
              {lines.map((line) => (
                <tr key={line.productId}>
                  <td>
                    <Link href={`/products/${line.productId}`}>{line.name}</Link>
                    {line.missing && <span className="field-error"> No longer available</span>}
                    {line.failed && !line.missing && <span className="field-error"> Could not load the price</span>}
                  </td>
                  <td>{line.product ? formatPrice(line.product.price) : "—"}</td>
                  <td>
                    <select
                      aria-label={`Quantity of ${line.name}`}
                      value={line.quantity}
                      disabled={isRunning}
                      onChange={(event) => setQuantity(line.productId, Number(event.target.value))}
                    >
                      {QUANTITIES.map((quantity) => <option key={quantity}>{quantity}</option>)}
                    </select>
                  </td>
                  <td>{line.product ? formatPrice(line.product.price * line.quantity) : "—"}</td>
                  <td>
                    <button
                      type="button"
                      className="link-button"
                      aria-label={`Remove ${line.name}`}
                      disabled={isRunning}
                      onClick={() => remove(line.productId)}
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="cart-total">Total: <strong>{total === null ? "—" : formatPrice(total)}</strong></p>
          {status === "anonymous" ? (
            <p><Link href={loginUrl("/cart")}>Log in</Link> to place the order. Your cart will be kept.</p>
          ) : (
            <div className="cart-actions">
              <button type="button" className="button" onClick={start} disabled={isRunning || status === "loading"}>
                {isRunning ? `Placing orders… ${count} left` : "Place order"}
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
