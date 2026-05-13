export function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      {eyebrow ? <p className="text-sm font-semibold uppercase tracking-[0.22em] text-accent">{eyebrow}</p> : null}
      <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-primary md:text-5xl">{title}</h2>
      {description ? <p className="mt-5 text-base leading-7 text-muted-foreground md:text-lg">{description}</p> : null}
    </div>
  );
}
