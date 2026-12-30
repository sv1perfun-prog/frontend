"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import Button from "@/components/Button";
import Form from "@/components/Form";
import FormError from "@/components/FormError";
import FormField from "@/components/FormField";
import Notice from "@/components/Notice";
import { changePassword } from "@/features/auth/api";
import { changePasswordSchema, type ChangePasswordValues } from "@/features/auth/schemas";
import { showServerError } from "@/lib/forms";

export default function ChangePasswordForm() {
  const [changed, setChanged] = useState(false);
  const { register, handleSubmit, reset, setError, formState: { errors, isSubmitting } } = useForm<ChangePasswordValues>({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: { currentPassword: "", newPassword: "", confirmPassword: "" },
  });

  const submit = async (values: ChangePasswordValues) => {
    setChanged(false);
    try {
      await changePassword(values);
      reset();
      setChanged(true);
    } catch (e) {
      showServerError(e, setError, ["currentPassword", "newPassword", "confirmPassword"]);
    }
  };

  return (
    <section>
      <h2>Change password</h2>
      <p className="my-4 text-muted">
        Signed up with Google and have no password yet? <Link href="/forgot-password">Set one by email</Link>.
      </p>
      <Form onSubmit={handleSubmit(submit)}>
        <FormField
          label="Current password"
          type="password"
          autoComplete="current-password"
          error={errors.currentPassword?.message}
          {...register("currentPassword")}
        />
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
        <Button type="submit" disabled={isSubmitting}>Change password</Button>
      </Form>
      <FormError message={errors.root?.server?.message} />
      {changed && <Notice tone="ok" role="status">Your password has been changed.</Notice>}
    </section>
  );
}
