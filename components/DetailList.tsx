import type { ReactNode } from "react";

/** A two-column list of labels and values. Its children are DetailItem elements. */
export default function DetailList({ children }: { children: ReactNode }) {
  return <dl className="grid grid-cols-[max-content_1fr] border-t border-gold">{children}</dl>;
}
