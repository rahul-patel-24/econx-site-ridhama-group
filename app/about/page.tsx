import type { Metadata } from "next";
import { Award, Globe2, Leaf, ShieldCheck } from "lucide-react";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { SectionHeading } from "@/components/shared/section-heading";
import { CompanyProfileSection } from "@/components/sections/company-profile-section";
import { CTASection } from "@/components/sections/cta-section";
import { VisualProofSection } from "@/components/sections/visual-proof-section";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "About ECONXG Innovations",
  description: "Learn about ECONXG Innovations, a RIDHAMA Group ISO certification and business consultancy partner focused on sustainability, excellence, compliance, training, and innovation.",
  path: "/about",
});

const values = [
  { title: "Sustainability", icon: Leaf, body: "Environmental responsibility and ESG maturity embedded into operating systems." },
  { title: "Excellence", icon: Award, body: "Practical quality systems that improve consistency, leadership visibility, and customer trust." },
  { title: "Compliance", icon: ShieldCheck, body: "Evidence-led readiness for certification audits, customer audits, and regulatory reviews." },
  { title: "Global consultancy", icon: Globe2, body: "India execution with global market awareness for exporters and multi-location teams." },
];

export default function AboutPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "About", href: "/about" }]} />
      <section className="section">
        <div className="container grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-accent">RIDHAMA Group</p>
            <h1 className="mt-3 text-4xl font-semibold text-primary md:text-6xl">A consultancy partner for organizations that treat compliance as capability.</h1>
          </div>
          <div className="space-y-5 text-base leading-8 text-muted-foreground">
            <p>ECONXG Innovations supports ISO certification, business consultancy, sustainability programs, risk management, and professional training. We help teams convert standards into process ownership, records, controls, and leadership review rhythms.</p>
            <p>Our delivery style is structured and calm: clarify the scope, assess the current system, build only useful documentation, coach process owners, verify evidence, and prepare teams for confident audits.</p>
          </div>
        </div>
      </section>
      <section className="section bg-white">
        <div className="container">
          <SectionHeading eyebrow="Values" title="What ECONXG stands for" />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <div key={value.title} className="rounded-lg border border-border p-6">
                <value.icon className="h-7 w-7 text-accent" />
                <h2 className="mt-5 text-xl font-semibold text-primary">{value.title}</h2>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">{value.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CompanyProfileSection />
      <VisualProofSection />
      <CTASection />
    </>
  );
}
