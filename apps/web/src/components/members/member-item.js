import { useContext } from "react";
import { Avatar, AvatarFallback } from " @/components/ui/avatar";
import { Badge } from " @/components/ui/badge";
import { Button } from " @/components/ui/button";
import { Pencil, Trash2 } from "lucide-react";
import { MemberActionsContext } from " @/app/projects/[id]/page";

export default function MemberItem({ member }) {
  // Read actions context to route edit/delete actions past unmodified container templates
  const { onEdit, onDelete } = useContext(MemberActionsContext) || {};

  const displayName = member.name || "Collaborator";

  const initials = displayName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .substring(0, 2)
    .toUpperCase();

  return (
    <div className="flex items-center justify-between p-4 bg-card border border-border rounded-xl shadow-sm hover:shadow-md transition-shadow gap-4 text-left">
      <div className="flex items-center gap-3 overflow-hidden">
        <Avatar className="h-9 w-9 border border-border shrink-0">
          <AvatarFallback className="bg-zinc-100 dark:bg-zinc-800 text-foreground font-semibold text-sm">
            {initials}
          </AvatarFallback>
        </Avatar>
        <div className="flex flex-col overflow-hidden">
          <span className="text-sm font-semibold text-foreground truncate">{displayName}</span>
          <span className="text-xs text-muted-foreground truncate">{member.email}</span>
        </div>
      </div>
      <div className="flex items-center gap-2.5 shrink-0">
        <Badge variant="secondary" className="text-[10px] tracking-wider uppercase py-0.5 px-2 font-semibold shrink-0">
          {member.role || "Member"}
        </Badge>
        {onEdit && onDelete && (
          <div className="flex items-center border-l border-border pl-1.5 gap-0.5 ml-1 shrink-0">
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7 text-muted-foreground hover:text-foreground cursor-pointer shrink-0"
              onClick={() => onEdit(member)}
            >
              <Pencil className="h-3 w-3" />
              <span className="sr-only">Edit Member</span>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7 text-muted-foreground hover:text-destructive cursor-pointer shrink-0"
              onClick={() => onDelete(member)}
            >
              <Trash2 className="h-3 w-3" />
              <span className="sr-only">Remove Member</span>
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
