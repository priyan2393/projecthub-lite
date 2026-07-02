"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Loader2, AlertCircle } from "lucide-react";
import DashboardShell from " @/components/dashboard/dashboard-shell";
import SettingsProfileCard from " @/components/settings/settings-profile-card";
import ProtectedRoute from " @/components/auth/protected-route";
import { getCurrentUser, logout } from " @/services/auth-service";

export default function SettingsPage() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  useEffect(() => {
    let active = true;

    async function loadUser() {
      try {
        setIsLoading(true);
        setError(null);
        const data = await getCurrentUser();
        if (active) {
          setUser(data);
        }
      } catch (err) {
        if (active) {
          setError(err.message || "Failed to load user profile.");
        }
      } finally {
        if (active) {
          setIsLoading(false);
        }
      }
    }

    loadUser();

    return () => {
      active = false;
    };
  }, []);

  const handleLogout = async () => {
    try {
      setIsLoggingOut(true);
      await logout();
      router.push("/login");
    } catch (err) {
      console.error("Failed to log out:", err);
      setIsLoggingOut(false);
    }
  };

  return (
    <ProtectedRoute>
      <DashboardShell title="Settings">
        <div className="space-y-6">
          <div className="flex flex-col gap-1 text-left">
            <h2 className="text-2xl font-bold tracking-tight text-foreground">
              Account Settings
            </h2>
            <p className="text-sm text-muted-foreground">
              Manage your profile credentials and account parameters.
            </p>
          </div>

          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-20 bg-card border border-border rounded-xl max-w-xl h-[300px]">
              <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
              <p className="text-sm text-muted-foreground mt-2">Loading settings...</p>
            </div>
          ) : error ? (
            <div className="flex flex-col items-center justify-center p-8 bg-destructive/10 border border-destructive/20 rounded-xl text-center max-w-xl h-[300px]">
              <AlertCircle className="h-8 w-8 text-destructive mb-2" />
              <h3 className="text-sm font-semibold text-destructive">Failed to load profile</h3>
              <p className="text-xs text-muted-foreground mt-1">{error}</p>
            </div>
          ) : (
            <SettingsProfileCard
              user={user}
              onLogout={handleLogout}
              isLoggingOut={isLoggingOut}
            />
          )}
        </div>
      </DashboardShell>
    </ProtectedRoute>
  );
}
