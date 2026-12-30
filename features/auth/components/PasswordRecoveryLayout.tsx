import type { ReactNode } from "react";
import AuthLayout from "@/components/AuthLayout";

/** Shared by the pages that request a reset link and set a new password. */
export default function PasswordRecoveryLayout({ children }: { children: ReactNode }) {
  return (
    <AuthLayout
      title={<>Back to your<br /><em>account</em></>}
      text="Choose a new password using the link we send to your email."
    >
      {children}
    </AuthLayout>
  );
}
