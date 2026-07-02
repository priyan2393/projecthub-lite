"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Menu, LogOut, Loader2 } from "lucide-react";
import { Button } from " @/components/ui/button";
import { Avatar, AvatarFallback } from " @/components/ui/avatar";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from " @/components/ui/sheet";
import DashboardSidebar from "./dashboard-sidebar";
import { logout } from " @/services/auth-service";

export default function DashboardTopbar({ title }) {
  const router = useRouter();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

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
    <header className="flex h-16 items-center justify-between border-b border-border bg-background px-4 md:px-6 sticky top-0 z-30">
      {/* Left side: Hamburger (mobile) + Page Title */}
      <div className="flex items-center gap-4">
        <Sheet>
          <SheetTrigger asChild>
            <Button
              variant="outline"
              size="icon"
              className="md:hidden h-9 w-9 text-muted-foreground hover:text-foreground shrink-0"
            >
              <Menu className="h-5 w-5" />
              <span className="sr-only">Toggle navigation menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="p-0 w-64 flex flex-col h-full bg-card" showCloseButton={true}>
            <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
            <DashboardSidebar className="flex flex-col h-full w-full" />
          </SheetContent>
        </Sheet>

        <h1 className="text-lg font-semibold text-foreground md:text-xl">
          {title}
        </h1>
      </div>

      {/* Right side: User avatar fallback + LogOut button */}
      <div className="flex items-center gap-3">
        <Avatar className="h-8 w-8 border border-border">
          <AvatarFallback className="bg-zinc-200 dark:bg-zinc-800 text-foreground text-xs font-semibold">
            JD
          </AvatarFallback>
        </Avatar>
        <Button
          variant="ghost"
          size="icon"
          onClick={handleLogout}
          disabled={isLoggingOut}
          className="h-8 w-8 text-muted-foreground hover:text-foreground shrink-0 cursor-pointer"
        >
          {isLoggingOut ? (
            <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
          ) : (
            <LogOut className="h-4 w-4" />
          )}
          <span className="sr-only">Sign out</span>
        </Button>
      </div>
    </header>
  );
}
