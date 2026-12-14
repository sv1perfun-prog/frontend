"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { getToken } from "@/lib/auth";
import { apiFetch, ApiError } from "@/lib/api";
import { services } from "@/lib/config";
import { formatPrice, type Order, type Product } from "@/lib/types";

export default function ProductPage() {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [ordering, setOrdering] = useState(false);
  const [notice, setNotice] = useState<{ kind: "ok" | "error"; text: string } | null>(null);

  useEffect(() => {
    apiFetch<Product>(services.product, `/api/products/${id}`)
      .then(setProduct)
      .catch((e: Error) => setError(e.message));
  }, [id]);

  const placeOrder = async () => {
    setOrdering(true);
    setNotice(null);
    try {
      const order = await apiFetch<Order>(services.order, "/api/orders", {
        method: "POST",
        body: JSON.stringify({ productId: Number(id) }),
      });
      setNotice({ kind: "ok", text: `Order #${order.id} placed.` });
    } catch (e) {
      const err = e as ApiError;
      setNotice({ kind: "error", text: err.status === 401 ? "Please log in to place an order." : err.message });
    } finally {
      setOrdering(false);
    }
  };

  if (error) return <p className="notice error">{error}</p>;
  if (!product) return <p className="muted">Loading…</p>;

  const loggedIn = typeof window !== "undefined" && getToken() !== null;

  return (
    <>
      <p><Link href="/">← All products</Link></p>
      <h1>{product.name}</h1>
      {product.image && <img src={product.image} alt={product.name} style={{ maxWidth: 420, borderRadius: 8 }} />}
      <p className="price" style={{ fontSize: "1.3rem" }}>{formatPrice(product.price)}</p>
      <p className="muted">{product.description}</p>
      {notice && <p className={`notice ${notice.kind}`}>{notice.text}</p>}
      {loggedIn ? (
        <button type="button" className="button" onClick={placeOrder} disabled={ordering}>
          {ordering ? "Placing order…" : "Place order"}
        </button>
      ) : (
        <p><Link href="/login">Log in</Link> to place an order.</p>
      )}
    </>
  );
}
