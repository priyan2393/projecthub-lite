import { FolderPlus, CheckSquare, TrendingUp } from "lucide-react";

export default function HowItWorksSection() {
  const steps = [
    {
      number: "01",
      icon: FolderPlus,
      title: "Create a project",
      description: "Set up your workspace, set deadlines, and establish clear project goals.",
    },
    {
      number: "02",
      icon: CheckSquare,
      title: "Add tasks and notes",
      description: "Break down scope into actionable tasks and log key updates or decisions.",
    },
    {
      number: "03",
      icon: TrendingUp,
      title: "Track progress",
      description: "Monitor milestones, update status badges, and complete work on time.",
    },
  ];

  return (
    <section id="how-it-works" className="py-12 md:py-20 border-t border-border bg-background">
      <div className="mx-auto max-w-[1120px] px-4 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center gap-3 mb-10 md:mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Simple and intuitive workflow
          </h2>
          <p className="text-base text-muted-foreground max-w-2xl">
            No steep learning curve. Start organizing your freelance, student, or team projects in minutes.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div
                key={index}
                className="flex flex-col items-center md:items-start text-center md:text-left group relative"
              >
                {/* Step indicator and Icon */}
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-sm">
                    <Icon className="h-5 w-5" strokeWidth={2} />
                  </div>
                  <span className="text-3xl font-bold tracking-tight text-neutral-200 dark:text-neutral-800 select-none">
                    {step.number}
                  </span>
                </div>

                {/* Step Title & Description */}
                <h3 className="text-lg font-semibold text-foreground mt-4">
                  {step.title}
                </h3>
                <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
