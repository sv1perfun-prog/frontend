"use client";

import Link from "next/link";
import { ButtonLink } from "@/components/Button";
import Container from "@/components/Container";
import Loading from "@/components/Loading";
import QueryError from "@/components/QueryError";
import Price from "@/features/catalog/components/Price";
import ProductImage from "@/features/catalog/components/ProductImage";
import { useProducts } from "@/features/catalog/queries";

export default function ProductsPage() {
  const { data: products, error, refetch } = useProducts();

  return (
    <>
      <section className="overflow-hidden bg-linear-to-r/srgb from-night from-45% to-night-soft">
        <div className="mx-auto grid max-w-page items-end px-5 md:min-h-100 md:grid-cols-2 md:px-7">
          <div className="self-center pt-12 text-on-night md:pb-12">
            <h2 className="mb-4.5 text-hero-title text-gold">Welcome to<br /><em>Big Tech</em> store</h2>
            <p className="mb-7.5 max-w-hero-text">Laptops, audio and accessories for work and for everything after it.</p>
            <ButtonLink href="#products" className="focus-visible:outline-gold">See products</ButtonLink>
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
      <Container>
        <h1 id="products">Our <em>products</em></h1>
        {error && <QueryError message={`Could not load products: ${error.message}`} onRetry={() => refetch()} />}
        {!products && !error && <Loading />}
        <div className="grid grid-cols-2 gap-x-4.5 gap-y-8 md:grid-cols-[repeat(auto-fill,minmax(200px,1fr))] md:gap-x-8 md:gap-y-11">
          {products?.map((p) => (
            <Link key={p.id} href={`/products/${p.id}`} className="group flex flex-col text-ink no-underline">
              <ProductImage product={p} className="mb-5 shadow-card" />
              <strong className="text-card-title font-medium text-accent underline-offset-3 group-hover:underline">{p.name}</strong>
              <span className="mt-1 mb-3.5 text-small text-muted">{p.description}</span>
              <Price value={p.price} className="mt-auto pt-2.5 text-right text-price" />
            </Link>
          ))}
        </div>
      </Container>
    </>
  );
}
