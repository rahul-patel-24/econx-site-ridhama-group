import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { stats } from "@/data/site";
import { ServiceOrbit } from "@/components/sections/service-orbit";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-border subtle-grid">
      <div className="hero-halo" />
      <div className="container grid min-h-[auto] gap-10 py-14 sm:py-16 lg:min-h-[760px] lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        <div className="reveal">
          <p className="reveal inline-flex max-w-full rounded-md border border-border bg-white px-3 py-1 text-sm font-semibold text-accent">
            ISO consultant in Vadodara, Gujarat and India
          </p>
          <h1 className="reveal reveal-delay-1 mt-6 text-balance text-[2.45rem] font-semibold leading-[1.08] tracking-tight text-primary md:text-6xl">
            Audit-ready ISO certification and business compliance systems.
          </h1>
          <p className="reveal reveal-delay-2 mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
            ECONXG Innovations helps manufacturers, exporters, labs, technology teams, and enterprise operations build practical management systems for ISO, ESG, product compliance, and operational excellence.
          </p>
          <div className="reveal reveal-delay-3 mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/contact">Get consultation <ArrowRight className="h-4 w-4" /></Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/services">Explore services</Link>
            </Button>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {["Vadodara HQ", "Global desk", "Certification-ready"].map((item) => (
              <div key={item} className="flex items-center gap-2 text-sm font-semibold text-foreground">
                <CheckCircle2 className="h-5 w-5 text-accent" /> {item}
              </div>
            ))}
          </div>
        </div>
        <div className="min-w-0 w-full">
          <ServiceOrbit />
        </div>
      </div>
      <div className="container grid gap-4 pb-12 md:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="premium-hover reveal rounded-lg border border-border bg-white p-5 transition hover:-translate-y-1 hover:shadow-lg">
            <p className="text-3xl font-semibold text-primary">{stat.value}</p>
            <p className="mt-2 text-sm text-muted-foreground">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
