import { clientLogos } from "@/data/site";

function splitIntoRows<T>(items: T[], rowCount: number): T[][] {
  const n = items.length;
  if (n === 0) return Array.from({ length: rowCount }, () => []);
  const base = Math.floor(n / rowCount);
  const extra = n % rowCount;
  const rows: T[][] = [];
  let idx = 0;
  for (let r = 0; r < rowCount; r++) {
    const size = base + (r < extra ? 1 : 0);
    rows.push(items.slice(idx, idx + size));
    idx += size;
  }
  return rows;
}

const logoTileClass =
  "flex h-20 min-w-48 shrink-0 items-center justify-center rounded-lg border border-border bg-secondary/60 px-5 text-center text-sm font-bold uppercase tracking-wide text-primary shadow-sm";

function LogoMarqueeRow({
  logos,
  durationSec,
}: {
  logos: string[];
  durationSec: number;
}) {
  const loop = [...logos, ...logos];

  return (
    <div className="relative overflow-hidden py-0.5">
      <div
        className="marquee-track flex gap-4"
        style={{ animationDuration: `${durationSec}s` }}
      >
        {loop.map((logo, index) => (
          <div key={`${logo}-${index}`} className={logoTileClass}>
            {logo}
          </div>
        ))}
      </div>
    </div>
  );
}

export function ClientMarquee() {
  const rows = splitIntoRows(clientLogos, 2);

  return (
    <section className="overflow-x-hidden border-y border-border bg-white py-8">
      <div className="container text-center">
        <div className="mx-auto max-w-4xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">We work with</p>
          <h2 className="mt-3 text-2xl font-semibold leading-snug text-primary md:text-3xl">
            <span className="block">Trusted by manufacturers, exporters, universities,</span>
            <span className="block">logistics, engineering, and</span>
            <span className="block">global service teams.</span>
          </h2>
        </div>

        <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-muted-foreground md:text-base md:leading-8">
          Representative client names inspired by RIDHAMA Group’s consultancy profile and delivery history.
        </p>
      </div>

      <div className="relative mt-10 flex w-full flex-col gap-4">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-white to-transparent sm:w-16"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-white to-transparent sm:w-16"
        />

        <LogoMarqueeRow logos={rows[0] ?? []} durationSec={32} />
        <LogoMarqueeRow logos={rows[1] ?? []} durationSec={38} />
      </div>
    </section>
  );
}
