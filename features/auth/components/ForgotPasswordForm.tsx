"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import Button from "@/components/Button";
import Form from "@/components/Form";
import FormError from "@/components/FormError";
import FormField from "@/components/FormField";
import { showServerError } from "@/lib/forms";
import { forgotPassword } from "../api";
import { forgotPasswordSchema, type ForgotPasswordValues } from "../schemas";

export default function ForgotPasswordForm() {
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
      <Form onSubmit={handleSubmit(submit)}>
        <FormField label="Email" type="email" autoComplete="email" error={errors.email?.message} {...register("email")} />
        <Button type="submit" disabled={isSubmitting}>Send reset link</Button>
      </Form>
      <FormError message={errors.root?.server?.message} />
    </>
  );
}
