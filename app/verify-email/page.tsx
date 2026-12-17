"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";
import { services } from "@/lib/config";

type Status = "pending" | "ok" | "failed";

function VerifyEmail() {
  const token = useSearchParams().get("token");
  const [status, setStatus] = useState<Status>(token ? "pending" : "failed");
  const [message, setMessage] = useState(token ? "" : "The confirmation link is invalid.");

  useEffect(() => {
    if (!token) return;
    // The token is single-use; the guard stops React Strict Mode from sending it twice in dev.
    let cancelled = false;
    apiFetch(services.user, "/api/auth/verify-email", { method: "POST", body: JSON.stringify({ token }) })
      .then(() => !cancelled && setStatus("ok"))
      .catch((e: Error) => {
        if (cancelled) return;
        setMessage(e.message);
        setStatus("failed");
      });
    return () => {
      cancelled = true;
    };
  }, [token]);

  return (
    <>
      <h1>Email confirmation</h1>
      {status === "pending" && <p>Confirming your email…</p>}
      {status === "ok" && <p className="notice ok">Your email is confirmed. You can <Link href="/login">log in</Link> now.</p>}
      {status === "failed" && (
        <p className="notice error">
          {message} Log in to get a new confirmation email: <Link href="/login">Log in</Link>.
        </p>
      )}
    </>
  );
}

export default function VerifyEmailPage() {
  return (
    <Suspense>
      <VerifyEmail />
    </Suspense>
  );
}
