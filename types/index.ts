import type { LucideIcon } from "lucide-react";

export type NavItem = {
  label: string;
  href: string;
  description?: string;
};

export type Service = {
  slug: string;
  title: string;
  shortTitle: string;
  category: string;
  summary: string;
  description: string;
  outcomes: string[];
  industries: string[];
  faqs: FAQ[];
  icon?: LucideIcon;
};

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  category: string;
  tags: string[];
  author: string;
  date: string;
  readingTime: string;
  sections: { id: string; title: string; body: string }[];
};

export type FAQ = {
  question: string;
  answer: string;
};

export type Office = {
  city: string;
  country: string;
  region: string;
  address: string;
  email: string;
  phone: string;
  hours: string;
  x: number;
  y: number;
};

export type SocialUpdate = {
  id: string;
  type: "Announcement" | "Insight" | "Achievement" | "Event";
  title: string;
  body: string;
  date: string;
  tags: string[];
};
