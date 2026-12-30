import { Suspense } from "react";
import AuthLayout from "@/components/AuthLayout";
import LoginForm from "@/features/auth/components/LoginForm";

export default function LoginPage() {
  return (
    <AuthLayout
      title={<>Your orders,<br /><em>in one place</em></>}
      text="Log in to place orders, see what you have bought and manage your profile."
    >
      <Suspense>
        <LoginForm />
      </Suspense>
    </AuthLayout>
  );
}
