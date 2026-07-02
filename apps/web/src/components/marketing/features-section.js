import {
  FolderKanban,
  CheckSquare,
  StickyNote,
  Users,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";
import FeatureCard from "./feature-card";

const features = [
  {
    icon: FolderKanban,
    title: "Project Tracking",
    description: "Manage multiple projects with clear deadlines, progress metrics, and ownership details in one place.",
  },
  {
    icon: CheckSquare,
    title: "Task Management",
    description: "Break down projects into actionable tasks. Filter by Todo, Doing, Done, and prioritize (Low, Medium, High).",
  },
  {
    icon: StickyNote,
    title: "Notes & Updates",
    description: "Add rich updates, quick reminders, and project decisions directly within your workspace for team alignment.",
  },
  {
    icon: Users,
    title: "Team Members",
    description: "Invite collaborators, assign owners, and coordinate workflows seamlessly with students and small teams.",
  },
  {
    icon: SlidersHorizontal,
    title: "Search & Filters",
    description: "Quickly locate projects and filter tasks by status or priority. Stay organized even with multiple active tracks.",
  },
  {
    icon: Sparkles,
    title: "AI Features",
    description: "Generate automated task breakdowns, project plans, risk assessment checks, and client progress summaries.",
    isComingSoon: true,
  },
];

export default function FeaturesSection() {
  return (
    <section id="features" className="py-12 md:py-20 border-t border-border bg-background">
      <div className="mx-auto max-w-[1120px] px-4 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center gap-3 mb-10 md:mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Everything you need to keep work moving
          </h2>
          <p className="text-base text-muted-foreground max-w-2xl">
            A simple, lightweight workspace designed specifically for freelancers, students, and small teams to focus on execution.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <FeatureCard
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              isComingSoon={feature.isComingSoon}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
