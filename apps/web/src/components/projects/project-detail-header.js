import Link from "next/link";
import { ChevronLeft, CalendarDays } from "lucide-react";
import { Button } from " @/components/ui/button";
import ProjectStatusBadge from "./project-status-badge";

export default function ProjectDetailHeader({ project }) {
  return (
    <div className="space-y-4 border-b border-border pb-6">
      {/* Back arrow */}
      <div className="text-left">
        <Button variant="ghost" size="sm" className="h-8 gap-1.5 px-3 text-muted-foreground hover:text-foreground cursor-pointer" asChild>
          <Link href="/projects">
            <ChevronLeft className="h-4 w-4" />
            <span>Back to Projects</span>
          </Link>
        </Button>
      </div>

      {/* Title and stats bar */}
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
        <div className="space-y-1.5 max-w-2xl text-left">
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              {project.title}
            </h2>
            <ProjectStatusBadge status={project.status} />
          </div>
          <p className="text-base text-muted-foreground leading-relaxed">
            {project.description}
          </p>
        </div>

        {/* Metrics box */}
        <div className="flex flex-col gap-3 min-w-[240px] bg-card border border-border rounded-xl p-4 shadow-sm w-full md:w-auto">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>Overall Progress</span>
            <span className="font-semibold text-foreground">{project.progress}%</span>
          </div>
          <div className="h-2 w-full rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
            <div
              className="h-full bg-zinc-900 dark:bg-zinc-50 rounded-full transition-all duration-300"
              style={{ width: `${project.progress}%` }}
            />
          </div>
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground mt-1">
            <CalendarDays className="h-4 w-4 shrink-0 text-foreground" />
            <span>Deadline:</span>
            <span className="font-medium text-foreground">{project.deadline || "No deadline"}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
