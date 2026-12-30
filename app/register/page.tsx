"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useCallback, useState } from "react";
import { useForm } from "react-hook-form";
import AuthLayout from "@/components/AuthLayout";
import FormField from "@/components/FormField";
import Notice from "@/components/Notice";
import { form, primaryButton } from "@/components/styles";
import { register as registerAccount } from "@/features/auth/api";
import GoogleSignInButton from "@/features/auth/components/GoogleSignInButton";
import ResendVerification from "@/features/auth/components/ResendVerification";
import { registerSchema, type RegisterValues } from "@/features/auth/schemas";
import { showServerError } from "@/lib/forms";

function RegisterForm() {
  const [registeredEmail, setRegisteredEmail] = useState<string | null>(null);
  const { register, handleSubmit, setError, formState: { errors, isSubmitting } } = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { fullName: "", email: "", password: "", confirmPassword: "", birthDate: "" },
  });
  const onGoogleError = useCallback(
    (message: string) => setError("root.server", { type: "server", message }),
    [setError],
  );

  const submit = async (values: RegisterValues) => {
    try {
      await registerAccount(values);
      // The account cannot log in until the email is confirmed, so there is no auto-login.
      setRegisteredEmail(values.email);
    } catch (e) {
      showServerError(e, setError, ["fullName", "email", "password", "confirmPassword", "birthDate"]);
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
      <form className={form} onSubmit={handleSubmit(submit)} noValidate>
        <FormField label="Full name" autoComplete="name" error={errors.fullName?.message} {...register("fullName")} />
        <FormField label="Email" type="email" autoComplete="email" error={errors.email?.message} {...register("email")} />
        <FormField
          label="Password (min 8 characters)"
          type="password"
          autoComplete="new-password"
          error={errors.password?.message}
          {...register("password")}
        />
        <FormField
          label="Confirm password"
          type="password"
          autoComplete="new-password"
          error={errors.confirmPassword?.message}
          {...register("confirmPassword")}
        />
        <FormField
          label="Birth date"
          type="date"
          autoComplete="bday"
          error={errors.birthDate?.message}
          {...register("birthDate")}
        />
        <button className={primaryButton} type="submit" disabled={isSubmitting}>Create account</button>
      </form>
      <GoogleSignInButton onError={onGoogleError} />
      {errors.root?.server && <Notice tone="error" role="alert">{errors.root.server.message}</Notice>}
    </>
  );
}

export default function RegisterPage() {
  return (
    <AuthLayout
      title={<>Create your<br /><em>account</em></>}
      text="You need an account to place orders. We will send you a link to confirm your email."
    >
      <RegisterForm />
    </AuthLayout>
  );
}
