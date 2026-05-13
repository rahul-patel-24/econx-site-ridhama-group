"use client";

import { Button } from "@/components/ui/button";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="container flex min-h-[60vh] flex-col items-start justify-center">
      <p className="text-sm font-semibold uppercase tracking-[0.24em] text-accent">Recovery</p>
      <h1 className="mt-3 text-3xl font-semibold text-primary">Something needs another look.</h1>
      <p className="mt-3 max-w-xl text-muted-foreground">
        The page could not render cleanly. Please retry, or contact ECONXG for direct support.
      </p>
      <Button className="mt-6" onClick={reset}>Try again</Button>
    </div>
  );
}
