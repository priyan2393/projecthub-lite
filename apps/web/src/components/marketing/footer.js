import Link from "next/link";
import { FolderKanban } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-background py-12 md:py-20">
      <div className="mx-auto max-w-[1120px] px-4 sm:px-8">
        <div className="flex flex-col md:flex-row items-start justify-between gap-8 pb-8">
          {/* Brand and Description */}
          <div className="flex flex-col max-w-sm">
            <Link href="/" className="flex items-center gap-2 font-semibold text-foreground">
              <FolderKanban className="h-5 w-5 text-foreground" strokeWidth={2.5} />
              <span>ProjectHub Lite</span>
            </Link>
            <p className="text-sm text-muted-foreground mt-3 leading-relaxed">
              A simple, clutter-free project management tool for students, freelancers, and small teams.
            </p>
          </div>

          {/* Footer Links */}
          <div className="flex flex-wrap gap-x-12 gap-y-6">
            <div className="flex flex-col gap-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-foreground">
                Product
              </span>
              <Link
                href="#features"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                Features
              </Link>
              <Link
                href="#how-it-works"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                How It Works
              </Link>
              <Link
                href="#faq"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                FAQ
              </Link>
            </div>
            <div className="flex flex-col gap-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-foreground">
                Account
              </span>
              <Link
                href="/login"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                Login
              </Link>
              <Link
                href="/register"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                Register
              </Link>
            </div>
            <div className="flex flex-col gap-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-foreground">
                Community
              </span>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                <svg
                  className="h-4 w-4 shrink-0"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                  <path d="M9 18c-4.51 2-5-2-7-2" />
                </svg>
                <span>GitHub</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="border-t border-border pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} ProjectHub Lite. All rights reserved.
          </span>
          <span className="text-xs text-muted-foreground">
            Made for freelancers, students, and small teams.
          </span>
        </div>
      </div>
    </footer>
  );
}
