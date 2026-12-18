"use client";

import { useState, type FormEvent } from "react";
import { apiFetch } from "@/lib/api";
import { services } from "@/lib/config";

export default function ForgotPasswordPage() {
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setSubmitting(true);
    setError(null);
    try {
      await apiFetch(services.user, "/api/auth/forgot-password", {
        method: "POST",
        body: JSON.stringify({ email: form.get("email") }),
      });
      setSent(true);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setSubmitting(false);
    }
  };

  if (sent) {
    return (
      <>
        <h1>Check your email</h1>
        <p>If an account with this email exists, we sent a link to reset the password. It works for one hour.</p>
      </>
    );
  }

  return (
    <>
      <h1>Forgot password</h1>
      <form className="form" onSubmit={submit}>
        <label>Email<input name="email" type="email" required /></label>
        <button className="button" type="submit" disabled={submitting}>Send reset link</button>
      </form>
      {error && <p className="notice error">{error}</p>}
    </>
  );
}
