"use client";

import { useState, useEffect } from "react";
import { Search, Plus, SlidersHorizontal, Loader2, AlertCircle } from "lucide-react";
import { Button } from " @/components/ui/button";
import { Input } from " @/components/ui/input";
import DashboardShell from " @/components/dashboard/dashboard-shell";
import ProjectsList from " @/components/projects/projects-list";
import CreateProjectDialog from " @/components/projects/create-project-dialog";
import EditProjectDialog from " @/components/projects/edit-project-dialog";
import DeleteProjectDialog from " @/components/projects/delete-project-dialog";
import { fetchProjects } from " @/services/project-service";
import ProtectedRoute from " @/components/auth/protected-route";

export default function ProjectsPage() {
  const [projects, setProjects] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  // Project dialog states
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [activeProject, setActiveProject] = useState(null);

  async function loadProjects() {
    try {
      setIsLoading(true);
      setError(null);
      const data = await fetchProjects();
      setProjects(data);
    } catch (err) {
      setError(err.message || "An error occurred while loading projects.");
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    loadProjects();
  }, []);

  const handleCreateSuccess = () => {
    loadProjects();
  };

  const handleEditClick = (project) => {
    setActiveProject(project);
    setIsEditOpen(true);
  };

  const handleDeleteClick = (project) => {
    setActiveProject(project);
    setIsDeleteOpen(true);
  };

  const filteredProjects = projects.filter((project) => {
    const matchesSearch = project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (project.description && project.description.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesFilter = statusFilter === "All" ||
      (statusFilter === "Planned" && project.status === "planned") ||
      (statusFilter === "In Progress" && project.status === "active") ||
      (statusFilter === "Completed" && project.status === "completed") ||
      (statusFilter === "On Hold" && project.status === "paused");

    return matchesSearch && matchesFilter;
  });

  return (
    <ProtectedRoute>
      <DashboardShell title="Projects">
        <div className="space-y-6">
          {/* Header Action Section */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            {/* Search Input */}
            <div className="relative max-w-sm w-full">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search projects..."
                className="pl-9 h-9"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            {/* Filter controls and Creation button */}
            <div className="flex items-center gap-3 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
              <div className="flex items-center gap-1.5 border border-border rounded-lg p-0.5 bg-zinc-50/50 dark:bg-zinc-900/50 text-[11px] font-semibold shrink-0">
                {["All", "Planned", "In Progress", "Completed", "On Hold"].map((filter) => (
                  <button
                    key={filter}
                    onClick={() => setStatusFilter(filter)}
                    className={`px-2.5 py-1 rounded-md transition-colors duration-200 shrink-0 cursor-pointer ${
                      statusFilter === filter
                        ? "bg-background text-foreground shadow-sm"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {filter}
                  </button>
                ))}
              </div>

              <Button 
                onClick={() => setIsCreateOpen(true)}
                className="gap-1.5 h-9 shrink-0 text-xs cursor-pointer font-semibold"
              >
                <Plus className="h-4 w-4" />
                <span>New Project</span>
              </Button>
            </div>
          </div>

          {/* List panel */}
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-20 bg-card border border-border rounded-xl">
              <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
              <p className="text-sm text-muted-foreground mt-2">Loading projects...</p>
            </div>
          ) : error ? (
            <div className="flex flex-col items-center justify-center p-8 bg-destructive/10 border border-destructive/20 rounded-xl text-center">
              <AlertCircle className="h-8 w-8 text-destructive mb-2" />
              <h3 className="text-sm font-semibold text-destructive">Failed to load projects</h3>
              <p className="text-xs text-muted-foreground mt-1">{error}</p>
            </div>
          ) : (
            <ProjectsList 
              projects={filteredProjects} 
              onEditProject={handleEditClick}
              onDeleteProject={handleDeleteClick}
            />
          )}
        </div>

        {/* Create Project Modal */}
        <CreateProjectDialog 
          isOpen={isCreateOpen} 
          onClose={() => setIsCreateOpen(false)} 
          onSuccess={handleCreateSuccess}
        />

        {/* Edit Project Modal */}
        <EditProjectDialog
          project={activeProject}
          isOpen={isEditOpen}
          onClose={() => {
            setIsEditOpen(false);
            setActiveProject(null);
          }}
          onSuccess={loadProjects}
        />

        {/* Delete Project Modal */}
        <DeleteProjectDialog
          project={activeProject}
          isOpen={isDeleteOpen}
          onClose={() => {
            setIsDeleteOpen(false);
            setActiveProject(null);
          }}
          onSuccess={loadProjects}
        />
      </DashboardShell>
    </ProtectedRoute>
  );
}
