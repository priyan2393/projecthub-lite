import AuthCard from " @/components/auth/auth-card";
import LoginForm from " @/components/auth/login-form";

export const metadata = {
  title: "Sign In - ProjectHub Lite",
  description: "Sign in to continue managing your projects on ProjectHub Lite.",
};

export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 py-12 sm:px-6 lg:px-8">
      <AuthCard
        title="Welcome back"
        description="Sign in to continue managing your projects."
        footerText="Don't have an account?"
        footerLinkText="Create one"
        footerLinkHref="/register"
      >
        <LoginForm />
      </AuthCard>
    </div>
  );
}
