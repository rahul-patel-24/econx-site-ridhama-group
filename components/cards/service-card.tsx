import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Service } from "@/types";

export function ServiceCard({ service }: { service: Service }) {
  return (
    <Card className="premium-hover group h-full transition hover:-translate-y-1 hover:border-accent/40 hover:shadow-xl">
      <CardHeader>
        <div className="flex h-11 w-11 items-center justify-center rounded-md bg-secondary text-primary transition group-hover:scale-110 group-hover:bg-accent group-hover:text-white">
          <ShieldCheck className="h-5 w-5" />
        </div>
        <CardTitle className="text-primary">{service.shortTitle}</CardTitle>
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">{service.category}</p>
      </CardHeader>
      <CardContent>
        <p className="text-sm leading-7 text-muted-foreground">{service.summary}</p>
        <Link href={`/services/${service.slug}`} className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary">
          Explore service <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
        </Link>
      </CardContent>
    </Card>
  );
}
