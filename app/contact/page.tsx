import type { Metadata } from "next";
import { Clock, Mail, Phone } from "lucide-react";
import { ContactForm } from "@/components/forms/contact-form";
import { OfficeLocations } from "@/components/sections/office-locations";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { siteConfig } from "@/data/site";
import { createMetadata } from "@/lib/seo";
import { localBusinessSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/json-ld";

export const metadata: Metadata = createMetadata({
  title: "Contact ECONXG ISO Consultants",
  description: "Contact ECONXG Innovations for ISO certification consultancy in Vadodara, Gujarat, India, UAE, USA, and UK. Request a professional consultation.",
  path: "/contact",
  keywords: ["ISO consultant in Vadodara", "ISO certification consultant Gujarat", "ISO consultant India contact"],
});

export default function ContactPage() {
  return (
    <>
      <JsonLd data={localBusinessSchema()} />
      <Breadcrumbs items={[{ label: "Contact", href: "/contact" }]} />
      <section className="section">
        <div className="container grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-accent">Contact</p>
            <h1 className="mt-3 text-4xl font-semibold text-primary md:text-6xl">Book an ISO and compliance consultation.</h1>
            <p className="mt-6 text-lg leading-8 text-muted-foreground">Tell us your certification target, current status, sites, and timeline. ECONXG will respond with the most practical next step.</p>
            <div className="mt-8 grid gap-4 text-sm">
              <p className="flex items-center gap-3"><Phone className="h-5 w-5 text-accent" /> {siteConfig.phone}</p>
              <p className="flex items-center gap-3"><Mail className="h-5 w-5 text-accent" /> {siteConfig.email}</p>
              <p className="flex items-center gap-3"><Clock className="h-5 w-5 text-accent" /> Mon-Sat, 9:30 AM-6:30 PM IST</p>
            </div>
          </div>
          <ContactForm />
        </div>
      </section>
      <section className="section bg-white">
        <div className="container">
          <h2 className="text-3xl font-semibold text-primary">Office locations</h2>
          <div className="mt-8"><OfficeLocations /></div>
        </div>
      </section>
    </>
  );
}
