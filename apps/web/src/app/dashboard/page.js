"use client";

import { useState, useEffect } from "react";
import { FolderKanban, CircleDot, CheckCircle2, Clock, Loader2, AlertCircle } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from " @/components/ui/card";
import DashboardShell from " @/components/dashboard/dashboard-shell";
import { fetchDashboardStats } from " @/services/dashboard-service";
import ProtectedRoute from " @/components/auth/protected-route";

export default function DashboardPage() {
  const [statsData, setStatsData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;
    async function loadStats() {
      try {
        setIsLoading(true);
        setError(null);
        const data = await fetchDashboardStats();
        if (active) {
          setStatsData(data);
        }
      } catch (err) {
        if (active) {
          setError(err.message || "An error occurred while loading dashboard stats.");
        }
      } finally {
        if (active) {
          setIsLoading(false);
        }
      }
    }
    loadStats();
    return () => {
      active = false;
    };
  }, []);

  const stats = [
    {
      title: "Total Projects",
      value: statsData ? String(statsData.totalProjects) : "0",
      description: "All projects in workspace",
      icon: FolderKanban,
      color: "text-zinc-600 dark:text-zinc-400",
    },
    {
      title: "Active Projects",
      value: statsData ? String(statsData.activeProjects) : "0",
      description: "Currently in progress",
      icon: CircleDot,
      color: "text-zinc-900 dark:text-zinc-100",
    },
    {
      title: "Completed Projects",
      value: statsData ? String(statsData.completedProjects) : "0",
      description: "Archived work tracks",
      icon: CheckCircle2,
      color: "text-zinc-600 dark:text-zinc-400",
    },
    {
      title: "Pending Tasks",
      value: statsData ? String(statsData.pendingTasks) : "0",
      description: "Due across all projects",
      icon: Clock,
      color: "text-zinc-900 dark:text-zinc-100",
    },
  ];

  return (
    <ProtectedRoute>
      <DashboardShell title="Dashboard">
        <div className="space-y-6">
          {/* Welcome Section */}
          <div className="flex flex-col gap-1 text-left">
            <h2 className="text-2xl font-bold tracking-tight text-foreground">
              Welcome to your workspace
            </h2>
            <p className="text-sm text-muted-foreground">
              Here's an overview of your projects and pending action items.
            </p>
          </div>

          {/* Content Panel based on State */}
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-20 bg-card border border-border rounded-xl">
              <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
              <p className="text-sm text-muted-foreground mt-2">Loading workspace stats...</p>
            </div>
          ) : error ? (
            <div className="flex flex-col items-center justify-center p-8 bg-destructive/10 border border-destructive/20 rounded-xl text-center">
              <AlertCircle className="h-8 w-8 text-destructive mb-2" />
              <h3 className="text-sm font-semibold text-destructive">Failed to load dashboard metrics</h3>
              <p className="text-xs text-muted-foreground mt-1">{error}</p>
            </div>
          ) : (
            /* Stats Grid */
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 md:gap-6">
              {stats.map((stat, idx) => {
                const Icon = stat.icon;
                return (
                  <Card key={idx} className="border border-border bg-card shadow-sm rounded-xl transition-all duration-200 hover:shadow-md">
                    <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                      <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        {stat.title}
                      </span>
                      <Icon className={`h-5 w-5 ${stat.color}`} strokeWidth={2} />
                    </CardHeader>
                    <CardContent className="pt-2 text-left">
                      <div className="text-3xl font-bold tracking-tight text-foreground">
                        {stat.value}
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">
                        {stat.description}
                      </p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      </DashboardShell>
    </ProtectedRoute>
  );
}
