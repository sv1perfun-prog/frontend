"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import type { ReactNode } from "react";
import { useAuth } from "@/features/auth/useAuth";
import { useCart } from "@/features/cart/useCart";
import { clearToken } from "@/lib/auth";

const navItem =
  "cursor-pointer border-b-2 border-transparent py-1 text-ink no-underline hover:text-accent " +
  "aria-[current=page]:border-gold aria-[current=page]:text-accent";

function NavLink({ href, children }: { href: string; children: ReactNode }) {
  const isCurrent = usePathname() === href;
  return <Link href={href} className={navItem} aria-current={isCurrent ? "page" : undefined}>{children}</Link>;
}

export default function SiteHeader() {
  const router = useRouter();
  const { status } = useAuth();
  const { count } = useCart();

  const logout = () => {
    clearToken();
    router.push("/");
  };

  return (
    <header className="border-b border-line bg-surface">
      <div className="mx-auto flex max-w-page flex-wrap items-center justify-between gap-x-8 gap-y-3 px-5 py-4 md:px-7 md:py-5.5">
        <Link href="/" className="font-display text-brand leading-none text-gold no-underline">Big Tech</Link>
        <nav className="flex flex-wrap items-center gap-x-3.75 gap-y-1.5 text-small md:gap-x-7.5 md:gap-y-2 md:text-base">
          <NavLink href="/">Products</NavLink>
          <NavLink href="/cart">Cart{count > 0 && ` (${count})`}</NavLink>
          {status === "authenticated" && (
            <>
              <NavLink href="/orders">My orders</NavLink>
              <NavLink href="/profile">Profile</NavLink>
              <button type="button" className={navItem} onClick={logout}>Log out</button>
            </>
          )}
          {status === "anonymous" && (
            <>
              <NavLink href="/login">Log in</NavLink>
              <NavLink href="/register">Register</NavLink>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
