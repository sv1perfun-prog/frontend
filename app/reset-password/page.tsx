"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { useForm } from "react-hook-form";
import AuthLayout from "@/components/AuthLayout";
import FormField from "@/components/FormField";
import Notice from "@/components/Notice";
import { form, primaryButton } from "@/components/styles";
import { resetPassword } from "@/features/auth/api";
import { resetPasswordSchema, type ResetPasswordValues } from "@/features/auth/schemas";
import { showServerError } from "@/lib/forms";

function ResetPasswordForm() {
  const token = useSearchParams().get("token");
  const [done, setDone] = useState(false);
  const { register, handleSubmit, setError, formState: { errors, isSubmitting } } = useForm<ResetPasswordValues>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { newPassword: "", confirmPassword: "" },
  });

  if (!token) {
    return (
      <>
        <h1>Reset password</h1>
        <Notice tone="error">The reset link is invalid. <Link href="/forgot-password">Request a new one</Link>.</Notice>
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

  const submit = async (values: ResetPasswordValues) => {
    try {
      await resetPassword({ token, ...values });
      setDone(true);
    } catch (e) {
      showServerError(e, setError, ["newPassword", "confirmPassword"]);
    }
  };

  return (
    <>
      <h1>Reset password</h1>
      <form className={form} onSubmit={handleSubmit(submit)} noValidate>
        <FormField
          label="New password (min 8 characters)"
          type="password"
          autoComplete="new-password"
          error={errors.newPassword?.message}
          {...register("newPassword")}
        />
        <FormField
          label="Confirm new password"
          type="password"
          autoComplete="new-password"
          error={errors.confirmPassword?.message}
          {...register("confirmPassword")}
        />
        <button className={primaryButton} type="submit" disabled={isSubmitting}>Set new password</button>
      </form>
      {errors.root?.server && (
        <Notice tone="error" role="alert">
          {errors.root.server.message} <Link href="/forgot-password">Request a new link</Link>
        </Notice>
      )}
    </>
  );
}

export default function ResetPasswordPage() {
  return (
    <AuthLayout
      title={<>Back to your<br /><em>account</em></>}
      text="Choose a new password using the link we send to your email."
    >
      <Suspense>
        <ResetPasswordForm />
      </Suspense>
    </AuthLayout>
  );
}
