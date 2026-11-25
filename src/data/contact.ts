export const CONTACT_RECIPIENT = "bryson@brysonmabilo.site" as const;

export type ContactCategoryGroup = "developer" | "creative" | "general";

export type ContactCategoryId =
  | "software-development"
  | "cohryn-ecommerce"
  | "estavo-saas"
  | "cloud-architecture"
  | "dj-booking"
  | "modelling-shoot"
  | "photography-production"
  | "graphic-poster"
  | "web-design"
  | "general";

export interface ContactCategory {
  id: ContactCategoryId;
  label: string;
  group: ContactCategoryGroup;
  description: string;
  contextLabel: string;
  contextPlaceholder: string;
  messagePlaceholder: string;
}

export const CONTACT_CATEGORIES: ContactCategory[] = [
  {
    id: "software-development",
    label: "Software Development",
    group: "developer",
    description:
      "Full-stack web and mobile application builds, APIs, or technical collaborations.",
    contextLabel: "Company or Project (optional)",
    contextPlaceholder: "e.g. Acme Co / Product build",
    messagePlaceholder:
      "Share what you are building, timeline, and what kind of engineering support you need.",
  },
  {
    id: "cohryn-ecommerce",
    label: "Cohryn / E-Commerce",
    group: "developer",
    description:
      "Bespoke Next.js storefronts, Yoco checkout, and merchant onboarding on Cohryn.",
    contextLabel: "Store or Brand Name (optional)",
    contextPlaceholder: "e.g. Your online store or brand",
    messagePlaceholder:
      "Tell me about your products, storefront goals, and when you want to launch.",
  },
  {
    id: "estavo-saas",
    label: "Estavo / Estate SaaS",
    group: "developer",
    description:
      "Estate onboarding, demos, or operations enquiries for residential estates.",
    contextLabel: "Estate or Management Company (optional)",
    contextPlaceholder: "e.g. Estate name & number of units",
    messagePlaceholder:
      "Let me know your estate size, current access/levy setup, and what you would like to see in a demo.",
  },
  {
    id: "cloud-architecture",
    label: "Cloud & Architecture",
    group: "developer",
    description:
      "PostgreSQL/Supabase modelling, Cloudflare/AWS deployments, and system design.",
    contextLabel: "Organization or Stack (optional)",
    contextPlaceholder: "e.g. Next.js + Supabase / AWS",
    messagePlaceholder:
      "Outline your system architecture, infrastructure challenge, or deployment goals.",
  },
  {
    id: "dj-booking",
    label: "DJ Booking (Amapiano)",
    group: "creative",
    description:
      "Live Amapiano DJ sets for clubs, lounges, campus events, and private bookings.",
    contextLabel: "Event Date, Venue & City (optional)",
    contextPlaceholder: "e.g. 12 Dec · Venue, Pretoria",
    messagePlaceholder:
      "Share the event date, venue, set length, and booking details.",
  },
  {
    id: "modelling-shoot",
    label: "Fashion Modelling & Shoots",
    group: "creative",
    description:
      "Clothing brand lookbooks, streetwear campaigns, and editorial fashion shoots.",
    contextLabel: "Brand, Shoot Date & Location (optional)",
    contextPlaceholder: "e.g. Brand name · Johannesburg",
    messagePlaceholder:
      "Share the campaign concept, shoot date, location, and deliverables.",
  },
  {
    id: "photography-production",
    label: "Photography & Production",
    group: "creative",
    description:
      "Event photography, behind-the-scenes coverage, and live AV/event production.",
    contextLabel: "Event Date & Coverage Needs (optional)",
    contextPlaceholder: "e.g. Event date · Photography & reels",
    messagePlaceholder:
      "Tell me about the event schedule, coverage scope, and delivery timeline.",
  },
  {
    id: "graphic-poster",
    label: "Poster & Graphic Design",
    group: "creative",
    description:
      "Event flyers, music booking key art, and community campaign posters.",
    contextLabel: "Event or Campaign & Deadline (optional)",
    contextPlaceholder: "e.g. Event title · Due Friday",
    messagePlaceholder:
      "Share the event/campaign details, sizing formats needed, and target deadline.",
  },
  {
    id: "web-design",
    label: "Web Design",
    group: "creative",
    description:
      "Brand-led websites and editorial digital experiences crafted around your identity.",
    contextLabel: "Brand or Website URL (optional)",
    contextPlaceholder: "e.g. brand.co.za",
    messagePlaceholder:
      "Describe the brand, pages needed, aesthetic direction, and target launch date.",
  },
  {
    id: "general",
    label: "General / Collaboration",
    group: "general",
    description:
      "Speaking invitations, AWS SBG TUT community partnerships, or general enquiries.",
    contextLabel: "Subject (optional)",
    contextPlaceholder: "e.g. Partnership / Event invitation",
    messagePlaceholder: "Write your message here.",
  },
];

export function isValidContactCategory(id: string): id is ContactCategoryId {
  return CONTACT_CATEGORIES.some((cat) => cat.id === id);
}

export function getContactCategory(
  id: string | undefined | null
): ContactCategory | null {
  if (!id) return null;
  return CONTACT_CATEGORIES.find((cat) => cat.id === id) ?? null;
}
