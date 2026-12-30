"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/features/auth/useAuth";
import { useCart } from "@/features/cart/useCart";
import { clearToken } from "@/lib/auth";

export default function SiteHeader() {
  const router = useRouter();
  const { status } = useAuth();
  const { count } = useCart();

  const logout = () => {
    clearToken();
    router.push("/");
  };

  return (
    <header className="site-header">
      <Link href="/" className="brand">Big Tech</Link>
      <nav>
        <Link href="/">Products</Link>
        <Link href="/cart">Cart{count > 0 && ` (${count})`}</Link>
        {status === "authenticated" && (
          <>
            <Link href="/orders">My orders</Link>
            <Link href="/profile">Profile</Link>
            <button type="button" className="link-button" onClick={logout}>Log out</button>
          </>
        )}
        {status === "anonymous" && (
          <>
            <Link href="/login">Log in</Link>
            <Link href="/register">Register</Link>
          </>
        )}
      </nav>
    </header>
  );
}
