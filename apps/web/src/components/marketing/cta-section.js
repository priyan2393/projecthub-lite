import Link from "next/link";
import { Button } from " @/components/ui/button";

export default function CTASection() {
  return (
    <section className="py-12 md:py-20 border-t border-border bg-linear-to-b from-background to-zinc-50/50 dark:to-zinc-950/20">
      <div className="mx-auto max-w-[1120px] px-4 sm:px-8">
        <div className="flex flex-col items-center text-center gap-6 max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Start managing projects with clarity.
          </h2>
          <p className="text-base text-muted-foreground sm:text-lg leading-relaxed">
            Create projects, organize tasks, and track progress from one simple workspace.
          </p>
          <div className="flex flex-wrap gap-4 justify-center w-full sm:w-auto mt-2">
            <Button size="lg" className="w-full sm:w-auto px-6" asChild>
              <Link href="/register">Get Started</Link>
            </Button>
            <Button size="lg" variant="outline" className="w-full sm:w-auto px-6" asChild>
              <Link href="/login">Login</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
