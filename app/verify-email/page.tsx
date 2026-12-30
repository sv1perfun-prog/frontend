import { Suspense } from "react";
import AuthLayout from "@/components/AuthLayout";
import EmailConfirmation from "@/features/auth/components/EmailConfirmation";

export default function VerifyEmailPage() {
  return (
    <AuthLayout
      title={<>Welcome to<br /><em>Big Tech</em></>}
      text="Confirm your email to activate your account."
    >
      <Suspense>
        <EmailConfirmation />
      </Suspense>
    </AuthLayout>
  );
}
