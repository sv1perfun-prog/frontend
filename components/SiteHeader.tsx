"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { AUTH_CHANGED_EVENT, clearToken, getToken } from "@/lib/auth";

export default function SiteHeader() {
  const router = useRouter();
  const [loggedIn, setLoggedIn] = useState(false);

  useEffect(() => {
    const sync = () => setLoggedIn(getToken() !== null);
    sync();
    window.addEventListener(AUTH_CHANGED_EVENT, sync);
    return () => window.removeEventListener(AUTH_CHANGED_EVENT, sync);
  }, []);

  const logout = () => {
    clearToken();
    router.push("/");
  };

  return (
    <header className="site-header">
      <Link href="/" className="brand">Big Tech</Link>
      <nav>
        <Link href="/">Products</Link>
        {loggedIn ? (
          <>
            <Link href="/orders">My orders</Link>
            <button type="button" className="link-button" onClick={logout}>Log out</button>
          </>
        ) : (
          <>
            <Link href="/login">Log in</Link>
            <Link href="/register">Register</Link>
          </>
        )}
      </nav>
    </header>
  );
}
