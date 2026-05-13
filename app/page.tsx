import Link from "next/link";
import { BlogCard } from "@/components/cards/blog-card";
import { ServiceCard } from "@/components/cards/service-card";
import { SocialFeedCard } from "@/components/cards/social-feed-card";
import { CTASection } from "@/components/sections/cta-section";
import { ClientMarquee } from "@/components/sections/client-marquee";
import { CompanyProfileSection } from "@/components/sections/company-profile-section";
import { HeroSection } from "@/components/sections/hero-section";
import { LeadershipSpotlightSection } from "@/components/sections/leadership-spotlight-section";
import { OfficeLocations } from "@/components/sections/office-locations";
import { SectionHeading } from "@/components/shared/section-heading";
import { TestimonialSlider } from "@/components/sections/testimonial-slider";
import { Timeline } from "@/components/sections/timeline";
import { VisualProofSection } from "@/components/sections/visual-proof-section";
import { Button } from "@/components/ui/button";
import { blogPosts } from "@/data/blog";
import { featuredServiceSlugs, services } from "@/data/services";
import { socialUpdates } from "@/data/social";
import { localBusinessSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/json-ld";
import { IndustryGrid } from "@/components/sections/industry-grid";

export default async function HomePage() {
  const featured = services.filter((service) => featuredServiceSlugs.includes(service.slug));

  return (
    <>
      <JsonLd data={localBusinessSchema()} />
      <HeroSection />
      <ClientMarquee />
      <section className="section">
        <div className="container grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-accent">About ECONXG</p>
            <h2 className="mt-3 text-3xl font-semibold text-primary md:text-5xl">Consultancy built for evidence, ownership, and sustainable compliance.</h2>
          </div>
          <div className="space-y-5 text-base leading-8 text-muted-foreground">
            <p>
              ECONXG Innovations, part of RIDHAMA Group, partners with organizations that want certification to improve business discipline rather than create paperwork. Our consultants align clauses, process risks, people capability, and audit evidence into a management system your teams can actually operate.
            </p>
            <p>
              From ISO consultant in Vadodara searches to global supplier compliance programs, our delivery model supports fast-moving SMEs, manufacturing leaders, exporters, laboratories, food businesses, IT companies, and regulated industries.
            </p>
          </div>
        </div>
      </section>
      <CompanyProfileSection />
      <LeadershipSpotlightSection />
      <VisualProofSection />
      <section className="section bg-white">
        <div className="container">
          <SectionHeading eyebrow="Featured certifications" title="High-demand ISO and compliance pathways" description="A scalable service architecture for quality, environment, safety, food, lab, automotive, information security, ESG, and product compliance programs." />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {featured.map((service) => <ServiceCard key={service.slug} service={service} />)}
          </div>
          <div className="mt-10 text-center">
            <Button asChild variant="outline"><Link href="/services">View complete service portfolio</Link></Button>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="Industries" title="Certification support across complex operating environments" />
          <div className="mt-10"><IndustryGrid /></div>
        </div>
      </section>
      <section className="section bg-white">
        <div className="container">
          <SectionHeading eyebrow="Process" title="A calm, visible path from gap analysis to certification audit" />
          <div className="mt-10"><Timeline /></div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="Global presence" title="Local execution with global market awareness" description="ECONXG support desks coordinate ISO, ESG, training, and compliance projects for India, UAE, USA, and UK clients." />
          <div className="mt-10"><OfficeLocations /></div>
        </div>
      </section>
      <section className="section bg-white">
        <div className="container">
          <SectionHeading eyebrow="Client confidence" title="Trusted by teams preparing for serious audits" />
          <div className="mt-10"><TestimonialSlider /></div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="Insights" title="Latest compliance guidance" />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {blogPosts.slice(0, 3).map((post) => <BlogCard key={post.slug} post={post} />)}
          </div>
        </div>
      </section>
      <section className="section bg-white">
        <div className="container">
          <SectionHeading eyebrow="Social updates" title="Company announcements and industry signals" />
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {socialUpdates.slice(0, 2).map((update) => <SocialFeedCard key={update.id} update={update} />)}
          </div>
        </div>
      </section>
      <CTASection />
    </>
  );
}
