import Link from "next/link";
import { CalendarDays, ArrowRight, Pencil, Trash2 } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from " @/components/ui/card";
import { Button } from " @/components/ui/button";
import ProjectStatusBadge from "./project-status-badge";

export default function ProjectCard({ project, onEdit, onDelete }) {
  const displayStatus = {
    planned: "Planning",
    active: "In Progress",
    completed: "Completed",
    paused: "On Hold",
  }[project.status] || project.status;

  const formattedDeadline = project.deadline
    ? new Date(project.deadline).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : "No deadline";

  const progress = project.progress !== undefined 
    ? project.progress 
    : (project.status === "completed" ? 100 : 0);

  return (
    <Card className="border border-border bg-card shadow-sm rounded-xl transition-all duration-200 hover:shadow-md flex flex-col justify-between h-full">
      <div className="flex-1 min-w-0">
        <CardHeader className="space-y-1.5 pb-3">
          <div className="flex items-start justify-between gap-3 min-w-0">
            <CardTitle className="text-lg font-bold tracking-tight text-foreground truncate text-left flex-1 min-w-0">
              {project.title}
            </CardTitle>
            <ProjectStatusBadge status={displayStatus} />
          </div>
          <CardDescription className="line-clamp-2 text-sm text-muted-foreground min-h-[40px] text-left">
            {project.description}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 pb-4">
          {/* Progress bar */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>Progress</span>
              <span className="font-semibold text-foreground">{progress}%</span>
            </div>
            <div className="h-2 w-full rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
              <div
                className="h-full bg-zinc-900 dark:bg-zinc-50 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </CardContent>
      </div>
      <CardFooter className="border-t border-border pt-4 flex items-center justify-between text-xs text-muted-foreground gap-2">
        <div className="flex items-center gap-1.5 shrink-0">
          <CalendarDays className="h-4 w-4 shrink-0 text-foreground" />
          <span>{formattedDeadline}</span>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          <div className="flex items-center">
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-muted-foreground hover:text-foreground cursor-pointer shrink-0"
              onClick={(e) => {
                e.preventDefault();
                onEdit();
              }}
            >
              <Pencil className="h-3.5 w-3.5" />
              <span className="sr-only">Edit</span>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-muted-foreground hover:text-destructive cursor-pointer shrink-0"
              onClick={(e) => {
                e.preventDefault();
                onDelete();
              }}
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span className="sr-only">Delete</span>
            </Button>
          </div>
          <Button variant="ghost" size="sm" className="h-8 gap-1.5 px-3 text-muted-foreground hover:text-foreground cursor-pointer shrink-0" asChild>
            <Link href={`/projects/${project.id}`}>
              <span>Details</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
}
