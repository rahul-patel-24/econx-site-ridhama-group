import type { Service } from "@/types";
import { slugify } from "@/lib/utils";

const serviceNames = [
  "ISO 9001",
  "ISO 14001",
  "ISO 45001",
  "ISO 22000",
  "FSSC 22000",
  "BRC",
  "ISO 17025 NABL",
  "ISO 13485",
  "IATF 16949",
  "ISO 3834",
  "ISO 22163",
  "EN 15085-2",
  "ISO 20000",
  "ISO 27001",
  "ISO 10015",
  "ECOVADIS",
  "SEDEX / SMETA",
  "BSCI",
  "SA 8000",
  "ISO 22301",
  "ISO 22716",
  "ISCC",
  "FAMI-QS",
  "HIGG FEM",
  "Carbon Neutrality",
  "FSC",
  "ESR",
  "ISO 18788",
  "ISO 22341",
  "ISO 28001",
  "ISO 31000",
  "ISO 31010",
  "USFDA",
  "HALAL",
  "KOSHER",
  "HACCP",
  "CE",
  "RoHS",
  "GMP",
  "GDP",
  "GSP",
  "GLP",
  "BIS",
  "DSIR",
  "Kaizen",
  "Lean",
  "Six Sigma",
  "5S",
  "Quality Assurance",
  "Great Place to Work",
  "Gap Analysis",
  "Laboratory Setup",
  "Validation & Verification",
  "Corporate Trainings",
];

const categories: Record<string, string> = {
  "ISO 9001": "Quality Management",
  "ISO 14001": "Sustainability",
  "ISO 45001": "Health & Safety",
  "ISO 22000": "Food Safety",
  "FSSC 22000": "Food Safety",
  BRC: "Food Safety",
  "ISO 17025 NABL": "Laboratory",
  "ISO 13485": "Healthcare",
  "IATF 16949": "Automotive",
  "ISO 27001": "Information Security",
  ECOVADIS: "ESG",
  "SEDEX / SMETA": "Social Compliance",
  BSCI: "Social Compliance",
  "SA 8000": "Social Compliance",
  HACCP: "Food Safety",
  GMP: "Life Sciences",
  GDP: "Life Sciences",
  GLP: "Life Sciences",
  Lean: "Operational Excellence",
  Kaizen: "Operational Excellence",
  "Six Sigma": "Operational Excellence",
  "5S": "Operational Excellence",
  "Corporate Trainings": "Training",
};

function categoryFor(name: string) {
  return categories[name] || (name.startsWith("ISO") ? "ISO Certification" : "Business Compliance");
}

function describe(name: string) {
  const category = categoryFor(name);
  return `End-to-end ${name} consulting for organizations that need a practical, audit-ready ${category.toLowerCase()} system. ECONXG supports gap assessment, documentation, implementation coaching, internal audit, management review, corrective action closure, and certification body coordination.`;
}

export const services: Service[] = serviceNames.map((name) => ({
  slug: slugify(name),
  title: `${name} Consultancy`,
  shortTitle: name,
  category: categoryFor(name),
  summary: `Build an audit-ready ${name} program with expert guidance from Vadodara-based consultants serving Gujarat, India, and global clients.`,
  description: describe(name),
  outcomes: [
    "Current-state gap analysis with prioritized implementation roadmap",
    "Policy, procedure, risk register, and evidence framework aligned to the standard",
    "Employee awareness, internal auditor training, and process owner coaching",
    "Mock audit, corrective action support, and certification readiness review",
  ],
  industries: ["Manufacturing", "Exporters", "SMEs", "Enterprise Operations"],
  faqs: [
    {
      question: `How long does ${name} implementation take?`,
      answer:
        "Most focused implementations take 6 to 14 weeks depending on scope, sites, documentation maturity, and process complexity.",
    },
    {
      question: "Can ECONXG support certification body coordination?",
      answer:
        "Yes. We help prepare the audit plan, evidence pack, response strategy, and corrective action closure while preserving impartiality.",
    },
    {
      question: "Do you provide support in Vadodara and across Gujarat?",
      answer:
        "Yes. ECONXG supports on-site and hybrid implementation for Vadodara, Gujarat, India-wide, and international organizations.",
    },
  ],
}));

export const featuredServiceSlugs = [
  "iso-9001",
  "iso-14001",
  "iso-45001",
  "iso-22000",
  "iso-27001",
  "iatf-16949",
  "iso-17025-nabl",
  "ecovadis",
];
