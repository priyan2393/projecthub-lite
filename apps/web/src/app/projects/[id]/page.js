"use client";

import { useState, useEffect, createContext } from "react";
import { useParams } from "next/navigation";
import { CheckSquare, StickyNote, Users, Loader2, AlertCircle, Plus } from "lucide-react";
import { Button } from " @/components/ui/button";
import DashboardShell from " @/components/dashboard/dashboard-shell";
import ProjectDetailHeader from " @/components/projects/project-detail-header";
import TaskList from " @/components/tasks/task-list";
import NotesList from " @/components/notes/notes-list";
import MembersList from " @/components/members/members-list";
import CreateTaskDialog from " @/components/tasks/create-task-dialog";
import EditTaskDialog from " @/components/tasks/edit-task-dialog";
import DeleteTaskDialog from " @/components/tasks/delete-task-dialog";
import CreateNoteDialog from " @/components/notes/create-note-dialog";
import EditNoteDialog from " @/components/notes/edit-note-dialog";
import DeleteNoteDialog from " @/components/notes/delete-note-dialog";
import CreateMemberDialog from " @/components/members/create-member-dialog";
import EditMemberDialog from " @/components/members/edit-member-dialog";
import DeleteMemberDialog from " @/components/members/delete-member-dialog";
import { fetchProjectById } from " @/services/project-service";
import { fetchProjectTasks } from " @/services/task-service";
import { fetchProjectNotes } from " @/services/note-service";
import { fetchProjectMembers } from " @/services/member-service";
import ProtectedRoute from " @/components/auth/protected-route";

// Export Contexts to route edit/delete callbacks to child items
export const TaskActionsContext = createContext(null);
export const NoteActionsContext = createContext(null);
export const MemberActionsContext = createContext(null);

export default function ProjectDetailPage() {
  const params = useParams();
  const { id } = params;
  const [activeTab, setActiveTab] = useState("tasks");

  const [project, setProject] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [notes, setNotes] = useState([]);
  const [members, setMembers] = useState([]);

  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Dialog triggers
  const [isCreateTaskOpen, setIsCreateTaskOpen] = useState(false);
  const [isEditTaskOpen, setIsEditTaskOpen] = useState(false);
  const [isDeleteTaskOpen, setIsDeleteTaskOpen] = useState(false);
  const [activeTask, setActiveTask] = useState(null);

  const [isCreateNoteOpen, setIsCreateNoteOpen] = useState(false);
  const [isEditNoteOpen, setIsEditNoteOpen] = useState(false);
  const [isDeleteNoteOpen, setIsDeleteNoteOpen] = useState(false);
  const [activeNote, setActiveNote] = useState(null);

  const [isCreateMemberOpen, setIsCreateMemberOpen] = useState(false);
  const [isEditMemberOpen, setIsEditMemberOpen] = useState(false);
  const [isDeleteMemberOpen, setIsDeleteMemberOpen] = useState(false);
  const [activeMember, setActiveMember] = useState(null);

  async function loadProjectData() {
    try {
      setIsLoading(true);
      setError(null);

      const [projectData, tasksData, notesData, membersData] = await Promise.all([
        fetchProjectById(id),
        fetchProjectTasks(id),
        fetchProjectNotes(id),
        fetchProjectMembers(id),
      ]);

      if (active) {
        setProject(projectData);
        setTasks(tasksData);
        setNotes(notesData);
        setMembers(membersData);
      }
    } catch (err) {
      if (active) {
        setError(err.message || "An error occurred while loading project details.");
      }
    } finally {
      if (active) {
        setIsLoading(false);
      }
    }
  }

  let active = true;
  useEffect(() => {
    if (!id) return;
    active = true;

    loadProjectData();
    return () => {
      active = false;
    };
  }, [id]);

  const handleTaskCreateSuccess = async () => {
    try {
      const tasksData = await fetchProjectTasks(id);
      setTasks(tasksData);
    } catch (err) {
      console.error("Failed to refresh tasks:", err);
    }
  };

  const handleEditTaskClick = (task) => {
    setActiveTask(task);
    setIsEditTaskOpen(true);
  };

  const handleDeleteTaskClick = (task) => {
    setActiveTask(task);
    setIsDeleteTaskOpen(true);
  };

  const handleNoteCreateSuccess = async () => {
    try {
      const notesData = await fetchProjectNotes(id);
      setNotes(notesData);
    } catch (err) {
      console.error("Failed to refresh notes:", err);
    }
  };

  const handleEditNoteClick = (note) => {
    setActiveNote(note);
    setIsEditNoteOpen(true);
  };

  const handleDeleteNoteClick = (note) => {
    setActiveNote(note);
    setIsDeleteNoteOpen(true);
  };

  const handleMemberCreateSuccess = async () => {
    try {
      const membersData = await fetchProjectMembers(id);
      setMembers(membersData);
    } catch (err) {
      console.error("Failed to refresh members:", err);
    }
  };

  const handleEditMemberClick = (member) => {
    setActiveMember(member);
    setIsEditMemberOpen(true);
  };

  const handleDeleteMemberClick = (member) => {
    setActiveMember(member);
    setIsDeleteMemberOpen(true);
  };

  if (isLoading) {
    return (
      <ProtectedRoute>
        <DashboardShell title="Project Details">
          <div className="flex flex-col items-center justify-center py-20 bg-card border border-border rounded-xl h-[400px]">
            <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
            <p className="text-sm text-muted-foreground mt-2">Loading workspace details...</p>
          </div>
        </DashboardShell>
      </ProtectedRoute>
    );
  }

  if (error || !project) {
    return (
      <ProtectedRoute>
        <DashboardShell title="Project Details">
          <div className="flex flex-col items-center justify-center p-8 bg-destructive/10 border border-destructive/20 rounded-xl text-center h-[400px]">
            <AlertCircle className="h-8 w-8 text-destructive mb-2" />
            <h3 className="text-sm font-semibold text-destructive">Failed to load project details</h3>
            <p className="text-xs text-muted-foreground mt-1">{error || "Project not found"}</p>
          </div>
        </DashboardShell>
      </ProtectedRoute>
    );
  }

  // Map backend casing values to the display formatting expected by ProjectDetailHeader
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

  // Calculate project progress percentage based on task completion
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((t) => t.status === "done").length;
  const progressPercent = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  const progress = project.progress !== undefined 
    ? project.progress 
    : (project.status === "completed" ? 100 : progressPercent);

  const mappedProject = {
    ...project,
    status: displayStatus,
    deadline: formattedDeadline,
    progress,
  };

  return (
    <ProtectedRoute>
      <TaskActionsContext.Provider
        value={{
          onEdit: handleEditTaskClick,
          onDelete: handleDeleteTaskClick,
        }}
      >
        <NoteActionsContext.Provider
          value={{
            onEdit: handleEditNoteClick,
            onDelete: handleDeleteNoteClick,
          }}
        >
          <MemberActionsContext.Provider
            value={{
              onEdit: handleEditMemberClick,
              onDelete: handleDeleteMemberClick,
            }}
          >
            <DashboardShell title={mappedProject.title}>
              <div className="space-y-6">
                {/* Detail Header */}
                <ProjectDetailHeader project={mappedProject} />

                {/* Navigation Tabs */}
                <div className="border-b border-border flex items-center gap-6">
                  <button
                    onClick={() => setActiveTab("tasks")}
                    className={`flex items-center gap-1.5 pb-3 text-sm font-semibold border-b-2 transition-colors duration-200 cursor-pointer ${
                      activeTab === "tasks"
                        ? "border-foreground text-foreground"
                        : "border-transparent text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <CheckSquare className="h-4 w-4" />
                    <span>Tasks</span>
                  </button>
                  <button
                    onClick={() => setActiveTab("notes")}
                    className={`flex items-center gap-1.5 pb-3 text-sm font-semibold border-b-2 transition-colors duration-200 cursor-pointer ${
                      activeTab === "notes"
                        ? "border-foreground text-foreground"
                        : "border-transparent text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <StickyNote className="h-4 w-4" />
                    <span>Notes</span>
                  </button>
                  <button
                    onClick={() => setActiveTab("members")}
                    className={`flex items-center gap-1.5 pb-3 text-sm font-semibold border-b-2 transition-colors duration-200 cursor-pointer ${
                      activeTab === "members"
                        ? "border-foreground text-foreground"
                        : "border-transparent text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <Users className="h-4 w-4" />
                    <span>Members</span>
                  </button>
                </div>

                {/* Tab Content Panels */}
                <div className="pt-2">
                  {activeTab === "tasks" && (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <h3 className="text-base font-semibold text-foreground text-left">Project Checklist</h3>
                        <Button 
                          size="sm" 
                          className="gap-1.5 cursor-pointer text-xs h-8"
                          onClick={() => setIsCreateTaskOpen(true)}
                        >
                          <Plus className="h-3.5 w-3.5" />
                          <span>Add Task</span>
                        </Button>
                      </div>
                      <TaskList tasks={tasks} />
                    </div>
                  )}

                  {activeTab === "notes" && (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <h3 className="text-base font-semibold text-foreground text-left">Project Updates</h3>
                        <Button 
                          size="sm" 
                          className="gap-1.5 cursor-pointer text-xs h-8"
                          onClick={() => setIsCreateNoteOpen(true)}
                        >
                          <Plus className="h-3.5 w-3.5" />
                          <span>Add Note</span>
                        </Button>
                      </div>
                      <NotesList notes={notes} />
                    </div>
                  )}

                  {activeTab === "members" && (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <h3 className="text-base font-semibold text-foreground text-left">Collaborators</h3>
                        <Button 
                          size="sm" 
                          className="gap-1.5 cursor-pointer text-xs h-8"
                          onClick={() => setIsCreateMemberOpen(true)}
                        >
                          <Plus className="h-3.5 w-3.5" />
                          <span>Add Member</span>
                        </Button>
                      </div>
                      <MembersList members={members} />
                    </div>
                  )}
                </div>
              </div>

              {/* Create Task Dialog */}
              <CreateTaskDialog
                projectId={id}
                isOpen={isCreateTaskOpen}
                onClose={() => setIsCreateTaskOpen(false)}
                onSuccess={handleTaskCreateSuccess}
              />

              {/* Edit Task Dialog */}
              <EditTaskDialog
                task={activeTask}
                isOpen={isEditTaskOpen}
                onClose={() => {
                  setIsEditTaskOpen(false);
                  setActiveTask(null);
                }}
                onSuccess={handleTaskCreateSuccess}
              />

              {/* Delete Task Dialog */}
              <DeleteTaskDialog
                task={activeTask}
                isOpen={isDeleteTaskOpen}
                onClose={() => {
                  setIsDeleteTaskOpen(false);
                  setActiveTask(null);
                }}
                onSuccess={handleTaskCreateSuccess}
              />

              {/* Create Note Dialog */}
              <CreateNoteDialog
                projectId={id}
                isOpen={isCreateNoteOpen}
                onClose={() => setIsCreateNoteOpen(false)}
                onSuccess={handleNoteCreateSuccess}
              />

              {/* Edit Note Dialog */}
              <EditNoteDialog
                note={activeNote}
                isOpen={isEditNoteOpen}
                onClose={() => {
                  setIsEditNoteOpen(false);
                  setActiveNote(null);
                }}
                onSuccess={handleNoteCreateSuccess}
              />

              {/* Delete Note Dialog */}
              <DeleteNoteDialog
                note={activeNote}
                isOpen={isDeleteNoteOpen}
                onClose={() => {
                  setIsDeleteNoteOpen(false);
                  setActiveNote(null);
                }}
                onSuccess={handleNoteCreateSuccess}
              />

              {/* Create Member Dialog */}
              <CreateMemberDialog
                projectId={id}
                isOpen={isCreateMemberOpen}
                onClose={() => setIsCreateMemberOpen(false)}
                onSuccess={handleMemberCreateSuccess}
              />

              {/* Edit Member Dialog */}
              <EditMemberDialog
                member={activeMember}
                isOpen={isEditMemberOpen}
                onClose={() => {
                  setIsEditMemberOpen(false);
                  setActiveMember(null);
                }}
                onSuccess={handleMemberCreateSuccess}
              />

              {/* Delete Member Dialog */}
              <DeleteMemberDialog
                member={activeMember}
                isOpen={isDeleteMemberOpen}
                onClose={() => {
                  setIsDeleteMemberOpen(false);
                  setActiveMember(null);
                }}
                onSuccess={handleMemberCreateSuccess}
              />
            </DashboardShell>
          </MemberActionsContext.Provider>
        </NoteActionsContext.Provider>
      </TaskActionsContext.Provider>
    </ProtectedRoute>
  );
}
