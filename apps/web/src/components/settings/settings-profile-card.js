"use client";

import { User, Mail, ShieldAlert, LogOut, Loader2 } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from " @/components/ui/card";
import { Button } from " @/components/ui/button";

export default function SettingsProfileCard({ user, onLogout, isLoggingOut }) {
  const providerDisplay = {
    email: "Email & Password",
    google: "Google Account",
  }[user?.authProvider] || user?.authProvider || "Email & Password";

  return (
    <Card className="border border-border bg-card shadow-sm rounded-xl max-w-xl text-left">
      <CardHeader>
        <CardTitle className="text-lg font-bold text-foreground">Profile Information</CardTitle>
        <CardDescription>
          Overview of your active workspace account metadata.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center gap-3 py-1.5 border-b border-border">
          <User className="h-4 w-4 text-muted-foreground shrink-0" strokeWidth={2} />
          <div className="flex flex-col overflow-hidden">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Full Name</span>
            <span className="text-sm font-medium text-foreground truncate">{user?.name}</span>
          </div>
        </div>

        <div className="flex items-center gap-3 py-1.5 border-b border-border">
          <Mail className="h-4 w-4 text-muted-foreground shrink-0" strokeWidth={2} />
          <div className="flex flex-col overflow-hidden">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Email Address</span>
            <span className="text-sm font-medium text-foreground truncate">{user?.email}</span>
          </div>
        </div>

        <div className="flex items-center gap-3 py-1.5">
          <ShieldAlert className="h-4 w-4 text-muted-foreground shrink-0" strokeWidth={2} />
          <div className="flex flex-col overflow-hidden">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Sign-in Provider</span>
            <span className="text-sm font-medium text-foreground truncate">{providerDisplay}</span>
          </div>
        </div>
      </CardContent>
      <CardFooter className="border-t border-border pt-4 flex justify-between items-center gap-4 bg-zinc-50/50 dark:bg-zinc-950/10">
        <span className="text-xs text-muted-foreground truncate">Signed in as {user?.email}</span>
        <Button
          variant="outline"
          onClick={onLogout}
          disabled={isLoggingOut}
          className="gap-1.5 text-xs font-semibold cursor-pointer shrink-0"
        >
          {isLoggingOut ? (
            <>
              <Loader2 className="h-3.5 w-3.5 animate-spin mr-1" />
              Signing out...
            </>
          ) : (
            <>
              <LogOut className="h-3.5 w-3.5" />
              Sign Out
            </>
          )}
        </Button>
      </CardFooter>
    </Card>
  );
}
