"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { navItemStyles } from "./navItemStyles";

/** A header menu link that marks the current page. */
export default function NavLink({ href, children }: { href: string; children: ReactNode }) {
  const isCurrent = usePathname() === href;
  return <Link href={href} className={navItemStyles} aria-current={isCurrent ? "page" : undefined}>{children}</Link>;
}
