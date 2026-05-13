import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="container flex min-h-[60vh] flex-col items-start justify-center">
      <p className="text-sm font-semibold uppercase tracking-[0.24em] text-accent">404</p>
      <h1 className="mt-3 text-4xl font-semibold text-primary">Page not found</h1>
      <p className="mt-3 max-w-xl text-muted-foreground">
        This route may have moved as our consultancy knowledge base evolves.
      </p>
      <Button asChild className="mt-6">
        <Link href="/">Return home</Link>
      </Button>
    </div>
  );
}
