"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from " @/lib/utils";

export default function DashboardNavItem({ href, icon: Icon, label }) {
  const pathname = usePathname();
  const isActive = pathname === href;

  return (
    <Link
      href={href}
      className={cn(
        "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-200",
        isActive
          ? "bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-zinc-50"
          : "text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-900/50 dark:hover:text-zinc-50"
      )}
    >
      <Icon className="h-5 w-5 shrink-0" strokeWidth={2} />
      <span>{label}</span>
    </Link>
  );
}
