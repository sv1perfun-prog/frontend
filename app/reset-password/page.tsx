"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useState, type FormEvent } from "react";
import { apiFetch } from "@/lib/api";
import { services } from "@/lib/config";

function ResetPasswordForm() {
  const token = useSearchParams().get("token");
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const password = String(form.get("password"));
    if (password !== String(form.get("confirmPassword"))) {
      setError("Passwords do not match.");
      return;
    }
    setSubmitting(true);
    setError(null);
    try {
      await apiFetch(services.user, "/api/auth/reset-password", {
        method: "POST",
        body: JSON.stringify({ token, newPassword: password, confirmPassword: password }),
      });
      setDone(true);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setSubmitting(false);
    }
  };

  if (!token) {
    return (
      <>
        <h1>Reset password</h1>
        <p className="notice error">The reset link is invalid. <Link href="/forgot-password">Request a new one</Link>.</p>
      </>
    );
  }
  if (done) {
    return (
      <>
        <h1>Password changed</h1>
        <p>You can now <Link href="/login">log in</Link> with the new password.</p>
      </>
    );
  }
  return (
    <>
      <h1>Reset password</h1>
      <form className="form" onSubmit={submit}>
        <label>New password (min 8 characters)<input name="password" type="password" required minLength={8} maxLength={72} /></label>
        <label>Confirm new password<input name="confirmPassword" type="password" required minLength={8} maxLength={72} /></label>
        <button className="button" type="submit" disabled={submitting}>Set new password</button>
      </form>
      {error && <p className="notice error">{error} <Link href="/forgot-password">Request a new link</Link></p>}
    </>
  );
}

export default function ResetPasswordPage() {
  return (
    <Suspense>
      <ResetPasswordForm />
    </Suspense>
  );
}
