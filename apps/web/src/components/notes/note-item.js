import { useContext } from "react";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from " @/components/ui/card";
import { CalendarDays, Pencil, Trash2 } from "lucide-react";
import { Button } from " @/components/ui/button";
import { NoteActionsContext } from " @/app/projects/[id]/page";

export default function NoteItem({ note }) {
  // Read actions context to route edit/delete actions past unmodified container templates
  const { onEdit, onDelete } = useContext(NoteActionsContext) || {};

  // Database note objects do not have a title field. Map a dynamic fallback title.
  const displayTitle = note.title || `Note Update #${note.id ? note.id.substring(0, 5) : ""}`;

  const formattedDate = note.createdAt
    ? new Date(note.createdAt).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : "Recently";

  return (
    <Card className="border border-border bg-card shadow-sm hover:shadow-md transition-shadow rounded-xl flex flex-col justify-between h-full text-left">
      <div className="flex-1">
        <CardHeader className="pb-2 space-y-1">
          <div className="flex items-center justify-between gap-3">
            <CardTitle className="text-sm font-semibold text-foreground truncate">
              {displayTitle}
            </CardTitle>
            {onEdit && onDelete && (
              <div className="flex items-center gap-0.5 shrink-0">
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7 text-muted-foreground hover:text-foreground cursor-pointer shrink-0"
                  onClick={() => onEdit(note)}
                >
                  <Pencil className="h-3 w-3" />
                  <span className="sr-only">Edit Note</span>
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7 text-muted-foreground hover:text-destructive cursor-pointer shrink-0"
                  onClick={() => onDelete(note)}
                >
                  <Trash2 className="h-3 w-3" />
                  <span className="sr-only">Delete Note</span>
                </Button>
              </div>
            )}
          </div>
        </CardHeader>
        <CardContent className="pb-4">
          <p className="text-xs text-muted-foreground leading-relaxed whitespace-pre-wrap">
            {note.content}
          </p>
        </CardContent>
      </div>
      <CardFooter className="border-t border-border pt-3 text-[10px] text-muted-foreground flex items-center gap-1">
        <CalendarDays className="h-3.5 w-3.5 text-foreground shrink-0" />
        <span>Posted on {formattedDate}</span>
      </CardFooter>
    </Card>
  );
}
