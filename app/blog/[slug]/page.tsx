import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Share2 } from "lucide-react";
import { BlogCard } from "@/components/cards/blog-card";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { Button } from "@/components/ui/button";
import { blogPosts } from "@/data/blog";
import { articleSchema, breadcrumbSchema } from "@/lib/schema";
import { createMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { formatDate } from "@/utils/format";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);
  if (!post) return {};
  return createMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
    type: "article",
    keywords: post.tags,
  });
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);
  if (!post) notFound();
  const related = blogPosts.filter((item) => item.slug !== post.slug).slice(0, 3);

  return (
    <>
      <JsonLd data={[articleSchema(post), breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Blog", path: "/blog" }, { name: post.title, path: `/blog/${post.slug}` }])]} />
      <div className="fixed left-0 top-0 z-[61] h-1 w-full bg-accent/20" />
      <Breadcrumbs items={[{ label: "Blog", href: "/blog" }, { label: post.title, href: `/blog/${post.slug}` }]} />
      <article className="section">
        <div className="container grid gap-10 lg:grid-cols-[0.72fr_1.28fr]">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-accent">{post.category}</p>
            <h1 className="mt-3 text-4xl font-semibold text-primary md:text-5xl">{post.title}</h1>
            <p className="mt-5 leading-7 text-muted-foreground">{post.description}</p>
            <p className="mt-5 text-sm text-muted-foreground">{formatDate(post.date)} · {post.readingTime} · {post.author}</p>
            <div className="mt-6 rounded-lg border border-border bg-white p-5">
              <h2 className="font-semibold text-primary">Table of contents</h2>
              <div className="mt-4 grid gap-2 text-sm">
                {post.sections.map((section) => <a key={section.id} href={`#${section.id}`} className="text-muted-foreground hover:text-primary">{section.title}</a>)}
              </div>
            </div>
            <Button variant="outline" className="mt-5"><Share2 className="h-4 w-4" /> Share article</Button>
          </aside>
          <div className="rounded-lg border border-border bg-white p-6 md:p-10">
            {post.sections.map((section) => (
              <section key={section.id} id={section.id} className="scroll-mt-28 border-b border-border py-8 first:pt-0 last:border-0">
                <h2 className="text-2xl font-semibold text-primary">{section.title}</h2>
                <p className="mt-4 text-base leading-8 text-muted-foreground">{section.body}</p>
              </section>
            ))}
          </div>
        </div>
      </article>
      <section className="section bg-white">
        <div className="container">
          <h2 className="text-3xl font-semibold text-primary">Related articles</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {related.map((item) => <BlogCard key={item.slug} post={item} />)}
          </div>
        </div>
      </section>
    </>
  );
}
