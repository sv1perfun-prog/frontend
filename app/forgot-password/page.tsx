"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import AuthLayout from "@/components/AuthLayout";
import FormField from "@/components/FormField";
import Notice from "@/components/Notice";
import { form, primaryButton } from "@/components/styles";
import { forgotPassword } from "@/features/auth/api";
import { forgotPasswordSchema, type ForgotPasswordValues } from "@/features/auth/schemas";
import { showServerError } from "@/lib/forms";

function ForgotPasswordForm() {
  const [sent, setSent] = useState(false);
  const { register, handleSubmit, setError, formState: { errors, isSubmitting } } = useForm<ForgotPasswordValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: "" },
  });

  const submit = async ({ email }: ForgotPasswordValues) => {
    try {
      await forgotPassword(email);
      setSent(true);
    } catch (e) {
      showServerError(e, setError, ["email"]);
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
      <form className={form} onSubmit={handleSubmit(submit)} noValidate>
        <FormField label="Email" type="email" autoComplete="email" error={errors.email?.message} {...register("email")} />
        <button className={primaryButton} type="submit" disabled={isSubmitting}>Send reset link</button>
      </form>
      {errors.root?.server && <Notice tone="error" role="alert">{errors.root.server.message}</Notice>}
    </>
  );
}

export default function ForgotPasswordPage() {
  return (
    <AuthLayout
      title={<>Back to your<br /><em>account</em></>}
      text="Choose a new password using the link we send to your email."
    >
      <ForgotPasswordForm />
    </AuthLayout>
  );
}
