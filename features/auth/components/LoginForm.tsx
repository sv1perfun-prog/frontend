"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useState } from "react";
import { useForm } from "react-hook-form";
import Button from "@/components/Button";
import Form from "@/components/Form";
import FormError from "@/components/FormError";
import FormField from "@/components/FormField";
import Notice from "@/components/Notice";
import { ApiError } from "@/lib/api";
import { saveToken } from "@/lib/auth";
import { showServerError } from "@/lib/forms";
import { login } from "../api";
import { safeRedirect } from "../redirect";
import { loginSchema, type LoginValues } from "../schemas";
import GoogleSignInButton from "./GoogleSignInButton";
import ResendVerification from "./ResendVerification";

export default function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTo = safeRedirect(searchParams.get("next"));
  const [unconfirmedEmail, setUnconfirmedEmail] = useState<string | null>(null);
  const { register, handleSubmit, setError, formState: { errors, isSubmitting } } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });
  const onGoogleError = useCallback(
    (message: string) => setError("root.server", { type: "server", message }),
    [setError],
  );

  const submit = async (values: LoginValues) => {
    setUnconfirmedEmail(null);
    try {
      const result = await login(values);
      saveToken(result.accessToken, result.expiresAt);
      router.push(redirectTo);
    } catch (e) {
      showServerError(e, setError, ["email", "password"]);
      // 403 means the email is not confirmed yet.
      if (e instanceof ApiError && e.status === 403) setUnconfirmedEmail(values.email);
    }
  };

  return (
    <>
      <h1>Log in</h1>
      {searchParams.has("expired") && (
        <Notice>Your session has expired. Log in to continue where you left off.</Notice>
      )}
      <Form onSubmit={handleSubmit(submit)}>
        <FormField label="Email" type="email" autoComplete="email" error={errors.email?.message} {...register("email")} />
        <FormField
          label="Password"
          type="password"
          autoComplete="current-password"
          error={errors.password?.message}
          {...register("password")}
        />
        <Button type="submit" disabled={isSubmitting}>Log in</Button>
        <Link href="/forgot-password">Forgot password?</Link>
      </Form>
      <GoogleSignInButton redirectTo={redirectTo} onError={onGoogleError} />
      <FormError message={errors.root?.server?.message} />
      {unconfirmedEmail && <ResendVerification email={unconfirmedEmail} />}
    </>
  );
}
