import ForgotPasswordForm from "@/features/auth/components/ForgotPasswordForm";
import PasswordRecoveryLayout from "@/features/auth/components/PasswordRecoveryLayout";

export default function ForgotPasswordPage() {
  return (
    <PasswordRecoveryLayout>
      <ForgotPasswordForm />
    </PasswordRecoveryLayout>
  );
}
