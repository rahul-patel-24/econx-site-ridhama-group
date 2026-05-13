import Link from "next/link";
import { ChevronRight } from "lucide-react";

export function Breadcrumbs({ items }: { items: { label: string; href: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="container flex flex-wrap items-center gap-2 pt-8 text-sm text-muted-foreground">
      <Link href="/" className="hover:text-primary">Home</Link>
      {items.map((item) => (
        <span key={item.href} className="flex items-center gap-2">
          <ChevronRight className="h-4 w-4" />
          <Link href={item.href} className="hover:text-primary">{item.label}</Link>
        </span>
      ))}
    </nav>
  );
}
