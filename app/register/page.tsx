import AuthLayout from "@/components/AuthLayout";
import RegisterForm from "@/features/auth/components/RegisterForm";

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
