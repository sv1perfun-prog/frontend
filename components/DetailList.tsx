import type { ReactNode } from "react";

/** A two-column list of labels and values. Its children are DetailItem elements. */
export function DetailList({ children }: { children: ReactNode }) {
  return <dl className="grid grid-cols-[max-content_1fr] border-t border-gold">{children}</dl>;
}

export function DetailItem({ label, children }: { label: string; children: ReactNode }) {
  return (
    <>
      <dt className="border-b border-line py-3.5 pr-9 text-muted">{label}</dt>
      <dd className="border-b border-line py-3.5 wrap-anywhere">{children}</dd>
    </>
  );
}
