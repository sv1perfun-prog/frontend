"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/features/auth/useAuth";
import { useCart } from "@/features/cart/useCart";
import { clearToken } from "@/lib/auth";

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
    <header className="site-header">
      <div className="site-header-inner">
        <Link href="/" className="brand">Big Tech</Link>
        <nav>
          <Link href="/" aria-current={current("/")}>Products</Link>
          <Link href="/cart" aria-current={current("/cart")}>Cart{count > 0 && ` (${count})`}</Link>
          {status === "authenticated" && (
            <>
              <Link href="/orders" aria-current={current("/orders")}>My orders</Link>
              <Link href="/profile" aria-current={current("/profile")}>Profile</Link>
              <button type="button" className="link-button" onClick={logout}>Log out</button>
            </>
          )}
          {status === "anonymous" && (
            <>
              <Link href="/login" aria-current={current("/login")}>Log in</Link>
              <Link href="/register" aria-current={current("/register")}>Register</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
