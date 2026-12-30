import type { ReactNode } from "react";

/** One row of a DetailList. */
export default function DetailItem({ label, children }: { label: string; children: ReactNode }) {
  return (
    <>
      <dt className="border-b border-line py-3.5 pr-9 text-muted">{label}</dt>
      <dd className="border-b border-line py-3.5 wrap-anywhere">{children}</dd>
    </>
  );
}
