import { StickyNote } from "lucide-react";
import NoteItem from "./note-item";

export default function NotesList({ notes }) {
  if (notes.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center border border-dashed border-border rounded-xl p-12 py-16 text-center bg-card">
        <StickyNote className="h-10 w-10 text-muted-foreground/60 mb-3" strokeWidth={1.5} />
        <p className="text-sm font-medium text-foreground">No notes found</p>
        <p className="text-xs text-muted-foreground mt-1 max-w-[280px]">
          Create project updates or meeting logs to align work details.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4 text-left">
      <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-4">
        Project Notes & Updates ({notes.length})
      </h3>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-2">
        {notes.map((note) => (
          <NoteItem key={note.id} note={note} />
        ))}
      </div>
    </div>
  );
}
