"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { apiFetch } from "@/lib/api";
import { saveToken } from "@/lib/auth";
import { services } from "@/lib/config";
import type { LoginResponse } from "@/lib/types";

export default function RegisterPage() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const email = String(form.get("email"));
    const password = String(form.get("password"));
    setSubmitting(true);
    setError(null);
    try {
      await apiFetch(services.user, "/api/auth/register", {
        method: "POST",
        body: JSON.stringify({
          email,
          password,
          fullName: form.get("fullName"),
          birthDate: form.get("birthDate"),
        }),
      });
      // Log in right after registering so the user does not have to enter credentials twice.
      const result = await apiFetch<LoginResponse>(services.user, "/api/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });
      saveToken(result.accessToken);
      router.push("/");
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <h1>Register</h1>
      <form className="form" onSubmit={submit}>
        <label>Full name<input name="fullName" required maxLength={255} /></label>
        <label>Email<input name="email" type="email" required /></label>
        <label>Password (min 8 characters)<input name="password" type="password" required minLength={8} maxLength={72} /></label>
        <label>Birth date<input name="birthDate" type="date" required /></label>
        <button className="button" type="submit" disabled={submitting}>Create account</button>
      </form>
      {error && <p className="notice error">{error}</p>}
    </>
  );
}
