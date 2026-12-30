import type { ReactNode } from "react";

/** Centers the content of a page and sets its width and padding. */
export default function Container({ children }: { children: ReactNode }) {
  return <div className="mx-auto max-w-page px-5 pt-9 pb-14 md:px-7 md:pt-13 md:pb-20">{children}</div>;
}
