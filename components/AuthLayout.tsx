import type { ReactNode } from "react";

type Props = { title: ReactNode; text: string; children: ReactNode };

/** Account pages: a short introduction next to the form. */
export default function AuthLayout({ title, text, children }: Props) {
  return (
    <div className="grid md:min-h-[calc(100vh-var(--spacing-header))] md:grid-cols-2">
      {/* The left padding lines the text up with the logo in the header. */}
      <div className="flex flex-col justify-center bg-accent px-5 py-7.5 text-on-accent md:py-14 md:pr-14 md:pl-[max(1.75rem,calc((100vw-var(--container-page))/2+1.75rem))]">
        <h2 className="text-aside-title text-gold">{title}</h2>
        <p className="max-w-aside-text">{text}</p>
      </div>
      <div className="w-full max-w-150 self-center px-5 pt-9 pb-14 md:p-14">{children}</div>
    </div>
  );
}
