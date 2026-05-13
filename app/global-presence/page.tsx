import type { Metadata } from "next";
import { OfficeLocations } from "@/components/sections/office-locations";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { SectionHeading } from "@/components/shared/section-heading";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Global Presence",
  description: "ECONXG supports ISO certification and compliance clients through India, UAE, USA, and UK coordination desks.",
  path: "/global-presence",
});

export default function GlobalPresencePage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Global Presence", href: "/global-presence" }]} />
      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="Global presence" title="Consultancy support across India, UAE, USA, and UK" />
          <div className="mt-10"><OfficeLocations /></div>
        </div>
      </section>
    </>
  );
}
