import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const visuals = [
  {
    title: "Audit readiness command center",
    body: "Live project evidence, process ownership, risk registers, and corrective actions organized before external auditors arrive.",
    image: "/audit-readiness.svg",
    href: "/services/gap-analysis",
  },
  {
    title: "Training that changes daily behavior",
    body: "Workshops for leaders, process owners, internal auditors, supervisors, and shopfloor teams with practical exercises.",
    image: "/training-workshop.svg",
    href: "/training-programs",
  },
  {
    title: "Technical compliance for labs and regulated teams",
    body: "Support for ISO 17025 NABL, validation, verification, laboratory setup, GMP, GLP, GDP, and product compliance.",
    image: "/lab-compliance.svg",
    href: "/certifications-industries",
  },
];

export function VisualProofSection() {
  return (
    <section className="section bg-white">
      <div className="container">
        <div className="grid gap-5 lg:grid-cols-3">
          {visuals.map((visual) => (
            <Link
              key={visual.title}
              href={visual.href}
              className="premium-hover group overflow-hidden rounded-lg border border-border bg-white shadow-sm transition hover:-translate-y-1 hover:border-accent/40 hover:shadow-xl"
            >
              <div className="relative aspect-[4/3] bg-secondary">
                <Image src={visual.image} alt="" fill className="object-cover transition duration-500 group-hover:scale-[1.035]" sizes="(min-width: 1024px) 33vw, 100vw" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-primary">{visual.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">{visual.body}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                  Explore capability <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
