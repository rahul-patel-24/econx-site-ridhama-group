import type { Metadata } from "next";
import { SocialFeedCard } from "@/components/cards/social-feed-card";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { SectionHeading } from "@/components/shared/section-heading";
import { socialUpdates } from "@/data/social";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Social Media Updates",
  description: "LinkedIn-style ECONXG company announcements, certification news, industry insights, event participation, and achievement posts.",
  path: "/social-media",
});

export default function SocialMediaPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Social Media Updates", href: "/social-media" }]} />
      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="Social feed" title="Company updates and industry signals" />
          <div className="mx-auto mt-10 grid max-w-4xl gap-5">
            {socialUpdates.map((update) => <SocialFeedCard key={update.id} update={update} />)}
          </div>
        </div>
      </section>
    </>
  );
}
