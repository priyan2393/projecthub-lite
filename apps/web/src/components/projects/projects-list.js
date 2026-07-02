import { FolderKanban } from "lucide-react";
import ProjectCard from "./project-card";

export default function ProjectsList({ projects, onEditProject, onDeleteProject }) {
  if (projects.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center border border-dashed border-border rounded-xl p-12 py-16 text-center bg-card">
        <FolderKanban className="h-10 w-10 text-muted-foreground/60 mb-3" strokeWidth={1.5} />
        <p className="text-sm font-medium text-foreground">No projects found</p>
        <p className="text-xs text-muted-foreground mt-1 max-w-[280px]">
          Try modifying your search queries or status filters.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 md:gap-6">
      {projects.map((project) => (
        <ProjectCard
          key={project.id}
          project={project}
          onEdit={() => onEditProject(project)}
          onDelete={() => onDeleteProject(project)}
        />
      ))}
    </div>
  );
}
