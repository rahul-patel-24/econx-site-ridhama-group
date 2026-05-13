import { CheckCircle2, Compass, Leaf, LineChart, Sparkles, Users } from "lucide-react";
import { companyProfile, differentiators, managementSystemBenefits, strategyPillars } from "@/data/site";

const profileCards = [
  { title: "Purpose", body: companyProfile.purpose, icon: Compass },
  { title: "Vision", body: companyProfile.vision[0], icon: LineChart },
  { title: "Values", body: companyProfile.values[0], icon: Leaf },
];

export function CompanyProfileSection() {
  return (
    <section className="section relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-64 w-[min(100%,48rem)] -translate-x-1/2 rounded-full bg-primary/[0.05] blur-3xl"
      />

      <div className="container relative">
        {/* Intro: horizontal on large screens, centered stack on small */}
        <div className="mx-auto max-w-5xl">
          <div className="flex flex-col items-center gap-6 rounded-2xl border border-border bg-white/90 px-6 py-8 text-center shadow-sm backdrop-blur-sm md:flex-row md:items-stretch md:gap-0 md:px-0 md:py-0 md:text-left">
            <div className="flex shrink-0 flex-col items-center justify-center gap-3 border-border md:w-[28%] md:border-r md:px-6 md:py-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary text-primary">
                <Sparkles className="h-6 w-6" />
              </div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">{companyProfile.group}</p>
            </div>

            <div className="min-w-0 flex-1 md:border-r md:border-border md:px-8 md:py-8">
              <p className="text-center text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-muted-foreground md:text-left">
                Heritage practice
              </p>
              <h2 className="mt-2 text-balance text-center text-2xl font-semibold leading-tight tracking-tight text-primary md:text-left md:text-3xl">
                {companyProfile.legacyName}
              </h2>
            </div>

            <div className="flex w-full min-w-0 flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-primary/20 bg-secondary/40 px-5 py-5 md:w-[32%] md:border-0 md:bg-transparent md:px-6 md:py-8">
              <p className="text-xs font-semibold uppercase tracking-wider text-primary/80">Operating brand</p>
              <p className="text-center text-xl font-semibold text-primary md:text-2xl">{companyProfile.brand}</p>
              <p className="text-center text-sm font-medium text-accent">{companyProfile.tagline}</p>
            </div>
          </div>

          <p className="mx-auto mt-6 max-w-3xl text-center text-base leading-relaxed text-muted-foreground">
            {companyProfile.tagline} through sustainable, practical, and measurable management-system consulting.
          </p>
        </div>

        {/* Purpose / Vision / Values — horizontal row */}
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {profileCards.map((card) => (
            <article
              key={card.title}
              className="flex h-full flex-col rounded-2xl border border-border bg-white p-6 shadow-sm transition hover:border-primary/20 hover:shadow-md"
            >
              <card.icon className="h-7 w-7 text-accent" />
              <h3 className="mt-4 text-lg font-semibold text-primary">{card.title}</h3>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">{card.body}</p>
            </article>
          ))}
        </div>

        {/* Strategy — full-width horizontal band */}
        <div className="mt-10 overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-secondary/50 via-white to-secondary/30">
          <div className="border-b border-border/80 bg-white/80 px-6 py-5 text-center md:px-8 md:text-left">
            <h3 className="text-xl font-semibold text-primary md:text-2xl">
              Strategy: Customers, People, Performance
            </h3>
            <p className="mt-1 text-sm text-muted-foreground">How the group aligns delivery with client and team outcomes.</p>
          </div>
          <div className="grid gap-4 p-5 md:grid-cols-3 md:p-6">
            {strategyPillars.map((pillar, i) => (
              <div
                key={pillar.title}
                className="flex flex-col rounded-xl border border-border/80 bg-white p-5 shadow-sm"
              >
                <span className="text-xs font-bold tabular-nums text-accent/90">0{i + 1}</span>
                <Users className="mt-3 h-5 w-5 text-accent" />
                <h4 className="mt-3 font-semibold text-primary">{pillar.title}</h4>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{pillar.body}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Differentiators + benefits — two columns */}
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-border bg-white p-6 md:p-7">
            <h3 className="text-lg font-semibold text-primary">Differentiators</h3>
            <ul className="mt-5 space-y-3">
              {differentiators.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-6 text-muted-foreground">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-border bg-white p-6 md:p-7">
            <h3 className="text-lg font-semibold text-primary">Management system benefits</h3>
            <ul className="mt-5 space-y-3">
              {managementSystemBenefits.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-6 text-muted-foreground">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
