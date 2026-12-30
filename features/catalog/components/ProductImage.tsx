import type { Product } from "../types";

/** A square product photo. Renders nothing when the product has no image. */
export default function ProductImage({ product, className }: { product: Product; className: string }) {
  if (!product.image) return null;
  return (
    <img
      src={product.image}
      alt={product.name}
      className={`aspect-square w-full rounded-photo object-cover ${className}`}
    />
  );
}
