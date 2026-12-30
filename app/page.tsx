"use client";

import Link from "next/link";
import QueryError from "@/components/QueryError";
import { useProducts } from "@/features/catalog/queries";
import { formatPrice } from "@/lib/format";

export default function ProductsPage() {
  const { data: products, error, refetch } = useProducts();

  return (
    <>
      <h1>Products</h1>
      {error && <QueryError message={`Could not load products: ${error.message}`} onRetry={() => refetch()} />}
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
