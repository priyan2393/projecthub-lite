"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FolderKanban, LayoutDashboard, Settings, LogOut, Loader2 } from "lucide-react";
import { Avatar, AvatarFallback } from " @/components/ui/avatar";
import { Button } from " @/components/ui/button";
import { Separator } from " @/components/ui/separator";
import DashboardNavItem from "./dashboard-nav-item";
import { logout } from " @/services/auth-service";

export default function DashboardSidebar({ className }) {
  const router = useRouter();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const navItems = [
    { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
    { href: "/projects", icon: FolderKanban, label: "Projects" },
    { href: "/settings", icon: Settings, label: "Settings" },
  ];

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
    <aside className={className}>
      {/* Sidebar Header: Logo */}
      <div className="flex h-16 items-center px-6">
        <Link href="/dashboard" className="flex items-center gap-2 font-semibold text-foreground">
          <FolderKanban className="h-5 w-5 text-foreground" strokeWidth={2.5} />
          <span>ProjectHub Lite</span>
        </Link>
      </div>

      <Separator />

      {/* Navigation links */}
      <nav className="flex-1 space-y-1 px-3 py-6">
        {navItems.map((item, idx) => (
          <DashboardNavItem
            key={idx}
            href={item.href}
            icon={item.icon}
            label={item.label}
          />
        ))}
      </nav>

      <Separator />

      {/* User profile footer */}
      <div className="p-4 flex items-center justify-between gap-3 bg-zinc-50/50 dark:bg-zinc-950/20">
        <div className="flex items-center gap-3 overflow-hidden">
          <Avatar className="h-9 w-9 border border-border">
            <AvatarFallback className="bg-zinc-200 dark:bg-zinc-800 text-foreground font-semibold text-sm">
              JD
            </AvatarFallback>
          </Avatar>
          <div className="flex flex-col text-left overflow-hidden">
            <span className="text-xs font-semibold text-foreground truncate">John Doe</span>
            <span className="text-[10px] text-muted-foreground truncate">john.doe@example.com</span>
          </div>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={handleLogout}
          disabled={isLoggingOut}
          className="h-8 w-8 text-muted-foreground hover:text-foreground hover:bg-zinc-100 dark:hover:bg-zinc-800 shrink-0 cursor-pointer"
        >
          {isLoggingOut ? (
            <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
          ) : (
            <LogOut className="h-4 w-4" />
          )}
          <span className="sr-only">Sign out</span>
        </Button>
      </div>
    </aside>
  );
}
