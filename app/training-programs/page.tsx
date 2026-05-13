import type { Metadata } from "next";
import { GraduationCap } from "lucide-react";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { CTASection } from "@/components/sections/cta-section";
import { SectionHeading } from "@/components/shared/section-heading";
import { trainingPrograms } from "@/data/site";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Corporate Training Programs",
  description: "ECONXG corporate training programs for internal auditors, ISO awareness, ESG, risk, food safety, Lean, Kaizen, Six Sigma, 5S, and compliance readiness.",
  path: "/training-programs",
});

export default function TrainingProgramsPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Training Programs", href: "/training-programs" }]} />
      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="Training" title="Build internal capability before the audit arrives" description="Practical workshops for leadership teams, process owners, internal auditors, supervisors, shopfloor teams, and supplier compliance owners." />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {trainingPrograms.map((program) => (
              <div key={program} className="rounded-lg border border-border bg-white p-6">
                <GraduationCap className="h-6 w-6 text-accent" />
                <h2 className="mt-5 text-lg font-semibold text-primary">{program}</h2>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">Customizable modules with assessments, templates, role clarity, and implementation exercises.</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CTASection />
    </>
  );
}
