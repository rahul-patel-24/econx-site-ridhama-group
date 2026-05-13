import type { Metadata } from "next";
import { ServiceCard } from "@/components/cards/service-card";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { SectionHeading } from "@/components/shared/section-heading";
import { VisualProofSection } from "@/components/sections/visual-proof-section";
import { services } from "@/data/services";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "ISO Certification & Business Consultancy Services",
  description: "Explore ECONXG ISO certification, ESG, product compliance, operational excellence, and training services in Vadodara, Gujarat, India, UAE, USA, and UK.",
  path: "/services",
  keywords: ["ISO consultant in Vadodara", "ISO certification consultant Gujarat", "ISO consultant India"],
});

export default function ServicesPage() {
  const categories = Array.from(new Set(services.map((service) => service.category)));

  return (
    <>
      <Breadcrumbs items={[{ label: "Services", href: "/services" }]} />
      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="Services" title="Complete ISO, ESG, compliance, and training portfolio" description="Filter by business need, certification standard, customer requirement, or operational maturity goal." />
          <div className="mt-10 flex flex-wrap justify-center gap-2">
            {categories.map((category) => <span key={category} className="rounded-md border border-border bg-white px-3 py-2 text-sm font-semibold text-primary">{category}</span>)}
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => <ServiceCard key={service.slug} service={service} />)}
          </div>
        </div>
      </section>
      <VisualProofSection />
    </>
  );
}
