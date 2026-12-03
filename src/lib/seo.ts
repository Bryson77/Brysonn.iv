import type { Metadata } from "next";
import {
  CREDENTIALS,
  CREATIVE_PROJECTS,
  CREATIVE_WEB_WORKS,
  DEV_PRODUCTS,
  OWNER,
  PORTRAIT_ASSETS,
  type CreativeCaseStudyData,
  type DevProductData,
} from "@/data/portfolio";
import { resolveMediaUrl } from "@/lib/media";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://brysonmabilo.site"
)
  .trim()
  .replace(/\/+$/, "");

export const SITE_NAME = OWNER.fullName;
export const DEFAULT_OG_IMAGE = "/opengraph-image.png";

/**
 * Owner policy for AI model-training crawlers (GPTBot, ClaudeBot, Google-Extended).
 * Keeping this true maintains open discovery by default while allowing an independent
 * opt-out without affecting search crawlers (Googlebot, Bingbot, OAI-SearchBot,
 * Claude-SearchBot, PerplexityBot).
 */
export const ALLOW_AI_TRAINING_CRAWLERS = true;

/**
 * Explicit content revision dates used for XML sitemap <lastmod>.
 * Update only when page content materially changes.
 */
export const CONTENT_LAST_MODIFIED = {
  home: "2026-12-03",
  about: "2026-11-25",
  developer: "2026-11-25",
  developerProject: "2026-12-03",
  creative: "2026-11-25",
  creativeProject: "2026-12-03",
  contact: "2026-11-25",
  resume: "2026-11-25",
} as const;

export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export function canonicalUrl(path = "/"): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return normalized === "/" ? SITE_URL : `${SITE_URL}${normalized}`;
}

export function absoluteAssetUrl(assetPath: string): string {
  const resolved = resolveMediaUrl(assetPath);
  if (/^https?:\/\//i.test(resolved)) {
    return resolved;
  }
  const normalized = resolved.startsWith("/") ? resolved : `/${resolved}`;
  return `${SITE_URL}${normalized}`;
}

interface PageMetadataOptions {
  title?: string;
  absoluteTitle?: string;
  description: string;
  path: string;
  type?: "website" | "profile" | "article";
  image?: {
    url: string;
    width?: number;
    height?: number;
    alt?: string;
  };
  keywords?: string[];
}

export function buildPageMetadata({
  title,
  absoluteTitle,
  description,
  path,
  type = "website",
  image,
  keywords,
}: PageMetadataOptions): Metadata {
  const url = canonicalUrl(path);
  const fullTitle =
    absoluteTitle || (title ? `${title} | ${SITE_NAME}` : SITE_NAME);

  const ogImage = image
    ? {
        url: absoluteAssetUrl(image.url),
        width: image.width ?? 1200,
        height: image.height ?? 630,
        alt: image.alt ?? fullTitle,
      }
    : {
        url: canonicalUrl(DEFAULT_OG_IMAGE),
        width: 1200,
        height: 630,
        alt: `${OWNER.fullName} | Founder & Computer Science Student`,
      };

  return {
    ...(absoluteTitle
      ? { title: { absolute: absoluteTitle } }
      : title
        ? { title }
        : {}),
    description,
    ...(keywords?.length ? { keywords } : {}),
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: SITE_NAME,
      locale: "en_ZA",
      type,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImage.url],
    },
  };
}

export function buildPersonSchema() {
  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: OWNER.fullName,
    alternateName: `@${OWNER.handle}`,
    url: canonicalUrl("/"),
    image: absoluteAssetUrl(PORTRAIT_ASSETS.homeHero.src || "/assets/portraits/bryson-hero.jpg"),
    jobTitle: "Founder & Computer Science Student",
    description:
      "South African founder and computer science student focused on agentic-driven development, multi-tenant SaaS, e-commerce infrastructure, relational databases, and cloud deployments across Cohryn, Hooked by Mel, Estavo, Saktus, and Neudanii.",
    email: `mailto:${OWNER.contactEmail}`,
    address: {
      "@type": "PostalAddress",
      addressCountry: "ZA",
    },
    sameAs: [
      OWNER.socials.github.href,
      OWNER.socials.instagram.href,
      OWNER.socials.tiktok.href,
    ],
    knowsAbout: [
      "Software Development",
      "Agentic-Driven Development",
      "System Design",
      "Software Architecture",
      "Cloud Computing",
      "Amazon Web Services (AWS)",
      "Cloudflare Workers and R2",
      "TypeScript",
      "Next.js",
      "React",
      "React Native",
      "PostgreSQL",
      "Supabase",
      "Multi-Tenant SaaS",
      "E-Commerce Infrastructure",
      "ESP32",
      "Mini Electronics",
    ],
    memberOf: {
      "@type": "Organization",
      name: "AWS Student Builder Group (Tshwane University of Technology)",
    },
    hasCredential: CREDENTIALS.filter((c) => c.kind === "Certification").map(
      (cert) => ({
        "@type": "EducationalOccupationalCredential",
        name: cert.title,
        credentialCategory: "Certificate",
        recognizedBy: {
          "@type": "Organization",
          name: cert.issuer,
        },
        ...(cert.verifyUrl ? { url: cert.verifyUrl } : {}),
      })
    ),
  };
}

export function buildWebsiteSchema() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: canonicalUrl("/"),
    name: `${OWNER.fullName} Portfolio`,
    description:
      "Official developer and creative portfolio of Bryson Mabilo, featuring Cohryn, Hooked by Mel, Estavo, Saktus, Neudanii, and Bryson Studio.",
    inLanguage: "en-ZA",
    publisher: { "@id": PERSON_ID },
  };
}

export function buildBreadcrumbSchema(
  items: Array<{ name: string; path: string }>
) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: canonicalUrl(item.path),
    })),
  };
}

export function buildHomeGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildWebsiteSchema(),
      buildPersonSchema(),
      {
        "@type": "WebPage",
        "@id": `${canonicalUrl("/")}#webpage`,
        url: canonicalUrl("/"),
        name: "Bryson Mabilo | Founder & Computer Science Student",
        description:
          "Computer science student and founder focused on agentic-driven development across Cohryn, Hooked by Mel, Estavo, Saktus, and Neudanii, alongside a creative studio under @brysonn.iv.",
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": PERSON_ID },
        inLanguage: "en-ZA",
      },
      {
        "@type": "ItemList",
        name: "Selected Software Products",
        itemListElement: DEV_PRODUCTS.map((product, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: product.name,
          url: canonicalUrl(`/developer/${product.slug}`),
        })),
      },
    ],
  };
}

export function buildAboutGraph() {
  const url = canonicalUrl("/about");
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildWebsiteSchema(),
      buildPersonSchema(),
      {
        "@type": "ProfilePage",
        "@id": `${url}#profilepage`,
        url,
        name: "About Bryson Mabilo",
        description:
          "Background, verified credentials, and software and creative areas of practice for Bryson Mabilo.",
        isPartOf: { "@id": WEBSITE_ID },
        mainEntity: { "@id": PERSON_ID },
        dateModified: CONTENT_LAST_MODIFIED.about,
        inLanguage: "en-ZA",
      },
      buildBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "About", path: "/about" },
      ]),
    ],
  };
}

export function buildDeveloperGraph() {
  const url = canonicalUrl("/developer");
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildWebsiteSchema(),
      buildPersonSchema(),
      {
        "@type": "CollectionPage",
        "@id": `${url}#collectionpage`,
        url,
        name: "Developer Portfolio | Bryson Mabilo",
        description:
          "Engineering capabilities, technical stack, verified credentials, and live software platforms including Cohryn, Hooked by Mel, Estavo, Saktus, and Neudanii.",
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": PERSON_ID },
        inLanguage: "en-ZA",
        mainEntity: {
          "@type": "ItemList",
          itemListElement: DEV_PRODUCTS.map((product, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: product.name,
            url: canonicalUrl(`/developer/${product.slug}`),
          })),
        },
      },
      buildBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Developer Portfolio", path: "/developer" },
      ]),
    ],
  };
}

export function buildDeveloperProjectGraph(product: DevProductData) {
  const pageUrl = canonicalUrl(`/developer/${product.slug}`);
  const primaryImage = product.screens[0]?.slot.src
    ? absoluteAssetUrl(product.screens[0].slot.src)
    : canonicalUrl(DEFAULT_OG_IMAGE);

  const isStorefront =
    product.slug === "hooked-by-mel" || product.slug === "neudanii";

  const projectEntity = isStorefront
    ? {
        "@type": "WebSite",
        "@id": `${pageUrl}#project`,
        name: product.name,
        url: product.liveUrl || pageUrl,
        description: product.overview,
        creator: { "@id": PERSON_ID },
        image: primaryImage,
      }
    : {
        "@type": "SoftwareApplication",
        "@id": `${pageUrl}#project`,
        name: product.name,
        applicationCategory: "BusinessApplication",
        operatingSystem:
          product.slug === "estavo" ? "Web, iOS, Android" : "Web",
        description: product.overview,
        url: product.liveUrl || pageUrl,
        creator: { "@id": PERSON_ID },
        image: primaryImage,
        keywords: product.stack.join(", "),
      };

  return {
    "@context": "https://schema.org",
    "@graph": [
      buildWebsiteSchema(),
      buildPersonSchema(),
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: `${product.name} | Project | Bryson Mabilo`,
        description: product.tagline,
        isPartOf: { "@id": WEBSITE_ID },
        mainEntity: { "@id": `${pageUrl}#project` },
        author: { "@id": PERSON_ID },
        dateModified: CONTENT_LAST_MODIFIED.developerProject,
        inLanguage: "en-ZA",
      },
      projectEntity,
      buildBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Developer Portfolio", path: "/developer" },
        { name: product.name, path: `/developer/${product.slug}` },
      ]),
    ],
  };
}

export function buildCreativeGraph() {
  const url = canonicalUrl("/creative");
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildWebsiteSchema(),
      buildPersonSchema(),
      {
        "@type": "CollectionPage",
        "@id": `${url}#collectionpage`,
        url,
        name: "Creative Studio | Bryson Mabilo",
        description:
          "Bryson Studio (@brysonn.iv): web design including Hooked by Mel, Neudanii, Saktus, and Estavo, graphic posters, Amapiano DJing, fashion modelling, and event photography.",
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": PERSON_ID },
        inLanguage: "en-ZA",
        mainEntity: {
          "@type": "ItemList",
          itemListElement: [
            ...CREATIVE_WEB_WORKS.map((site, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: site.name,
              url: site.liveUrl,
            })),
            ...CREATIVE_PROJECTS.map((proj, index) => ({
              "@type": "ListItem",
              position: CREATIVE_WEB_WORKS.length + index + 1,
              name: proj.title,
              url: canonicalUrl(`/creative/${proj.slug}`),
            })),
          ],
        },
      },
      buildBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Creative Studio", path: "/creative" },
      ]),
    ],
  };
}

export function buildCreativeProjectGraph(project: CreativeCaseStudyData) {
  const pageUrl = canonicalUrl(`/creative/${project.slug}`);
  const coverUrl = project.coverSlot.src
    ? absoluteAssetUrl(project.coverSlot.src)
    : canonicalUrl(DEFAULT_OG_IMAGE);

  return {
    "@context": "https://schema.org",
    "@graph": [
      buildWebsiteSchema(),
      buildPersonSchema(),
      {
        "@type": "CreativeWork",
        "@id": `${pageUrl}#work`,
        name: project.title,
        headline: project.title,
        description: project.overview,
        url: pageUrl,
        image: coverUrl,
        creator: { "@id": PERSON_ID },
        keywords: project.tools.join(", "),
        inLanguage: "en-ZA",
      },
      buildBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Creative Studio", path: "/creative" },
        { name: project.title, path: `/creative/${project.slug}` },
      ]),
    ],
  };
}

export function buildContactGraph() {
  const url = canonicalUrl("/contact");
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildWebsiteSchema(),
      buildPersonSchema(),
      {
        "@type": "ContactPage",
        "@id": `${url}#contactpage`,
        url,
        name: "Contact Bryson Mabilo",
        description:
          "Send a software development, Cohryn, Estavo, cloud architecture, DJ booking, fashion modelling, or creative enquiry to Bryson Mabilo.",
        isPartOf: { "@id": WEBSITE_ID },
        mainEntity: { "@id": PERSON_ID },
        inLanguage: "en-ZA",
      },
      buildBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Contact", path: "/contact" },
      ]),
    ],
  };
}

export function buildResumeGraph() {
  const url = canonicalUrl("/resume");
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildWebsiteSchema(),
      buildPersonSchema(),
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: "Resume | Bryson Mabilo",
        description:
          "Curriculum Vitae and Resume of Bryson Mabilo, computer science student, founder of Cohryn and Estavo, and creator of Saktus.",
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": PERSON_ID },
        dateModified: CONTENT_LAST_MODIFIED.resume,
        inLanguage: "en-ZA",
      },
      buildBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Resume", path: "/resume" },
      ]),
    ],
  };
}
