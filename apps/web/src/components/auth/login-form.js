"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { loginSchema } from "@projecthub/validation";
import { Label } from " @/components/ui/label";
import { Input } from " @/components/ui/input";
import { Button } from " @/components/ui/button";
import { login } from " @/services/auth-service";

export default function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [generalError, setGeneralError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    setGeneralError(null);
    setLoading(true);

    const validation = loginSchema.safeParse({ email, password });

    if (!validation.success) {
      const fieldErrors = {};
      validation.error.issues.forEach((err) => {
        fieldErrors[err.path[0]] = err.message;
      });
      setErrors(fieldErrors);
      setLoading(false);
      return;
    }

    try {
      await login(validation.data);
      router.push("/dashboard");
    } catch (err) {
      setGeneralError(err.message || "Failed to sign in. Please try again.");
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {generalError && (
        <div className="p-3 rounded-lg bg-destructive/10 text-destructive text-xs text-left">
          {generalError}
        </div>
      )}

      <div className="space-y-1.5">
        <Label htmlFor="email">Email address</Label>
        <Input
          id="email"
          name="email"
          type="email"
          placeholder="name@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={loading}
          aria-invalid={!!errors.email}
          className={errors.email ? "border-destructive focus-visible:ring-destructive/20" : ""}
        />
        {errors.email && (
          <p className="text-xs font-medium text-destructive">{errors.email}</p>
        )}
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="password">Password</Label>
        <Input
          id="password"
          name="password"
          type="password"
          placeholder="••••••••"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          disabled={loading}
          aria-invalid={!!errors.password}
          className={errors.password ? "border-destructive focus-visible:ring-destructive/20" : ""}
        />
        {errors.password && (
          <p className="text-xs font-medium text-destructive">{errors.password}</p>
        )}
      </div>

      <Button type="submit" className="w-full mt-2" disabled={loading}>
        {loading ? "Signing in..." : "Sign In"}
      </Button>
    </form>
  );
}
