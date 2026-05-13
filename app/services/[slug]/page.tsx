import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { FAQAccordion } from "@/components/sections/faq-accordion";
import { CTASection } from "@/components/sections/cta-section";
import { Button } from "@/components/ui/button";
import { services } from "@/data/services";
import { createMetadata } from "@/lib/seo";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/json-ld";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) return {};
  return createMetadata({
    title: `${service.title} in Vadodara, Gujarat & India`,
    description: service.summary,
    path: `/services/${service.slug}`,
    keywords: [service.shortTitle, "ISO consultant in Vadodara", "ISO certification consultant Gujarat", "ISO consultant India"],
  });
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) notFound();

  return (
    <>
      <JsonLd data={[breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Services", path: "/services" }, { name: service.title, path: `/services/${service.slug}` }]), faqSchema(service.faqs)]} />
      <Breadcrumbs items={[{ label: "Services", href: "/services" }, { label: service.shortTitle, href: `/services/${service.slug}` }]} />
      <section className="section">
        <div className="container grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-accent">{service.category}</p>
            <h1 className="mt-3 text-balance text-4xl font-semibold text-primary md:text-6xl">{service.title}</h1>
            <p className="mt-6 text-lg leading-8 text-muted-foreground">{service.description}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild><Link href="/contact">Request roadmap</Link></Button>
              <Button asChild variant="outline"><Link href="/services">All services</Link></Button>
            </div>
          </div>
          <div className="rounded-lg border border-border bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-primary">Implementation outcomes</h2>
            <div className="mt-5 grid gap-4">
              {service.outcomes.map((outcome) => (
                <p key={outcome} className="flex gap-3 text-sm leading-7 text-muted-foreground">
                  <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-accent" /> {outcome}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="section bg-white">
        <div className="container grid gap-10 lg:grid-cols-[0.7fr_1fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-accent">FAQ</p>
            <h2 className="mt-3 text-3xl font-semibold text-primary">Common questions about {service.shortTitle}</h2>
          </div>
          <FAQAccordion faqs={service.faqs} />
        </div>
      </section>
      <CTASection />
    </>
  );
}
