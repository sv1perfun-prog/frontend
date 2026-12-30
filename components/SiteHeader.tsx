"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/features/auth/useAuth";
import { useCart } from "@/features/cart/useCart";
import { clearToken } from "@/lib/auth";

const navItem =
  "cursor-pointer border-b-2 border-transparent py-1 text-ink no-underline hover:text-accent " +
  "aria-[current=page]:border-gold aria-[current=page]:text-accent";

export default function SiteHeader() {
  const router = useRouter();
  const pathname = usePathname();
  const { status } = useAuth();
  const { count } = useCart();

  const logout = () => {
    clearToken();
    router.push("/");
  };

  const current = (href: string) => (pathname === href ? "page" : undefined);

  return (
    <header className="border-b border-line bg-surface">
      <div className="mx-auto flex max-w-page flex-wrap items-center justify-between gap-x-8 gap-y-3 px-5 py-4 md:px-7 md:py-5.5">
        <Link href="/" className="font-display text-[1.8rem] leading-none text-gold no-underline">Big Tech</Link>
        <nav className="flex flex-wrap items-center gap-x-[15px] gap-y-1.5 text-[0.9rem] md:gap-x-7.5 md:gap-y-2 md:text-base">
          <Link href="/" className={navItem} aria-current={current("/")}>Products</Link>
          <Link href="/cart" className={navItem} aria-current={current("/cart")}>Cart{count > 0 && ` (${count})`}</Link>
          {status === "authenticated" && (
            <>
              <Link href="/orders" className={navItem} aria-current={current("/orders")}>My orders</Link>
              <Link href="/profile" className={navItem} aria-current={current("/profile")}>Profile</Link>
              <button type="button" className={navItem} onClick={logout}>Log out</button>
            </>
          )}
          {status === "anonymous" && (
            <>
              <Link href="/login" className={navItem} aria-current={current("/login")}>Log in</Link>
              <Link href="/register" className={navItem} aria-current={current("/register")}>Register</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
