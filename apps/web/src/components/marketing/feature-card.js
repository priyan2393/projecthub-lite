import { Card, CardHeader, CardTitle, CardDescription } from " @/components/ui/card";
import { Badge } from " @/components/ui/badge";

export default function FeatureCard({ icon: Icon, title, description, isComingSoon }) {
  return (
    <Card className="h-full border border-border bg-card transition-all duration-200 hover:-translate-y-1 hover:shadow-md">
      <CardHeader className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary text-foreground">
            <Icon className="h-5 w-5" strokeWidth={2} />
          </div>
          {isComingSoon && (
            <Badge variant="secondary" className="text-[10px] uppercase tracking-wider font-semibold">
              Later
            </Badge>
          )}
        </div>
        <div className="flex flex-col gap-1.5 mt-2">
          <CardTitle className="text-base font-semibold text-foreground">
            {title}
          </CardTitle>
          <CardDescription className="text-sm text-muted-foreground leading-relaxed">
            {description}
          </CardDescription>
        </div>
      </CardHeader>
    </Card>
  );
}
