import type { NavItem, Office } from "@/types";

export const siteConfig = {
  name: "ECONXG Innovations (RIDHAMA Group)",
  shortName: "ECONXG Innovations",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.econxg.com",
  description:
    "ECONXG Innovations is a Vadodara-based ISO certification and business consultancy partner helping organizations in Gujarat, India, and global markets build audit-ready management systems.",
  email: "consult@econxg.com",
  phone: "+91 98765 43210",
  whatsapp: "919876543210",
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/company/econxg-innovations" },
    { label: "X", href: "https://x.com/econxg" },
    { label: "YouTube", href: "https://www.youtube.com/@econxg" },
  ],
};

export const companyProfile = {
  group: "RIDHAMA Group",
  legacyName: "RIDHAMA Environment & Quality Consultants",
  brand: "ECONXG Innovations",
  tagline: "Aiming for Excellence",
  purpose:
    "To create a better life and solve complex business, quality, safety, environmental, and sustainability challenges by inspiring powerful minds to create bold sustainable solutions.",
  vision: [
    "Be a recognized global consultancy that adds tangible value for all stakeholders.",
    "Be a long-term valued partner to clients and an asset to communities.",
    "Deliver projects of every size with value-for-value returns and lasting business impact.",
    "Build the financial and operational strength required to support client ambitions.",
  ],
  values: [
    "Honesty, integrity, loyalty, fairness, gender equality, inclusive business, respect for all stakeholders, and lawful conduct.",
    "Reducing environmental impact through lower greenhouse gases, wastewater, solid waste, and sustainable sourcing.",
    "Growing people through constant learning, development, and opportunity creation.",
  ],
};

/** Home “women behind this” spotlight — replace image with `/public/images/…` photo if you prefer. */
export const leadershipSpotlight = {
  imageSrc: "/images/leadership-spotlight.svg",
  imageAlt: "Lead consultant portrait",
  eyebrow: "Women behind ECONXG",
  headline: "Quiet strength. Bold standards.",
  name: "Lead consultant",
  role: "Principal advisor · RIDHAMA Group",
  quote:
    "When teams see a woman lead with clarity and calm, they trust the process—and the audit room stops feeling like a courtroom.",
  body:
    "She built her practice on patient listening, disciplined evidence, and the belief that compliance should lift people, not weigh them down. Her work reminds every client that excellence is a habit you repeat—not a trophy you chase.",
};

export const navItems: NavItem[] = [
  { label: "About", href: "/about", description: "RIDHAMA Group values, governance, and delivery model" },
  { label: "Services", href: "/services", description: "ISO, ESG, product compliance, and operational excellence" },
  { label: "Industries", href: "/certifications-industries", description: "Certification pathways by industry" },
  { label: "Training", href: "/training-programs", description: "Corporate programs and auditor readiness" },
  { label: "Global", href: "/global-presence", description: "India, UAE, USA, and UK consultancy network" },
  { label: "Blog", href: "/blog", description: "Guidance on audits, standards, ESG, and compliance" },
  { label: "Contact", href: "/contact", description: "Book an expert consultation" },
];

export const offices: Office[] = [
  {
    city: "Vadodara",
    country: "India",
    region: "Gujarat HQ",
    address: "Akota, Vadodara, Gujarat 390020",
    email: "vadodara@econxg.com",
    phone: "+91 98765 43210",
    hours: "Mon-Sat, 9:30 AM-6:30 PM IST",
    x: 69,
    y: 41,
  },
  {
    city: "Dubai",
    country: "UAE",
    region: "Middle East Desk",
    address: "Business Bay, Dubai, United Arab Emirates",
    email: "uae@econxg.com",
    phone: "+971 50 000 0000",
    hours: "Sun-Thu, 9:00 AM-6:00 PM GST",
    x: 60,
    y: 38,
  },
  {
    city: "New Jersey",
    country: "USA",
    region: "North America Desk",
    address: "Edison, New Jersey, United States",
    email: "usa@econxg.com",
    phone: "+1 732 000 0000",
    hours: "Mon-Fri, 9:00 AM-5:00 PM ET",
    x: 24,
    y: 32,
  },
  {
    city: "London",
    country: "UK",
    region: "Europe Desk",
    address: "Canary Wharf, London, United Kingdom",
    email: "uk@econxg.com",
    phone: "+44 20 0000 0000",
    hours: "Mon-Fri, 9:00 AM-5:30 PM GMT",
    x: 47,
    y: 28,
  },
];

export const stats = [
  { value: "450+", label: "certification projects delivered" },
  { value: "28+", label: "standards and compliance domains" },
  { value: "14", label: "industry verticals supported" },
  { value: "4", label: "global market desks" },
];

export const industries = [
  "Manufacturing",
  "Food & Beverage",
  "Automotive",
  "Pharmaceuticals",
  "Medical Devices",
  "Information Technology",
  "Laboratories",
  "Textiles & Apparel",
  "Chemicals",
  "Logistics",
  "Engineering",
  "Cosmetics",
];

export const testimonials = [
  {
    quote:
      "ECONXG converted our quality system from a document exercise into a practical operating rhythm. The stage-one audit had no surprises.",
    name: "Operations Director",
    company: "Precision Components Manufacturer, Gujarat",
  },
  {
    quote:
      "Their consultants understood both ISO 22000 and our export customer requirements. The implementation was disciplined, calm, and commercially aware.",
    name: "Managing Partner",
    company: "Food Processing Group, Vadodara",
  },
  {
    quote:
      "The ISO 27001 risk workshops were excellent. Our leadership team finally had a clear language for cybersecurity governance.",
    name: "Chief Technology Officer",
    company: "SaaS Services Company, India",
  },
];

export const trainingPrograms = [
  "Internal Auditor Training",
  "Lead Auditor Readiness",
  "ISO Awareness for Leadership",
  "Risk-Based Thinking Workshops",
  "ESG and Supplier Compliance Training",
  "Lean, Kaizen, Six Sigma, and 5S Programs",
  "Food Safety and HACCP Practitioner Training",
  "Information Security and Privacy Controls",
];

export const strategyPillars = [
  {
    title: "People & Culture",
    body:
      "We put people first, invest in learning, and build future-ready teams that live values without compromise while delivering sustainability ambitions.",
  },
  {
    title: "Innovation & Growth",
    body:
      "We advise and deliver integrated sustainable solutions for clients solving complex certification, compliance, and operational challenges.",
  },
  {
    title: "Focus & Performance",
    body:
      "We focus resources where we can lead, make a measurable difference, and deliver project excellence through dedicated, consistent execution.",
  },
];

export const differentiators = [
  "Excellent service with round-the-clock support",
  "Value for money with true cost-benefit delivery",
  "Proven track record across India, UAE, USA, and UK clients",
  "Wide spectrum of ISO, ESG, product compliance, and training services",
  "Flexible business models and dedicated expert teams",
  "Continual technology adaptation and innovation",
];

export const managementSystemBenefits = [
  "Competitive advantage and stronger customer confidence",
  "Formalized processes with accountability at all levels",
  "Better employee engagement through training and communication",
  "Improved supplier governance and outsourced process control",
  "Reduced duplicate effort and faster organizational change",
  "Ongoing audit discipline that identifies weaknesses early",
];

export const clientLogos = [
  "Toyota Tsusho Bharat",
  "Tata Projects",
  "GSFC University",
  "Elecon",
  "Akshar Precision",
  "Narmada Bio-chem",
  "Don Bosco University",
  "Time Global Shipping",
  "Jazeera Emirates Power",
  "International Rubber Co.",
  "Pravas Engineering",
  "Space Edge",
  "Unitech Filtration",
  "Bio-Tech Group",
  "Modern Technology Industries",
  "Royal Palace Cleaning",
];
