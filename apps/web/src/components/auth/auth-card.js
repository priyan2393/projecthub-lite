import Link from "next/link";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from " @/components/ui/card";

export default function AuthCard({
  title,
  description,
  children,
  footerText,
  footerLinkText,
  footerLinkHref,
}) {
  return (
    <Card className="w-full max-w-[400px] border border-border bg-card shadow-sm rounded-xl">
      <CardHeader className="space-y-1 pb-4">
        <CardTitle className="text-2xl font-bold tracking-tight text-center text-foreground">
          {title}
        </CardTitle>
        {description && (
          <CardDescription className="text-center text-sm text-muted-foreground">
            {description}
          </CardDescription>
        )}
      </CardHeader>
      <CardContent className="pb-6">
        {children}
      </CardContent>
      {footerText && footerLinkText && footerLinkHref && (
        <CardFooter className="flex justify-center border-t border-border pt-4 text-sm text-muted-foreground">
          <span>{footerText}</span>
          <Link
            href={footerLinkHref}
            className="font-medium text-foreground hover:underline ml-1 transition-colors"
          >
            {footerLinkText}
          </Link>
        </CardFooter>
      )}
    </Card>
  );
}
