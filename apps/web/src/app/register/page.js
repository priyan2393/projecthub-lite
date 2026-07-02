import AuthCard from " @/components/auth/auth-card";
import RegisterForm from " @/components/auth/register-form";

export const metadata = {
  title: "Create Account - ProjectHub Lite",
  description: "Start managing projects in minutes on ProjectHub Lite.",
};

export default function RegisterPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 py-12 sm:px-6 lg:px-8">
      <AuthCard
        title="Create your account"
        description="Start managing projects in minutes."
        footerText="Already have an account?"
        footerLinkText="Sign in"
        footerLinkHref="/login"
      >
        <RegisterForm />
      </AuthCard>
    </div>
  );
}
