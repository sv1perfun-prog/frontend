import { Suspense } from "react";
import PasswordRecoveryLayout from "@/features/auth/components/PasswordRecoveryLayout";
import ResetPasswordForm from "@/features/auth/components/ResetPasswordForm";

export default function ResetPasswordPage() {
  return (
    <PasswordRecoveryLayout>
      <Suspense>
        <ResetPasswordForm />
      </Suspense>
    </PasswordRecoveryLayout>
  );
}
