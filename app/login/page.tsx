"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useState, type FormEvent } from "react";
import GoogleSignInButton from "@/components/GoogleSignInButton";
import ResendVerification from "@/components/ResendVerification";
import { ApiError, apiFetch } from "@/lib/api";
import { saveToken } from "@/lib/auth";
import { services } from "@/lib/config";
import type { LoginResponse } from "@/lib/types";

export default function LoginPage() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [unconfirmedEmail, setUnconfirmedEmail] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const onGoogleError = useCallback((message: string) => setError(message), []);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const email = String(form.get("email"));
    setSubmitting(true);
    setError(null);
    setUnconfirmedEmail(null);
    try {
      const result = await apiFetch<LoginResponse>(services.user, "/api/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password: form.get("password") }),
      });
      saveToken(result.accessToken);
      router.push("/");
    } catch (e) {
      setError((e as Error).message);
      // 403 means the email is not confirmed yet.
      if (e instanceof ApiError && e.status === 403) setUnconfirmedEmail(email);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <h1>Log in</h1>
      <form className="form" onSubmit={submit}>
        <label>Email<input name="email" type="email" required /></label>
        <label>Password<input name="password" type="password" required /></label>
        <button className="button" type="submit" disabled={submitting}>Log in</button>
        <Link href="/forgot-password">Forgot password?</Link>
      </form>
      <GoogleSignInButton onError={onGoogleError} />
      {error && <p className="notice error">{error}</p>}
      {unconfirmedEmail && <ResendVerification email={unconfirmedEmail} />}
    </>
  );
}
