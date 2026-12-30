"use client";

import Link from "next/link";
import QueryError from "@/components/QueryError";
import { container, price, primaryButton } from "@/components/styles";
import { useProducts } from "@/features/catalog/queries";
import { formatPrice } from "@/lib/format";

export default function ProductsPage() {
  const { data: products, error, refetch } = useProducts();

  return (
    <>
      <section className="overflow-hidden bg-linear-to-r/srgb from-night from-45% to-night-soft">
        <div className="mx-auto grid max-w-page items-end px-5 md:min-h-100 md:grid-cols-2 md:px-7">
          <div className="self-center pt-12 text-on-night md:pb-12">
            <h2 className="mb-4.5 text-[clamp(2.3rem,5vw,3.5rem)] text-gold">Welcome to<br /><em>Big Tech</em> store</h2>
            <p className="mb-7.5 max-w-[42ch]">Laptops, audio and accessories for work and for everything after it.</p>
            <a className={`${primaryButton} focus-visible:outline-gold`} href="#products">See products</a>
          </div>
          <img
            src="/images/hero.svg"
            alt=""
            width={600}
            height={440}
            className="w-full max-w-70 justify-self-center md:max-w-125 md:justify-self-end"
          />
        </div>
      </section>
      <div className={container}>
        <h1 id="products">Our <em>products</em></h1>
        {error && <QueryError message={`Could not load products: ${error.message}`} onRetry={() => refetch()} />}
        {!products && !error && <p className="text-muted">Loading…</p>}
        <div className="grid grid-cols-2 gap-x-4.5 gap-y-8 md:grid-cols-[repeat(auto-fill,minmax(200px,1fr))] md:gap-x-8 md:gap-y-11">
          {products?.map((p) => (
            <Link key={p.id} href={`/products/${p.id}`} className="group flex flex-col text-ink no-underline">
              {p.image && (
                <img
                  src={p.image}
                  alt={p.name}
                  className="mb-5 aspect-square w-full rounded-[3px] object-cover shadow-card"
                />
              )}
              <strong className="text-[1.08rem] font-medium text-accent underline-offset-3 group-hover:underline">{p.name}</strong>
              <span className="mt-1 mb-3.5 text-[0.9rem] text-muted">{p.description}</span>
              <span className={`${price} mt-auto pt-2.5 text-right text-[1.15rem]`}>{formatPrice(p.price)}</span>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
