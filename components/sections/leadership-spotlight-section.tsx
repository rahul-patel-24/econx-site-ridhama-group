import { Heart, Sparkles } from "lucide-react";
import { leadershipSpotlight } from "@/data/site";

export function LeadershipSpotlightSection() {
  const s = leadershipSpotlight;

  return (
    <section className="section relative overflow-hidden bg-gradient-to-br from-secondary/70 via-white to-[#f0faf6]/80">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-accent/10 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-primary/10 blur-3xl"
      />

      <div className="container relative">
        <div className="grid items-center gap-10 pb-6 lg:grid-cols-2 lg:gap-14 lg:pb-0">
          <div className="relative mx-auto w-full max-w-md lg:mx-0 lg:max-w-none">
            <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-primary/15 via-transparent to-accent/20 opacity-80 blur-sm" />
            <div className="relative overflow-hidden rounded-[1.75rem] border border-white/80 bg-white shadow-[0_28px_80px_-32px_rgba(7,85,184,0.35)] ring-1 ring-primary/10">
              <div className="relative aspect-[4/5] w-full">
                <img
                  src={s.imageSrc}
                  alt={s.imageAlt}
                  className="h-full w-full object-cover object-top"
                  width={560}
                  height={700}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
            <div className="relative z-[1] -mt-5 mx-auto flex max-w-[calc(100%-2rem)] items-center justify-center gap-2 rounded-xl border border-border bg-white/95 px-4 py-3 text-center text-[0.65rem] font-semibold uppercase leading-snug tracking-[0.14em] text-primary shadow-lg backdrop-blur-sm sm:text-xs sm:tracking-[0.18em] lg:mx-8">
              <Heart className="h-4 w-4 shrink-0 text-accent" aria-hidden />
              <span>Motivated by people, grounded in standards</span>
            </div>
          </div>

          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 rounded-full border border-accent/25 bg-white/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-accent shadow-sm">
              <Sparkles className="h-3.5 w-3.5" aria-hidden />
              {s.eyebrow}
            </div>
            <h2 className="mt-5 text-balance text-3xl font-semibold leading-tight tracking-tight text-primary md:text-4xl lg:text-[2.35rem] lg:leading-[1.12]">
              {s.headline}
            </h2>
            <p className="mt-3 text-lg font-semibold text-foreground md:text-xl">
              {s.name}
              <span className="mt-1 block text-sm font-medium normal-case tracking-normal text-muted-foreground md:text-base">
                {s.role}
              </span>
            </p>
            <blockquote className="mt-8 border-l-4 border-accent pl-6 text-left">
              <p className="text-lg italic leading-relaxed text-primary/90 md:text-xl lg:leading-relaxed">
                “{s.quote}”
              </p>
            </blockquote>
            <p className="mt-8 max-w-xl text-base leading-relaxed text-muted-foreground md:mx-auto md:text-lg lg:mx-0">
              {s.body}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
