"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";
import { services } from "@/lib/config";
import { formatPrice, type Product } from "@/lib/types";

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    apiFetch<Product[]>(services.product, "/api/products")
      .then(setProducts)
      .catch((e: Error) => setError(e.message));
  }, []);

  return (
    <>
      <h1>Products</h1>
      {error && <p className="notice error">Could not load products: {error}</p>}
      {!products && !error && <p className="muted">Loading…</p>}
      <div className="grid">
        {products?.map((p) => (
          <Link key={p.id} href={`/products/${p.id}`} className="card" style={{ color: "inherit" }}>
            {p.image && <img src={p.image} alt={p.name} />}
            <strong>{p.name}</strong>
            <span className="price">{formatPrice(p.price)}</span>
            <span className="muted">{p.description}</span>
          </Link>
        ))}
      </div>
    </>
  );
}
