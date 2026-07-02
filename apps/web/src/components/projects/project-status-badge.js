import { Badge } from " @/components/ui/badge";

export default function ProjectStatusBadge({ status }) {
  const variants = {
    "Planning": "outline",
    "In Progress": "default",
    "Completed": "secondary",
    "On Hold": "destructive",
  };

  return (
    <Badge variant={variants[status] || "outline"} className="font-semibold text-[10px] tracking-wider uppercase py-0.5 px-2">
      {status}
    </Badge>
  );
}
