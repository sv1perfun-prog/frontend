import { formatPrice } from "@/lib/format";

/** The price of a product under a divider. The size and spacing come from the parent. */
export default function Price({ value, className }: { value: number; className: string }) {
  return (
    <p className={`border-t border-gold font-bold text-accent tabular-nums ${className}`}>{formatPrice(value)}</p>
  );
}
