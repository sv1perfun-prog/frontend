"use client";

import Link from "next/link";
import Notice from "@/components/Notice";
import { container, fieldError, linkButton, primaryButton, tableHead } from "@/components/styles";
import { loginUrl } from "@/features/auth/redirect";
import { useAuth } from "@/features/auth/useAuth";
import { MAX_QUANTITY } from "@/features/cart/store";
import { useCart } from "@/features/cart/useCart";
import { useCheckout } from "@/features/cart/useCheckout";
import { useProductsById } from "@/features/catalog/queries";
import { ApiError } from "@/lib/api";
import { formatPrice } from "@/lib/format";

const QUANTITIES = Array.from({ length: MAX_QUANTITY }, (_, index) => index + 1);

const cell = "md:py-4.5 md:pr-4";
/** The label before the number replaces the table header on narrow screens. */
const amount = "text-right before:text-muted md:text-left md:before:content-none";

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
    <div className={container}>
      <h1>Cart</h1>
      {result && !isRunning && (
        <>
          {result.placed > 0 && (
            <Notice tone="ok" role="status">
              Items ordered: {result.placed}. <Link href="/orders">See my orders</Link>
            </Notice>
          )}
          {result.unavailable.length > 0 && (
            <Notice tone="error" role="alert">
              Some products are no longer available and were not ordered. Remove them from the cart.
            </Notice>
          )}
          {result.stoppedBy && <Notice tone="error" role="alert">{result.stoppedBy}</Notice>}
        </>
      )}
      {!ready && <p className="text-muted">Loading…</p>}
      {ready && items.length === 0 && (
        <p className="text-muted">Your cart is empty. <Link href="/">Browse products</Link></p>
      )}
      {items.length > 0 && (
        <>
          {/* On narrow screens every row becomes a two-column block. */}
          <table className="w-full tabular-nums">
            <thead className="hidden md:table-header-group">
              <tr>
                {["Product", "Price", "Quantity", "Subtotal", ""].map((title) => (
                  <th key={title} className={tableHead}>{title}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {lines.map((line) => (
                <tr
                  key={line.productId}
                  className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-2.5 border-b border-line py-4.5 md:table-row"
                >
                  <td className={cell}>
                    <Link href={`/products/${line.productId}`}>{line.name}</Link>
                    {line.missing && <span className={fieldError}> No longer available</span>}
                    {line.failed && !line.missing && <span className={fieldError}> Could not load the price</span>}
                  </td>
                  <td className={`${cell} ${amount} before:content-['Price_']`}>{line.product ? formatPrice(line.product.price) : "—"}</td>
                  <td className={cell}>
                    <select
                      className="min-h-10 border border-control bg-surface px-2.5 py-1.5"
                      aria-label={`Quantity of ${line.name}`}
                      value={line.quantity}
                      disabled={isRunning}
                      onChange={(event) => setQuantity(line.productId, Number(event.target.value))}
                    >
                      {QUANTITIES.map((quantity) => <option key={quantity}>{quantity}</option>)}
                    </select>
                  </td>
                  <td className={`${cell} ${amount} before:content-['Subtotal_']`}>{line.product ? formatPrice(line.product.price * line.quantity) : "—"}</td>
                  <td className="col-start-2 text-right md:py-4.5">
                    <button
                      type="button"
                      className={linkButton}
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
          <p className="my-6.5 text-right text-[1.15rem]">
            Total: <strong className="ml-2.5 text-[1.6rem] text-accent">{total === null ? "—" : formatPrice(total)}</strong>
          </p>
          {status === "anonymous" ? (
            <p><Link href={loginUrl("/cart")}>Log in</Link> to place the order. Your cart will be kept.</p>
          ) : (
            <div className="flex justify-end">
              <button
                type="button"
                className={`${primaryButton} w-full md:w-auto`}
                onClick={start}
                disabled={isRunning || status === "loading"}
              >
                {isRunning ? `Placing orders… ${count} left` : "Place order"}
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
