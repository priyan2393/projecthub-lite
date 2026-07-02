import DashboardSidebar from "./dashboard-sidebar";
import DashboardTopbar from "./dashboard-topbar";

export default function DashboardShell({ children, title = "Dashboard" }) {
  return (
    <div className="flex min-h-screen bg-background">
      {/* Desktop Sidebar (visible on md+) */}
      <DashboardSidebar className="hidden md:flex flex-col w-64 h-screen sticky top-0 border-r border-border bg-card" />

      {/* Main Content Pane */}
      <div className="flex-1 flex flex-col min-h-screen">
        <DashboardTopbar title={title} />
        <main className="flex-1 p-6 md:p-8 bg-zinc-50/30 dark:bg-zinc-950/10">
          <div className="max-w-[1120px] mx-auto w-full h-full">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
