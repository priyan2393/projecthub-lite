import { useContext } from "react";
import { Circle, Activity, CheckCircle2, Clock, Flag, Pencil, Trash2 } from "lucide-react";
import { Badge } from " @/components/ui/badge";
import { Button } from " @/components/ui/button";
import { TaskActionsContext } from " @/app/projects/[id]/page";

export default function TaskItem({ task }) {
  // Read actions context to route edit/delete actions past unmodified container templates
  const { onEdit, onDelete } = useContext(TaskActionsContext) || {};

  // Map database lowercase tags to title-case display configurations
  const displayStatus = {
    todo: "Todo",
    doing: "Doing",
    done: "Done",
  }[task.status] || task.status;

  const displayPriority = {
    low: "Low",
    medium: "Medium",
    high: "High",
  }[task.priority] || task.priority;

  const formattedDueDate = task.dueDate
    ? new Date(task.dueDate).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : "No due date";

  const statusIcons = {
    "Todo": Circle,
    "Doing": Activity,
    "Done": CheckCircle2,
  };

  const statusColors = {
    "Todo": "text-muted-foreground",
    "Doing": "text-zinc-900 dark:text-zinc-50 animate-pulse",
    "Done": "text-zinc-500",
  };

  const priorityVariants = {
    "Low": "outline",
    "Medium": "secondary",
    "High": "destructive",
  };

  const Icon = statusIcons[displayStatus] || Circle;

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 bg-card border border-border rounded-xl shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-center gap-3">
        <Icon className={`h-5 w-5 shrink-0 ${statusColors[displayStatus] || "text-muted-foreground"}`} />
        <span className={`text-sm font-medium text-left ${displayStatus === "Done" ? "line-through text-muted-foreground" : "text-foreground"}`}>
          {task.title}
        </span>
      </div>

      <div className="flex items-center flex-wrap gap-2.5 sm:justify-end">
        <Badge variant={priorityVariants[displayPriority] || "outline"} className="text-[10px] tracking-wider uppercase py-0.5 px-2 font-semibold shrink-0">
          <Flag className="h-3 w-3 mr-1" />
          {displayPriority}
        </Badge>

        <div className="flex items-center gap-1 text-xs text-muted-foreground shrink-0">
          <Clock className="h-3.5 w-3.5" />
          <span>{formattedDueDate}</span>
        </div>

        {onEdit && onDelete && (
          <div className="flex items-center border-l border-border pl-1.5 gap-0.5 ml-1 shrink-0">
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7 text-muted-foreground hover:text-foreground cursor-pointer shrink-0"
              onClick={() => onEdit(task)}
            >
              <Pencil className="h-3 w-3" />
              <span className="sr-only">Edit Task</span>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7 text-muted-foreground hover:text-destructive cursor-pointer shrink-0"
              onClick={() => onDelete(task)}
            >
              <Trash2 className="h-3 w-3" />
              <span className="sr-only">Delete Task</span>
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
