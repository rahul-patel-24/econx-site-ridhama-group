import Link from "next/link";
import { ArrowRight, PhoneCall } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CTASection() {
  return (
    <section className="section">
      <div className="container overflow-hidden rounded-lg bg-primary p-8 text-white md:p-12">
        <div className="grid gap-8 lg:grid-cols-[1.5fr_0.8fr] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#7ee2b8]">Consultation</p>
            <h2 className="mt-3 text-3xl font-semibold md:text-5xl">Need a certification roadmap that leadership can trust?</h2>
            <p className="mt-5 max-w-3xl leading-7 text-blue-50">
              Speak with ECONXG about scope, timelines, audit readiness, documentation maturity, and the most practical path for your organization.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
            <Button asChild variant="accent" size="lg">
              <Link href="/contact">Book consultation <ArrowRight className="h-4 w-4" /></Link>
            </Button>
            <Button asChild variant="secondary" size="lg">
              <a href="tel:+919876543210"><PhoneCall className="h-4 w-4" /> Call now</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
