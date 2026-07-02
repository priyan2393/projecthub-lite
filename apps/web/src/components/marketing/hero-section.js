import Link from "next/link";
import {
  Crown,
  CheckCircle2,
  Activity,
  Circle,
  Flag,
  Plus,
} from "lucide-react";
import { Button } from " @/components/ui/button";

export default function HeroSection() {
  return (
    <section className="py-12 md:py-20">
      <div className="mx-auto max-w-[1120px] px-4 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Column: Heading, Subheading & CTAs */}
          <div className="flex flex-col gap-6 text-center md:text-left items-center md:items-start">
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl leading-tight sm:leading-[56px] max-w-md md:max-w-none">
              Manage projects without the chaos.
            </h1>
            <p className="text-base text-muted-foreground sm:text-lg leading-relaxed max-w-xl">
              Track projects, tasks, deadlines, and updates in one simple workspace for students, freelancers, and small teams.
            </p>
            <div className="flex flex-wrap gap-4 justify-center md:justify-start w-full sm:w-auto">
              <Button size="lg" className="w-full sm:w-auto px-6" asChild>
                <Link href="/register">Get Started</Link>
              </Button>
              <Button size="lg" variant="outline" className="w-full sm:w-auto px-6" asChild>
                <Link href="/login">View Demo</Link>
              </Button>
            </div>
          </div>

          {/* Right Column: Premium CSS Dashboard Mock Card */}
          <div className="w-full max-w-md mx-auto md:max-w-none">
            <div className="rounded-2xl border border-border bg-card p-6 shadow-xl transition-all duration-300 hover:shadow-2xl hover:-translate-y-1">
              {/* Card Header */}
              <div className="flex items-start justify-between border-b border-border pb-4 mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Project
                    </span>
                    <span className="inline-flex items-center rounded-full bg-blue-50 px-2 py-0.5 text-xs font-medium text-blue-600 dark:bg-blue-950/30 dark:text-blue-400">
                      In Progress
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">
                    Website Redesign
                  </h3>
                </div>
                {/* Project Owner Indicator */}
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground bg-muted px-2.5 py-1 rounded-full">
                  <Crown className="h-3.5 w-3.5 text-foreground animate-pulse" />
                  <span className="font-medium text-foreground">Sarah K.</span>
                </div>
              </div>

              {/* Progress Tracker */}
              <div className="mb-6">
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="text-muted-foreground font-medium">Task Progress</span>
                  <span className="text-foreground font-semibold">68%</span>
                </div>
                <div className="h-2 w-full rounded-full bg-muted overflow-hidden">
                  <div
                    className="h-full bg-primary rounded-full transition-all duration-500"
                    style={{ width: "68%" }}
                  />
                </div>
              </div>

              {/* Tasks List */}
              <div className="space-y-3">
                <div className="text-xs font-semibold text-muted-foreground tracking-wider uppercase mb-1">
                  Tasks
                </div>

                {/* Task 1 (Done) */}
                <div className="flex items-center justify-between p-3 rounded-lg border border-border bg-background/50 hover:bg-background transition-colors">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="h-4 w-4 text-green-600 shrink-0" />
                    <span className="text-sm font-medium text-muted-foreground line-through">
                      Design wireframes & layouts
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center rounded-full bg-green-50 px-2 py-0.5 text-xs font-medium text-green-600 dark:bg-green-950/30 dark:text-green-400">
                      Done
                    </span>
                  </div>
                </div>

                {/* Task 2 (In Progress) */}
                <div className="flex items-center justify-between p-3 rounded-lg border border-border bg-background/50 hover:bg-background transition-colors">
                  <div className="flex items-center gap-3">
                    <Activity className="h-4 w-4 text-blue-600 shrink-0 animate-pulse" />
                    <span className="text-sm font-medium text-foreground">
                      Implement auth middleware
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center rounded-full bg-blue-50 px-2 py-0.5 text-xs font-medium text-blue-600 dark:bg-blue-950/30 dark:text-blue-400">
                      Doing
                    </span>
                    <span className="inline-flex items-center text-red-600 dark:text-red-400">
                      <Flag className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>

                {/* Task 3 (Todo) */}
                <div className="flex items-center justify-between p-3 rounded-lg border border-border bg-background/50 hover:bg-background transition-colors">
                  <div className="flex items-center gap-3">
                    <Circle className="h-4 w-4 text-muted-foreground shrink-0" />
                    <span className="text-sm font-medium text-foreground">
                      Database schema migration
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
                      Todo
                    </span>
                    <span className="inline-flex items-center text-yellow-600 dark:text-yellow-400">
                      <Flag className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </div>

              {/* Card Footer / Members & Add Task Button */}
              <div className="flex items-center justify-between border-t border-border pt-4 mt-4">
                <div className="flex items-center -space-x-1.5">
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-neutral-900 border border-background text-[10px] font-semibold text-white">
                    SK
                  </div>
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-neutral-600 border border-background text-[10px] font-semibold text-white">
                    JD
                  </div>
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-neutral-300 border border-background text-[10px] font-semibold text-neutral-800">
                    +3
                  </div>
                </div>
                <button className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors py-1 px-2 rounded hover:bg-muted">
                  <Plus className="h-3.5 w-3.5" />
                  <span>Add Task</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
