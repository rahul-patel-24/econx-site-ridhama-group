import type { Metadata } from "next";
import { BlogCard } from "@/components/cards/blog-card";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { SectionHeading } from "@/components/shared/section-heading";
import { blogPosts } from "@/data/blog";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "ISO Certification, ESG & Compliance Blog",
  description: "Read ECONXG articles on ISO certification, audits, ESG, quality systems, food safety, healthcare, automotive, and cybersecurity compliance.",
  path: "/blog",
});

export default function BlogPage() {
  const categories = Array.from(new Set(blogPosts.map((post) => post.category)));

  return (
    <>
      <Breadcrumbs items={[{ label: "Blog", href: "/blog" }]} />
      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="Knowledge center" title="Guidance for certification-ready organizations" description="SEO-ready blog architecture with categories, tags, related posts, table of contents, share actions, and future MDX or WordPress sync." />
          <div className="mt-10 flex flex-wrap justify-center gap-2">
            {categories.map((category) => <span key={category} className="rounded-md bg-secondary px-3 py-2 text-sm font-semibold text-primary">{category}</span>)}
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {blogPosts.map((post) => <BlogCard key={post.slug} post={post} />)}
          </div>
        </div>
      </section>
    </>
  );
}
