import { Sparkles } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription } from " @/components/ui/card";
import { Badge } from " @/components/ui/badge";

export default function AIPreviewSection() {
  const row1 = [
    {
      title: "Generate project plan",
      description: "Turn your project idea into a structured roadmap with defined phases and deadlines in seconds.",
    },
    {
      title: "Break tasks down",
      description: "Decompose high-level milestones into small, clear, actionable checklist tasks automatically.",
    },
    {
      title: "Summarize progress",
      description: "Instantly compile active, completed, and blocked tracks into a high-level health report.",
    },
  ];

  const row2 = [
    {
      title: "Generate client update",
      description: "Draft professional progress summaries or Slack status emails for stakeholders without manual writing.",
    },
    {
      title: "Check project risks",
      description: "Proactively scan deadlines, overdue assignments, and task velocity to highlight risk alerts.",
    },
  ];

  return (
    <section id="ai-preview" className="py-12 md:py-20 border-t border-border bg-background relative overflow-hidden">
      {/* Background radial highlight for AI look */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-neutral-100/30 dark:bg-neutral-900/10 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="mx-auto max-w-[1120px] px-4 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center gap-3 mb-10 md:mb-12">
          <Badge variant="outline" className="text-[10px] uppercase tracking-wider font-semibold border-neutral-300 dark:border-neutral-700 bg-background/50">
            Coming Later
          </Badge>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl flex items-center gap-2">
            Supercharge workflows with Gemini AI
          </h2>
          <p className="text-base text-muted-foreground max-w-2xl">
            A future-focused preview of intelligent features designed to automate planning, task splitting, and progress summarization.
          </p>
        </div>

        {/* AI Cards Grid */}
        <div className="flex flex-col gap-6">
          {/* Row 1: 3 Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {row1.map((item, index) => (
              <Card key={index} className="border border-border bg-linear-to-b from-card to-zinc-50/50 dark:to-zinc-950/20 hover:-translate-y-1 hover:shadow-md transition-all duration-200">
                <CardHeader className="flex flex-col gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/5 text-primary dark:bg-primary-foreground/10 dark:text-primary-foreground">
                    <Sparkles className="h-4 w-4" strokeWidth={2} />
                  </div>
                  <div className="flex flex-col gap-1.5 mt-2">
                    <CardTitle className="text-base font-semibold text-foreground">
                      {item.title}
                    </CardTitle>
                    <CardDescription className="text-sm text-muted-foreground leading-relaxed">
                      {item.description}
                    </CardDescription>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>

          {/* Row 2: 2 Cards (Centered on larger screens) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:max-w-2xl lg:mx-auto lg:w-full">
            {row2.map((item, index) => (
              <Card key={index} className="border border-border bg-linear-to-b from-card to-zinc-50/50 dark:to-zinc-950/20 hover:-translate-y-1 hover:shadow-md transition-all duration-200">
                <CardHeader className="flex flex-col gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/5 text-primary dark:bg-primary-foreground/10 dark:text-primary-foreground">
                    <Sparkles className="h-4 w-4" strokeWidth={2} />
                  </div>
                  <div className="flex flex-col gap-1.5 mt-2">
                    <CardTitle className="text-base font-semibold text-foreground">
                      {item.title}
                    </CardTitle>
                    <CardDescription className="text-sm text-muted-foreground leading-relaxed">
                      {item.description}
                    </CardDescription>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
