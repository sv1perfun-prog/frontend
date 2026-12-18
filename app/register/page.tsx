"use client";

import { useCallback, useState, type FormEvent } from "react";
import GoogleSignInButton from "@/components/GoogleSignInButton";
import ResendVerification from "@/components/ResendVerification";
import { apiFetch } from "@/lib/api";
import { services } from "@/lib/config";
import type { RegisterRequest } from "@/lib/types";

export default function RegisterPage() {
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [registeredEmail, setRegisteredEmail] = useState<string | null>(null);
  const onGoogleError = useCallback((message: string) => setError(message), []);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const body: RegisterRequest = {
      email: String(form.get("email")),
      password: String(form.get("password")),
      confirmPassword: String(form.get("confirmPassword")),
      fullName: String(form.get("fullName")),
      birthDate: String(form.get("birthDate")),
    };
    if (body.password !== body.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    setSubmitting(true);
    setError(null);
    try {
      await apiFetch(services.user, "/api/auth/register", { method: "POST", body: JSON.stringify(body) });
      // The account cannot log in until the email is confirmed, so there is no auto-login.
      setRegisteredEmail(body.email);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setSubmitting(false);
    }
  };

  if (registeredEmail) {
    return (
      <>
        <h1>Check your email</h1>
        <p>We sent a confirmation link to <strong>{registeredEmail}</strong>. Open it to activate your account.</p>
        <ResendVerification email={registeredEmail} />
      </>
    );
  }

  return (
    <>
      <h1>Register</h1>
      <form className="form" onSubmit={submit}>
        <label>Full name<input name="fullName" required maxLength={255} /></label>
        <label>Email<input name="email" type="email" required /></label>
        <label>Password (min 8 characters)<input name="password" type="password" required minLength={8} maxLength={72} /></label>
        <label>Confirm password<input name="confirmPassword" type="password" required minLength={8} maxLength={72} /></label>
        <label>Birth date<input name="birthDate" type="date" required /></label>
        <button className="button" type="submit" disabled={submitting}>Create account</button>
      </form>
      <GoogleSignInButton onError={onGoogleError} />
      {error && <p className="notice error">{error}</p>}
    </>
  );
}
