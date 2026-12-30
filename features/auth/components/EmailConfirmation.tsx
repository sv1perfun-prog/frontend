"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import Notice from "@/components/Notice";
import { useVerifyEmail } from "../useVerifyEmail";

export default function EmailConfirmation() {
  const token = useSearchParams().get("token") || null;
  const { isSuccess, error } = useVerifyEmail(token);
  const failure = token === null ? "The confirmation link is invalid." : error?.message;

  return (
    <>
      <h1>Email confirmation</h1>
      {!isSuccess && !failure && <p>Confirming your email…</p>}
      {isSuccess && <Notice tone="ok">Your email is confirmed. You can <Link href="/login">log in</Link> now.</Notice>}
      {failure && (
        <Notice tone="error">
          {failure} Log in to get a new confirmation email: <Link href="/login">Log in</Link>.
        </Notice>
      )}
    </>
  );
}
