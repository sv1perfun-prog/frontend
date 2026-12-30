import type { ReactNode } from "react";

type Props = { title: ReactNode; text: string; children: ReactNode };

/** Account pages: a short introduction next to the form. */
export default function AuthLayout({ title, text, children }: Props) {
  return (
    <div className="split">
      <div className="split-aside">
        <h2>{title}</h2>
        <p>{text}</p>
      </div>
      <div className="split-main">{children}</div>
    </div>
  );
}
