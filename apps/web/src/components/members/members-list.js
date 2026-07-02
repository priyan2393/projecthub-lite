import { Users } from "lucide-react";
import MemberItem from "./member-item";

export default function MembersList({ members }) {
  if (members.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center border border-dashed border-border rounded-xl p-12 py-16 text-center bg-card">
        <Users className="h-10 w-10 text-muted-foreground/60 mb-3" strokeWidth={1.5} />
        <p className="text-sm font-medium text-foreground">No collaborators</p>
        <p className="text-xs text-muted-foreground mt-1 max-w-[280px]">
          Invite team members to work on this project.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4 text-left">
      <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-4">
        Workspace Team Members ({members.length})
      </h3>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {members.map((member, idx) => (
          <MemberItem key={idx} member={member} />
        ))}
      </div>
    </div>
  );
}
