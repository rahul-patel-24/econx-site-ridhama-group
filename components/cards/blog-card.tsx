import Link from "next/link";
import { ArrowRight, CalendarDays } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatDate } from "@/utils/format";
import type { BlogPost } from "@/types";

export function BlogCard({ post }: { post: BlogPost }) {
  return (
    <Card className="premium-hover group h-full overflow-hidden transition hover:-translate-y-1 hover:border-accent/40 hover:shadow-xl">
      <div className="h-2 bg-gradient-to-r from-primary via-accent to-[#4aa3ff] transition group-hover:h-3" />
      <CardHeader>
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">{post.category}</p>
        <CardTitle className="text-primary">{post.title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm leading-7 text-muted-foreground">{post.description}</p>
        <div className="mt-5 flex items-center gap-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-1"><CalendarDays className="h-3.5 w-3.5" /> {formatDate(post.date)}</span>
          <span>{post.readingTime}</span>
        </div>
        <Link href={`/blog/${post.slug}`} className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary">
          Read article <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
        </Link>
      </CardContent>
    </Card>
  );
}
