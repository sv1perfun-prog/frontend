"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import AuthLayout from "@/components/AuthLayout";
import { useVerifyEmail } from "@/features/auth/useVerifyEmail";

function VerifyEmail() {
  const token = useSearchParams().get("token") || null;
  const { isSuccess, error } = useVerifyEmail(token);
  const failure = token === null ? "The confirmation link is invalid." : error?.message;

  return (
    <>
      <h1>Email confirmation</h1>
      {!isSuccess && !failure && <p>Confirming your email…</p>}
      {isSuccess && <p className="notice ok">Your email is confirmed. You can <Link href="/login">log in</Link> now.</p>}
      {failure && (
        <p className="notice error">
          {failure} Log in to get a new confirmation email: <Link href="/login">Log in</Link>.
        </p>
      )}
    </>
  );
}

export default function VerifyEmailPage() {
  return (
    <AuthLayout
      title={<>Welcome to<br /><em>Big Tech</em></>}
      text="Confirm your email to activate your account."
    >
      <Suspense>
        <VerifyEmail />
      </Suspense>
    </AuthLayout>
  );
}
