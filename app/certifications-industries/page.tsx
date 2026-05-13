import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { IndustryGrid } from "@/components/sections/industry-grid";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { SectionHeading } from "@/components/shared/section-heading";
import { services } from "@/data/services";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Certifications by Industry",
  description: "Explore ISO and compliance certification pathways for manufacturing, food, automotive, pharmaceuticals, medical devices, IT, laboratories, textiles, logistics, and more.",
  path: "/certifications-industries",
});

export default function CertificationsIndustriesPage() {
  const grouped = services.slice(0, 24);

  return (
    <>
      <Breadcrumbs items={[{ label: "Certifications Industries", href: "/certifications-industries" }]} />
      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="Industries" title="Certification pathways mapped to real industry needs" />
          <div className="mt-10"><IndustryGrid /></div>
          <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {grouped.map((service) => (
              <Link key={service.slug} href={`/services/${service.slug}`} className="group rounded-lg border border-border bg-white p-6 transition hover:-translate-y-1 hover:shadow-md">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">{service.category}</p>
                <h2 className="mt-3 text-xl font-semibold text-primary">{service.shortTitle}</h2>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">{service.industries.join(", ")}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary">View pathway <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
