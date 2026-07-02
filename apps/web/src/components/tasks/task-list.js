import { CheckSquare } from "lucide-react";
import TaskItem from "./task-item";

export default function TaskList({ tasks }) {
  if (tasks.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center border border-dashed border-border rounded-xl p-12 py-16 text-center bg-card">
        <CheckSquare className="h-10 w-10 text-muted-foreground/60 mb-3" strokeWidth={1.5} />
        <p className="text-sm font-medium text-foreground">No tasks found</p>
        <p className="text-xs text-muted-foreground mt-1 max-w-[280px]">
          Add tasks to keep your project tracks moving.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3 text-left">
      <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-4">
        Project Checklist Tasks ({tasks.length})
      </h3>
      <div className="space-y-3">
        {tasks.map((task) => (
          <TaskItem key={task.id} task={task} />
        ))}
      </div>
    </div>
  );
}
