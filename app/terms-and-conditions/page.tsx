import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Terms & Conditions",
  description: "Terms and conditions for using the ECONXG Innovations corporate website and consultancy inquiry resources.",
  path: "/terms-and-conditions",
});

export default function TermsPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Terms & Conditions", href: "/terms-and-conditions" }]} />
      <section className="section">
        <div className="container max-w-4xl rounded-lg border border-border bg-white p-8">
          <h1 className="text-4xl font-semibold text-primary">Terms & Conditions</h1>
          {[
            ["Website use", "Website information is provided for general business guidance and does not replace formal certification body decisions, regulatory advice, or legal advice."],
            ["Consultancy scope", "Project scope, deliverables, timelines, fees, and responsibilities are confirmed through written proposals or service agreements."],
            ["Intellectual property", "Website content, templates, brand assets, and consultancy materials remain the property of ECONXG or their respective owners unless agreed otherwise."],
            ["Limitation", "ECONXG supports readiness and implementation; certification outcomes depend on organizational implementation, audit evidence, and certification body assessment."],
          ].map(([title, body]) => (
            <section key={title} className="mt-8">
              <h2 className="text-xl font-semibold text-primary">{title}</h2>
              <p className="mt-3 leading-8 text-muted-foreground">{body}</p>
            </section>
          ))}
        </div>
      </section>
    </>
  );
}
