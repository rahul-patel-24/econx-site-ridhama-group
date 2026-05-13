import { BadgeCheck } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatDate } from "@/utils/format";
import type { SocialUpdate } from "@/types";

export function SocialFeedCard({ update }: { update: SocialUpdate }) {
  return (
    <Card className="premium-hover bg-white/90 transition hover:-translate-y-1 hover:border-accent/40 hover:shadow-lg">
      <CardHeader>
        <div className="flex items-center justify-between gap-3">
          <span className="rounded-md bg-secondary px-3 py-1 text-xs font-semibold text-primary">{update.type}</span>
          <span className="text-xs text-muted-foreground">{formatDate(update.date)}</span>
        </div>
        <CardTitle className="flex items-start gap-2 text-primary">
          <BadgeCheck className="mt-1 h-5 w-5 shrink-0 text-accent" />
          {update.title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm leading-7 text-muted-foreground">{update.body}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {update.tags.map((tag) => (
            <span key={tag} className="rounded-md border border-border px-2.5 py-1 text-xs font-medium text-muted-foreground">#{tag}</span>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
