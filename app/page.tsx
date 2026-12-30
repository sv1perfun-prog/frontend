"use client";

import Link from "next/link";
import QueryError from "@/components/QueryError";
import { useProducts } from "@/features/catalog/queries";
import { formatPrice } from "@/lib/format";

export default function ProductsPage() {
  const { data: products, error, refetch } = useProducts();

  return (
    <>
      <section className="hero">
        <div className="hero-inner">
          <div className="hero-copy">
            <h2>Welcome to<br /><em>Big Tech</em> store</h2>
            <p>Laptops, audio and accessories for work and for everything after it.</p>
            <a className="button" href="#products">See products</a>
          </div>
          <img src="/images/hero.svg" alt="" width={600} height={440} />
        </div>
      </section>
      <div className="container">
        <h1 id="products">Our <em>products</em></h1>
        {error && <QueryError message={`Could not load products: ${error.message}`} onRetry={() => refetch()} />}
        {!products && !error && <p className="muted">Loading…</p>}
        <div className="grid">
          {products?.map((p) => (
            <Link key={p.id} href={`/products/${p.id}`} className="card">
              {p.image && <img src={p.image} alt={p.name} />}
              <strong>{p.name}</strong>
              <span className="muted">{p.description}</span>
              <span className="price">{formatPrice(p.price)}</span>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
