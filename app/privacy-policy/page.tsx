import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Privacy Policy",
  description: "Privacy policy for ECONXG Innovations inquiry, consultation, website analytics, and future CRM or WordPress integration data handling.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Privacy Policy", href: "/privacy-policy" }]} />
      <section className="section">
        <div className="container max-w-4xl rounded-lg border border-border bg-white p-8">
          <h1 className="text-4xl font-semibold text-primary">Privacy Policy</h1>
          {[
            ["Information we collect", "We may collect name, company, email, phone, service interest, website usage data, and documents voluntarily shared for consultation."],
            ["How we use information", "Information is used to respond to inquiries, prepare consultancy proposals, coordinate training, improve website performance, and maintain compliance records."],
            ["Future integrations", "The architecture is prepared for WordPress, CRM, email, analytics, and contact form integrations with appropriate access controls and retention policies."],
            ["Your choices", "You may request correction, deletion, or limitation of personal information where applicable by contacting ECONXG."],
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
