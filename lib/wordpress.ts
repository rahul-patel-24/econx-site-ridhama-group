import type { BlogPost, Service } from "@/types";
import { blogPosts } from "@/data/blog";
import { services } from "@/data/services";

export interface CmsProvider {
  getServices(): Promise<Service[]>;
  getService(slug: string): Promise<Service | undefined>;
  getBlogPosts(): Promise<BlogPost[]>;
  getBlogPost(slug: string): Promise<BlogPost | undefined>;
}

export class StaticCmsProvider implements CmsProvider {
  async getServices() {
    return services;
  }

  async getService(slug: string) {
    return services.find((service) => service.slug === slug);
  }

  async getBlogPosts() {
    return blogPosts;
  }

  async getBlogPost(slug: string) {
    return blogPosts.find((post) => post.slug === slug);
  }
}

export class WordPressRestProvider implements CmsProvider {
  constructor(private readonly baseUrl: string) {}

  async getServices(): Promise<Service[]> {
    const response = await fetch(`${this.baseUrl}/wp-json/econxg/v1/services`, {
      next: { revalidate: 3600 },
    });
    return response.json();
  }

  async getService(slug: string): Promise<Service | undefined> {
    const response = await fetch(`${this.baseUrl}/wp-json/econxg/v1/services/${slug}`, {
      next: { revalidate: 3600 },
    });
    if (!response.ok) return undefined;
    return response.json();
  }

  async getBlogPosts(): Promise<BlogPost[]> {
    const response = await fetch(`${this.baseUrl}/wp-json/econxg/v1/posts`, {
      next: { revalidate: 900 },
    });
    return response.json();
  }

  async getBlogPost(slug: string): Promise<BlogPost | undefined> {
    const response = await fetch(`${this.baseUrl}/wp-json/econxg/v1/posts/${slug}`, {
      next: { revalidate: 900 },
    });
    if (!response.ok) return undefined;
    return response.json();
  }
}

export async function wpGraphQL<T>(query: string, variables?: Record<string, unknown>): Promise<T> {
  const endpoint = process.env.WORDPRESS_GRAPHQL_ENDPOINT;
  if (!endpoint) {
    throw new Error("WORDPRESS_GRAPHQL_ENDPOINT is not configured.");
  }

  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query, variables }),
    next: { revalidate: 900 },
  });

  if (!response.ok) {
    throw new Error("WordPress GraphQL request failed.");
  }

  const payload = await response.json();
  return payload.data;
}
