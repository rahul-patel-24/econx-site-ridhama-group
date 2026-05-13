const steps = [
  "Discovery and scope confirmation",
  "Gap analysis and roadmap",
  "System documentation and controls",
  "Training and implementation support",
  "Internal audit and management review",
  "Certification audit readiness",
];

export function Timeline() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {steps.map((step, index) => (
        <div key={step} className="premium-hover group rounded-lg border border-border bg-white p-6 transition hover:-translate-y-1 hover:border-accent/40 hover:shadow-lg">
          <span className="flex h-10 w-10 items-center justify-center rounded-md bg-secondary font-bold text-primary transition group-hover:bg-accent">{index + 1}</span>
          <h3 className="mt-5 text-lg font-semibold text-primary">{step}</h3>
          <p className="mt-3 text-sm leading-7 text-muted-foreground">
            ECONXG defines owners, evidence, risks, and review checkpoints so certification progress is visible to leadership.
          </p>
        </div>
      ))}
    </div>
  );
}
