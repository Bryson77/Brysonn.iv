import type { TechId } from "@/components/TechBrandMarks";

export type PortfolioSurface = "home" | "creative" | "developer";

export interface AssetSlot {
  src: string | null;
  alt: string;
  width: number;
  height: number;
  dropPath: string;
  label: string;
  note?: string;
}

export interface CreativeCaseStudyData {
  slug: string;
  title: string;
  subtitle: string;
  category:
    | "Web Direction"
    | "Graphic & Poster"
    | "Photography & Culture"
    | "Brand Systems";
  year: string;
  role: string;
  tools: string[];
  collaborators?: string;
  palette: {
    bg: string;
    surface: string;
    accent: string;
    text: string;
    muted: string;
    accentText: string;
  };
  galleryLayout: "dominant-wide" | "tall-portrait" | "landscape-offset" | "panoramic";
  aspectLabel: string;
  coverSlot: AssetSlot;
  overview: string;
  context?: string;
  creativeDirection?: string;
  execution?: string;
  outcome?: string;
  mediaFrames: Array<{
    title: string;
    caption: string;
    layout: "full" | "split-left" | "split-right" | "pair";
    slot: AssetSlot;
  }>;
}

export interface CreativeWebWorkItem {
  id: string;
  slug: string;
  name: string;
  domain: string;
  liveUrl: string;
  discipline: string;
  year: string;
  summary: string;
  logoPath: string;
  desktopSlot: AssetSlot;
  secondaryDesktopSlot?: AssetSlot;
  linkedPlatform?: {
    name: string;
    relation: string;
    href: string;
    liveUrl?: string;
    liveLabel?: string;
  };
}

export interface CreativePosterItem {
  id: string;
  title: string;
  client: string;
  category:
    | "Tech & Community"
    | "Events & Nightlife"
    | "Music & Bookings"
    | "Brand & Institutional";
  year: string;
  src: string;
  width: number;
  height: number;
  notes: string;
  isAws?: boolean;
}

export interface CreativePhotoItem {
  id: string;
  title: string;
  label?: string;
  year: string;
  src: string;
  width: number;
  height: number;
  alt: string;
}

export interface DevProductData {
  slug: "cohryn" | "estavo" | "saktus" | "hooked-by-mel" | "neudanii";
  name: string;
  category: string;
  systemLayer?: string;
  tagline: string;
  year: string;
  role: string;
  summary: string;
  secondarySummary?: string;
  tertiarySummary?: string;
  liveUrl?: string;
  liveLabel?: string;
  repoUrl?: string;
  logoPath?: string;
  stack: string[];
  hasVerifiedDetails: boolean;
  overview: string;
  problem?: string;
  productDecisions?: string[];
  engineeringApproach?: Array<{
    area: string;
    detail: string;
  }>;
  challengesAndLessons?: string[];
  outcome?: string;
  linkedProject?: {
    slug: "cohryn" | "estavo" | "saktus" | "hooked-by-mel" | "neudanii";
    name: string;
    relation: string;
    summary: string;
    liveUrl?: string;
    liveLabel?: string;
  };
  screens: Array<{
    id: string;
    label: string;
    viewport: "Desktop" | "Mobile";
    caption: string;
    slot: AssetSlot;
  }>;
  logoSlot?: AssetSlot;
}

export interface DevApproachPillar {
  title: string;
  detail: string;
}

export interface DevSkillItem {
  area: string;
  summary: string;
  icons: Array<{ id: TechId; label: string }>;
  capabilities: string[];
}

export interface TechGroup {
  discipline: string;
  items: Array<{
    id: TechId;
    name: string;
    role: string;
  }>;
}

export interface CredentialItem {
  id: string;
  title: string;
  issuer: string;
  issued: string;
  kind: "Certification" | "Community Leadership";
  summary: string;
  image: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  imageFormat: "certificate" | "badge";
  verifyUrl?: string;
  verifyLabel?: string;
}

export const OWNER = {
  fullName: "Bryson Mabilo",
  firstName: "Bryson",
  lastName: "Mabilo",
  monogram: "BM",
  handle: "brysonn.iv",
  location: "South Africa",
  timezone: "Africa/Johannesburg",
  email: "brysonmabilo@icloud.com",
  contactEmail: "bryson@brysonmabilo.site",
  awsRole: "Marketing and Event Lead",
  awsOrganization: "AWS SBG TUT",
  certification: "Marketing and Event Lead · AWS SBG TUT",
  awsCredential: "AWS Academy Graduate: Cloud Foundations",
  awsStatus: "Working towards AWS Certified Cloud Practitioner",
  availability:
    "Founder and computer science student based in South Africa.",
  resume: {
    pdfPath: "/resume/Bryson-Mabilo-Resume.pdf",
    hasUploadedPdf: true,
    route: "/resume",
  },
  socials: {
    github: {
      label: "GitHub",
      handle: "@bryson77",
      href: "https://github.com/bryson77",
    },
    instagram: {
      label: "Instagram",
      handle: "@brysonn.iv",
      href: "https://instagram.com/brysonn.iv",
    },
    tiktok: {
      label: "TikTok",
      handle: "@brysonn.iv",
      href: "https://tiktok.com/@brysonn.iv",
    },
  },
} as const;

export const PORTRAIT_ASSETS: Record<
  "homeHero" | "developerHero" | "aboutEditorial",
  AssetSlot
> = {
  homeHero: {
    src: "/assets/portraits/bryson-hero.jpg",
    alt: "Studio portrait of Bryson Mabilo",
    width: 1240,
    height: 1365,
    dropPath: "public/assets/portraits/bryson-hero.jpg",
    label: "Studio Portrait · Bryson Mabilo",
  },
  developerHero: {
    src: "/assets/portraits/bryson-dev.jpg",
    alt: "Monochrome portrait of Bryson Mabilo",
    width: 1100,
    height: 1360,
    dropPath: "public/assets/portraits/bryson-dev.jpg",
    label: "Developer Portrait · Monochrome",
  },
  aboutEditorial: {
    src: "/assets/portraits/bryson-about.jpg",
    alt: "Portrait of Bryson Mabilo on Deck 8A",
    width: 1500,
    height: 2000,
    dropPath: "public/assets/portraits/bryson-about.jpg",
    label: "Bryson Mabilo Portrait",
  },
};

export const ABOUT_PERSONAL_PHOTOS: AssetSlot[] = [
  {
    src: "/assets/creative/photography/night-deck-portrait.jpg",
    alt: "Bryson Mabilo evening portrait",
    width: 1500,
    height: 2000,
    dropPath: "public/assets/creative/photography/night-deck-portrait.jpg",
    label: "Personal Portrait",
  },
];

export const DEV_APPROACH_PILLARS: DevApproachPillar[] = [
  {
    title: "System structure",
    detail:
      "How application components, services, and infrastructure fit together cleanly.",
  },
  {
    title: "Data integrity",
    detail:
      "Using relational schemas, database constraints, and clear workflows to keep data consistent.",
  },
  {
    title: "Security",
    detail:
      "Solid authentication, authorisation, tenant isolation, and clear access boundaries.",
  },
  {
    title: "Maintainability",
    detail:
      "Clean code structure, clear specs, and predictable patterns that stay easy to work with.",
  },
  {
    title: "Production readiness",
    detail:
      "Testing, environment setup, third-party integrations, and reliable deployments.",
  },
];

export const DEV_SKILLS: DevSkillItem[] = [
  {
    area: "Application Development",
    summary:
      "Building web and mobile apps from scratch, connecting clean frontends to backend services and external APIs.",
    icons: [
      { id: "typescript", label: "TypeScript" },
      { id: "javascript", label: "JavaScript" },
      { id: "react", label: "React" },
      { id: "nextjs", label: "Next.js" },
      { id: "expo", label: "Expo" },
      { id: "yoco", label: "Yoco" },
    ],
    capabilities: [
      "TypeScript and JavaScript application development",
      "React and Next.js web applications",
      "React Native and Expo mobile development",
      "REST API development and integrations",
      "Responsive interfaces and application workflows",
      "Payment integrations and webhook handling",
    ],
  },
  {
    area: "System Design & Software Architecture",
    summary:
      "Structuring apps into maintainable parts, defining how services communicate, and planning for growth.",
    icons: [
      { id: "architecture", label: "Architecture" },
      { id: "api", label: "Service APIs" },
      { id: "webhook", label: "Data Flow" },
      { id: "supabase", label: "Access Control" },
    ],
    capabilities: [
      "Application architecture and component boundaries",
      "Multi-tenant SaaS architecture",
      "Service integration and data flow design",
      "Separation of frontend, backend and infrastructure responsibilities",
      "Authentication, authorisation and access control",
      "Technical specifications and architecture documentation",
      "Reliability, scalability and maintainability considerations",
    ],
  },
  {
    area: "Database Engineering",
    summary:
      "Designing relational databases, modelling real-world data, and enforcing strict access boundaries.",
    icons: [
      { id: "postgresql", label: "PostgreSQL" },
      { id: "mysql", label: "MySQL" },
      { id: "sql", label: "SQL" },
      { id: "supabase", label: "Supabase" },
    ],
    capabilities: [
      "PostgreSQL and MySQL",
      "Relational database modelling",
      "Schema design and data relationships",
      "SQL queries and database functions",
      "Supabase authentication and database services",
      "Row-Level Security (RLS)",
      "Tenant isolation and database access policies",
    ],
  },
  {
    area: "Cloud Infrastructure & Deployment",
    summary:
      "Deploying apps on cloud and edge infrastructure, managing environments, and connecting hosted services.",
    icons: [
      { id: "aws", label: "AWS" },
      { id: "cloudflare", label: "Cloudflare" },
      { id: "git", label: "Git" },
      { id: "github", label: "GitHub" },
    ],
    capabilities: [
      "AWS cloud infrastructure and services",
      "Cloudflare Workers, Pages and R2",
      "Serverless application deployment",
      "Object storage and media delivery",
      "Environment configuration and secrets management",
      "Git-based workflows and CI/CD",
    ],
  },
  {
    area: "AI-Assisted Engineering",
    summary:
      "Using AI coding agents in daily development while keeping full control over architecture and code quality.",
    icons: [
      { id: "ai", label: "AI Agents" },
      { id: "typescript", label: "TypeScript" },
      { id: "git", label: "Git" },
      { id: "github", label: "GitHub" },
    ],
    capabilities: [
      "Specification-led development",
      "AI coding-agent orchestration",
      "Task decomposition and implementation planning",
      "Code review and validation",
      "Automated testing and debugging",
      "Development workflow automation",
    ],
  },
  {
    area: "Embedded & Mini Electronics",
    summary:
      "Learning and experimenting with ESP32 microcontrollers, breadboards, and compact mini electronics circuits.",
    icons: [
      { id: "esp32", label: "ESP32" },
      { id: "electronics", label: "Mini Electronics" },
      { id: "api", label: "Connected Devices" },
    ],
    capabilities: [
      "Learning ESP32 microcontroller basics, pinouts, and Wi-Fi/BLE features",
      "Hands-on breadboard wiring and simple mini electronics circuits",
      "Experimenting with basic components, LEDs, and sensor modules",
      "Exploring how small hardware builds connect to web apps and APIs",
    ],
  },
];

export const DEV_TECH_GROUPS: TechGroup[] = [
  {
    discipline: "Languages",
    items: [
      {
        id: "typescript",
        name: "TypeScript",
        role: "Strongly typed web, mobile and backend application development.",
      },
      {
        id: "javascript",
        name: "JavaScript",
        role: "Client and runtime scripting across browser and edge environments.",
      },
      {
        id: "java",
        name: "Java",
        role: "Object-oriented programming and algorithmic problem solving.",
      },
      {
        id: "sql",
        name: "SQL",
        role: "Relational queries, constraints, views and database functions.",
      },
    ],
  },
  {
    discipline: "Frontend & Mobile",
    items: [
      {
        id: "react",
        name: "React",
        role: "Component-driven web interfaces and interactive state flows.",
      },
      {
        id: "nextjs",
        name: "Next.js",
        role: "App Router, Server Components and edge-ready deployments.",
      },
      {
        id: "react",
        name: "React Native",
        role: "Cross-platform mobile application interfaces.",
      },
      {
        id: "expo",
        name: "Expo",
        role: "Mobile builds, device workflows and developer tooling.",
      },
      {
        id: "tailwindcss",
        name: "Tailwind CSS",
        role: "Utility-driven styling and responsive design systems.",
      },
    ],
  },
  {
    discipline: "Backend & Data",
    items: [
      {
        id: "supabase",
        name: "Supabase",
        role: "Authentication, PostgreSQL integration and Row-Level Security.",
      },
      {
        id: "postgresql",
        name: "PostgreSQL",
        role: "Multi-tenant schemas, relational modelling and access policies.",
      },
      {
        id: "mysql",
        name: "MySQL",
        role: "Relational database development and schema design.",
      },
      {
        id: "api",
        name: "REST APIs",
        role: "Structured backend endpoints and storefront integrations.",
      },
      {
        id: "resend",
        name: "Resend",
        role: "Transactional emails and order or operational notifications.",
      },
    ],
  },
  {
    discipline: "Cloud & Infrastructure",
    items: [
      {
        id: "aws",
        name: "AWS",
        role: "Cloud infrastructure and deployment. AWS Academy Cloud Foundations graduate, working towards AWS Certified Cloud Practitioner.",
      },
      {
        id: "cloudflare",
        name: "Cloudflare",
        role: "Workers, Pages, R2 object storage and DNS routing.",
      },
      {
        id: "git",
        name: "Git",
        role: "Version control and branching workflows.",
      },
      {
        id: "github",
        name: "GitHub",
        role: "Repository management and CI/CD workflows.",
      },
    ],
  },
  {
    discipline: "Integrations",
    items: [
      {
        id: "yoco",
        name: "Yoco",
        role: "South African card payments and Hosted Checkout.",
      },
      {
        id: "webhook",
        name: "Webhooks",
        role: "Signature-verified payment and event callback processing.",
      },
      {
        id: "api",
        name: "Third-party APIs",
        role: "External platform and service integrations.",
      },
    ],
  },
  {
    discipline: "Hardware & Embedded",
    items: [
      {
        id: "esp32",
        name: "ESP32",
        role: "Exploring Wi-Fi and Bluetooth microcontrollers through hands-on learning and early experiments.",
      },
      {
        id: "electronics",
        name: "Mini Electronics",
        role: "Learning breadboard prototyping, basic circuits, and compact electronic components.",
      },
    ],
  },
];

export const CREDENTIALS: CredentialItem[] = [
  {
    id: "aws-academy-cloud-foundations",
    title: "AWS Academy Graduate: Cloud Foundations",
    issuer: "AWS Academy",
    issued: "July 2025 · 20 Hours",
    kind: "Certification",
    summary:
      "Foundational cloud computing credential covering core AWS services, cloud architecture, security, pricing, and deployment.",
    image: "/assets/credentials/aws-academy-cloud-foundations.png",
    imageAlt:
      "AWS Academy Graduate: Cloud Foundations Certificate of Completion",
    imageWidth: 1980,
    imageHeight: 1530,
    imageFormat: "certificate",
    verifyUrl: "https://www.credly.com/go/GQCiBoMF",
    verifyLabel: "Verify on Credly",
  },
  {
    id: "cisco-ccna-itn",
    title: "CCNA: Introduction to Networks",
    issuer: "Cisco Networking Academy",
    issued: "June 2026",
    kind: "Certification",
    summary:
      "Networking credential covering switch and router setup, Ethernet and OSI layers, IPv4/IPv6 addressing, small-network security, and troubleshooting.",
    image: "/assets/credentials/cisco-ccna-introduction-to-networks.png",
    imageAlt:
      "Cisco Networking Academy CCNA: Introduction to Networks Certificate of Course Completion",
    imageWidth: 1980,
    imageHeight: 1530,
    imageFormat: "certificate",
  },
  {
    id: "aws-sbg-core-team",
    title: "AWS Student Builder Group, Core Team Member",
    issuer: "AWS Student Builder Group (TUT)",
    issued: "2026 – Present · Marketing and Event Lead",
    kind: "Community Leadership",
    summary:
      "Marketing and Event Lead on the Core Team at Tshwane University of Technology, helping plan cloud computing workshops and technical student events.",
    image: "/assets/credentials/aws-sbg-core-team-badge.png",
    imageAlt: "AWS Student Builder Group Core Team Member official badge",
    imageWidth: 1501,
    imageHeight: 1501,
    imageFormat: "badge",
  },
];

export const DEV_PRODUCTS: DevProductData[] = [
  {
    slug: "cohryn",
    name: "Cohryn",
    category: "Multi-Tenant E-Commerce Platform",
    systemLayer: "E-Commerce Layer",
    tagline:
      "Custom e-commerce storefronts backed by a dedicated merchant operations platform.",
    year: "2026 – Present",
    role: "Founder & Lead Developer · Cohryn",
    summary:
      "I founded Cohryn to help South African businesses run custom online stores without settling for generic templates or paying commission on every sale.",
    secondarySummary:
      "It connects each storefront to centralised order processing, inventory tracking, customer records, and local payments.",
    tertiarySummary:
      "Hooked by Mel is Cohryn's first paying merchant and runs live on the platform.",
    liveUrl: "https://cohryn.co.za",
    liveLabel: "cohryn.co.za",
    logoPath: "/assets/projects/cohryn/logo.svg",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "Cloudflare",
      "Yoco",
    ],
    hasVerifiedDetails: true,
    overview:
      "Cohryn is a multi-tenant e-commerce platform built for South African retail brands. Instead of locking merchants into standard templates or taking a cut of every order, Cohryn pairs custom Next.js storefronts with a merchant operations dashboard on flat monthly plans.",
    problem:
      "Small brands outgrowing Instagram DM orders often get stuck between generic templates and disconnected tools that don't handle local South African payments or real-time stock well.",
    productDecisions: [
      "Designed a multi-tenant application structure for independent merchant storefronts and operations.",
      "Developed the database architecture and tenant-level data access boundaries.",
      "Connected storefronts to centralised product, inventory and order management services.",
      "Integrated Yoco Hosted Checkout and payment webhook processing.",
      "Implemented direct merchant payment settlement rather than routing customer funds through Cohryn.",
      "Used Cloudflare infrastructure for application delivery and media storage.",
    ],
    engineeringApproach: [
      {
        area: "Workspace Structure",
        detail:
          "Organised with pnpm workspaces across separate surfaces (public storefront API, marketing site, merchant dashboard, admin portal, and payment webhook worker) that share typed interface and database client packages.",
      },
      {
        area: "Cloudflare Compute & Media",
        detail:
          "Deployed on Cloudflare Workers via OpenNext with Cloudflare R2 buckets storing product photography and brand logos.",
      },
      {
        area: "Database Separation & Tenant Isolation",
        detail:
          "Separated commerce operations data (products, orders, customers, inventory, discounts, shipping) from platform administration data (merchants, plans, subscriptions, audit logs), protected by Row-Level Security and database functions.",
      },
      {
        area: "Signed Webhook & API Auth",
        detail:
          "Webhook handlers verify gateway signatures and exact totals before confirming orders. External storefronts authenticate with scoped API keys tied strictly to their merchant account.",
      },
    ],
    challengesAndLessons: [
      "Keeping tenant isolation strict across external storefronts meant resolving the merchant from API credentials rather than trusting client-supplied IDs.",
      "Working with payment webhooks reinforced checking signatures and exact amounts before updating order status or stock levels.",
    ],
    outcome:
      "Running in production and powering Hooked by Mel (hookedbymel.co.za) with live catalogue browsing, Yoco checkout, Cloudflare R2 media and order management.",
    linkedProject: {
      slug: "hooked-by-mel",
      name: "Hooked by Mel",
      relation: "Storefront",
      summary:
        "Live custom Next.js 15 storefront powered by Cohryn's e-commerce layer for product catalogue, inventory, orders and Yoco checkout.",
      liveUrl: "https://hookedbymel.co.za",
      liveLabel: "hookedbymel.co.za",
    },
    screens: [
      {
        id: "cohryn-landing",
        label: "Cohryn Landing",
        viewport: "Desktop",
        caption: "Live public landing page at cohryn.co.za",
        slot: {
          src: "/assets/projects/cohryn/landing-desktop.png",
          alt: "Cohryn landing page desktop screenshot",
          width: 1440,
          height: 900,
          dropPath: "public/assets/projects/cohryn/landing-desktop.png",
          label: "Cohryn Landing",
        },
      },
      {
        id: "cohryn-platform",
        label: "Operations Platform",
        viewport: "Desktop",
        caption: "Merchant operations platform overview at cohryn.co.za/platform",
        slot: {
          src: "/assets/projects/cohryn/platform-desktop.png",
          alt: "Cohryn merchant operations platform screenshot",
          width: 1440,
          height: 900,
          dropPath: "public/assets/projects/cohryn/platform-desktop.png",
          label: "Operations Platform",
        },
      },
      {
        id: "cohryn-storefronts",
        label: "Custom Storefronts",
        viewport: "Desktop",
        caption: "Custom storefront showcase at cohryn.co.za/storefronts",
        slot: {
          src: "/assets/projects/cohryn/storefronts-desktop.png",
          alt: "Cohryn custom storefronts page screenshot",
          width: 1440,
          height: 900,
          dropPath: "public/assets/projects/cohryn/storefronts-desktop.png",
          label: "Custom Storefronts",
        },
      },
    ],
  },
  {
    slug: "hooked-by-mel",
    name: "Hooked by Mel",
    category: "Custom E-Commerce Storefront",
    systemLayer: "Storefront",
    tagline:
      "A custom online storefront for a South African handmade crochet brand.",
    year: "2026",
    role: "Developer & Designer",
    summary:
      "I designed and built Hooked by Mel as a custom online store tailored to the brand's handmade pieces and visual identity.",
    secondarySummary:
      "The storefront connects directly to Cohryn, my e-commerce layer, for catalogue management, inventory, orders, and Yoco checkout. It is also the first live merchant running on my commerce infrastructure.",
    liveUrl: "https://hookedbymel.co.za",
    liveLabel: "hookedbymel.co.za",
    logoPath: "/assets/projects/hookedbymel/logo.png",
    stack: [
      "Next.js 15",
      "React",
      "TypeScript",
      "Cloudflare Workers",
      "Cohryn API",
    ],
    hasVerifiedDetails: true,
    overview:
      "Hooked by Mel is a live storefront powered by Cohryn's e-commerce layer. It pairs a custom Next.js 15 shopping experience with Cohryn's merchant dashboard, inventory system, and checkout API so the business can sell handmade crochet pieces online with zero commission per sale.",
    problem:
      "Taking custom handmade orders only through DMs gets hard to manage as demand grows, while standard store templates strip away the brand's feel.",
    productDecisions: [
      "Designed and built a custom storefront instead of adapting a generic e-commerce template.",
      "Integrated the storefront with Cohryn's product catalogue and inventory services.",
      "Connected customer checkout and order creation to the Cohryn backend.",
      "Integrated local card payments through Yoco.",
      "Deployed the application using Cloudflare Workers and OpenNext.",
    ],
    outcome:
      "Live storefront at hookedbymel.co.za serving South African customers.",
    linkedProject: {
      slug: "cohryn",
      name: "Cohryn",
      relation: "E-Commerce Layer",
      summary:
        "Multi-tenant commerce engine powering Hooked by Mel's product catalogue, real-time inventory, merchant dashboard, order processing and Yoco payment webhooks.",
      liveUrl: "https://cohryn.co.za",
      liveLabel: "cohryn.co.za",
    },
    screens: [
      {
        id: "hbm-desktop",
        label: "Storefront",
        viewport: "Desktop",
        caption: "Live storefront at hookedbymel.co.za",
        slot: {
          src: "/assets/projects/hookedbymel/desktop-clean.png",
          alt: "Hooked by Mel custom crochet e-commerce storefront",
          width: 1440,
          height: 900,
          dropPath: "public/assets/projects/hookedbymel/desktop-clean.png",
          label: "Hooked by Mel Storefront",
        },
      },
    ],
  },
  {
    slug: "estavo",
    name: "Estavo",
    category: "Residential Estate Management SaaS",
    tagline:
      "One operational platform for South African residential estates.",
    year: "2026 – Present",
    role: "Founder & Developer · Estavo (Pty) Ltd",
    summary:
      "I founded Estavo as a B2B SaaS platform that connects estate managers, trustees, residents, security teams, and maintenance staff in one place.",
    secondarySummary:
      "It fits into how estates already work, bringing visitor management, gate access workflows, levies, maintenance, security logs, and resident notices into one system.",
    liveUrl: "https://estavo.co.za",
    liveLabel: "estavo.co.za",
    logoPath: "/assets/projects/estavo/logo.svg",
    stack: [
      "Next.js",
      "React",
      "React Native",
      "Expo",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "Cloudflare",
    ],
    hasVerifiedDetails: true,
    overview:
      "Estavo brings daily estate operations into one multi-tenant platform, replacing scattered levy spreadsheets, resident group chats, and manual contractor follow-ups with dedicated interfaces for estate managers, trustees, security guards, and residents.",
    problem:
      "Most residential estates juggle spreadsheets for levies, WhatsApp chats for maintenance, and paper logs at the gate, leaving trustees waiting on manual month-end reports.",
    productDecisions: [
      "Designed a multi-portal application architecture for different estate user roles.",
      "Structured estate-level data isolation using PostgreSQL and Supabase Row-Level Security.",
      "Designed visitor management workflows using QR codes and six-digit access codes.",
      "Planned integrations with existing estate gates and boom systems without requiring forced hardware replacement.",
      "Modelled operational workflows for maintenance requests, contractor quotes, levies, arrears and security incidents.",
      "Considered POPIA-conscious data handling and role-based access across the application.",
    ],
    engineeringApproach: [
      {
        area: "Multi-Portal Web & Mobile Architecture",
        detail:
          "Built dedicated web portals for managers and trustees alongside React Native / Expo workflows for residents and gate security personnel.",
      },
      {
        area: "Estate Data Isolation & Auditability",
        detail:
          "Enforced estate-level Row-Level Security policies in PostgreSQL with auditable records for gate overrides, patrol checkpoints, levy balances and contractor quotes.",
      },
    ],
    outcome:
      "Live at estavo.co.za presenting unified South African estate management across Manager, Trustee, Resident and Security workflows.",
    screens: [
      {
        id: "estavo-finance",
        label: "Finance Dashboard",
        viewport: "Desktop",
        caption:
          "Treasury balances, net cash flow, consolidated operating and reserve ledgers, and levy recovery in the Manager Portal.",
        slot: {
          src: "/assets/projects/estavo/finance-dashboard.jpg",
          alt: "Estavo Manager Portal finance dashboard showing estate funds, cash flow and levy recovery",
          width: 1919,
          height: 909,
          dropPath: "public/assets/projects/estavo/finance-dashboard.jpg",
          label: "Finance Dashboard",
        },
      },
      {
        id: "estavo-mobile-app",
        label: "Resident App Management",
        viewport: "Desktop",
        caption:
          "Broadcast announcements, community noticeboard, emergency panic alerts, security incident reports, and amenity bookings in the Manager Portal.",
        slot: {
          src: "/assets/projects/estavo/mobile-app-management.jpg",
          alt: "Estavo Resident App Management dashboard showing broadcasts, noticeboard, panic alerts and amenity bookings",
          width: 1917,
          height: 909,
          dropPath: "public/assets/projects/estavo/mobile-app-management.jpg",
          label: "Resident App Management",
        },
      },
      {
        id: "estavo-governance",
        label: "Governance & Voting",
        viewport: "Desktop",
        caption:
          "Trustee governance proposals, capital quote approvals, and auditable voting records in the Manager Portal.",
        slot: {
          src: "/assets/projects/estavo/governance-requests.jpg",
          alt: "Estavo Governance Requests dashboard with trustee proposals and voting records",
          width: 1918,
          height: 909,
          dropPath: "public/assets/projects/estavo/governance-requests.jpg",
          label: "Governance & Voting",
        },
      },
      {
        id: "estavo-fines",
        label: "Fines & Warnings",
        viewport: "Desktop",
        caption:
          "Resident disciplinary notices, fine tracking, and payment statuses in the Manager Portal.",
        slot: {
          src: "/assets/projects/estavo/fines-warnings.jpg",
          alt: "Estavo Fines and Warnings log showing resident notices, fines and statuses",
          width: 1918,
          height: 908,
          dropPath: "public/assets/projects/estavo/fines-warnings.jpg",
          label: "Fines & Warnings",
        },
      },
      {
        id: "estavo-contractors",
        label: "Contractors Directory",
        viewport: "Desktop",
        caption:
          "Estate-approved vendor and contractor directory covering plumbing, electrical, landscaping, and gate automation.",
        slot: {
          src: "/assets/projects/estavo/contractors-directory.jpg",
          alt: "Estavo Contractors directory listing approved estate vendors, trades and ratings",
          width: 1919,
          height: 911,
          dropPath: "public/assets/projects/estavo/contractors-directory.jpg",
          label: "Contractors Directory",
        },
      },
    ],
  },
  {
    slug: "saktus",
    name: "Saktus",
    category: "Student Study & Productivity Platform",
    tagline:
      "A study platform that helps students organise their workload and study together.",
    year: "2026 – Present",
    role: "Creator & Developer · Saktus",
    summary:
      "I created Saktus to give students one workspace for timetable planning, exams and deadlines, spaced-repetition flashcards, focus sessions, and studying with friends.",
    secondarySummary: "Currently used by 40 active students.",
    liveUrl: "https://saktus.xyz",
    liveLabel: "saktus.xyz",
    logoPath: "/assets/projects/saktus/logo.png",
    stack: ["Next.js", "React", "TypeScript", "Supabase", "Tailwind CSS"],
    hasVerifiedDetails: true,
    overview:
      "Saktus brings daily study planning, timetables, exam deadlines, spaced-repetition flashcards, focus timers, progress analytics, and live study rooms into one browser workspace so students can stay consistent without juggling separate apps.",
    problem:
      "Studying for exams usually means bouncing between a separate focus timer, flashcard apps, calendar lists and noisy chats.",
    productDecisions: [
      "Developed a unified study dashboard combining academic planning and productivity tools.",
      "Implemented timetable, examination and deadline management workflows.",
      "Developed flashcard functionality incorporating spaced-repetition principles.",
      "Built study-time tracking, streaks and productivity analytics.",
      "Developed collaborative study rooms and friend activity features.",
      "Integrated Supabase authentication and persistent application data.",
    ],
    engineeringApproach: [
      {
        area: "Interactive Study Workspace",
        detail:
          "Built coordinated UI modules for 25m/5m focus sprints, question-and-reveal flashcard review decks, daily block scheduling and weekly hour bars.",
      },
      {
        area: "Shared Rooms & Activity Tracking",
        detail:
          "Backed user study sessions, shared friend activity states and encouragement interactions with Supabase.",
      },
    ],
    outcome:
      "Live at saktus.xyz and used by 40 active students.",
    screens: [
      {
        id: "saktus-dashboard",
        label: "Study OS Dashboard",
        viewport: "Desktop",
        caption:
          "Live Study OS dashboard with timetable status, study time, streaks, daily tasks and spaced-repetition flashcards",
        slot: {
          src: "/assets/projects/saktus/app-dashboard.jpg",
          alt: "Saktus Study OS live dashboard screenshot",
          width: 1866,
          height: 843,
          dropPath: "public/assets/projects/saktus/app-dashboard.jpg",
          label: "Study OS Dashboard",
        },
      },
      {
        id: "saktus-desktop",
        label: "Saktus Landing",
        viewport: "Desktop",
        caption: "Live web landing page at saktus.xyz",
        slot: {
          src: "/assets/projects/saktus/desktop.png",
          alt: "Saktus study web app desktop screenshot",
          width: 1440,
          height: 900,
          dropPath: "public/assets/projects/saktus/desktop.png",
          label: "Saktus Landing",
        },
      },
    ],
  },
  {
    slug: "neudanii",
    name: "Neudanii",
    category: "Bespoke Couture Storefront & Brand Site",
    tagline:
      "A custom brand site and one-of-one couture archive deployed on Cloudflare Workers with R2 edge image delivery.",
    year: "2026",
    role: "Developer & Designer",
    summary:
      "I designed and built Neudanii's web presence for a South African one-of-one bespoke couture label focused on handcrafted, sustainable garments.",
    secondarySummary:
      "Built with Next.js 15 and React 19 on Cloudflare Workers via OpenNext, serving archive photography from Cloudflare R2 with edge Image Transformations and Resend commission enquiries, plus server-side Cohryn API proxy routes ready for upcoming drops.",
    liveUrl: "https://neudanii.online",
    liveLabel: "neudanii.online",
    logoPath: "/assets/projects/neudanii/logo.jpg",
    stack: [
      "Next.js 15",
      "React 19",
      "TypeScript",
      "Cloudflare Workers",
      "Cloudflare R2",
      "OpenNext",
      "Resend",
    ],
    hasVerifiedDetails: true,
    overview:
      "Neudanii is a custom Next.js 15 brand site and storefront architecture for a South African bespoke couture label. It showcases one-of-one archive pieces through a Cloudflare R2 media pipeline with on-the-fly AVIF/WebP edge transformations, handles custom commission enquiries through Resend, and includes edge-proxied Cohryn commerce routes prepared for upcoming ready-to-wear releases.",
    problem:
      "Bespoke fashion labels need high-resolution lookbook photography to load quickly on mobile without losing visual quality or exposing backend commerce credentials in browser code.",
    productDecisions: [
      "Built a custom Next.js 15 and React 19 App Router site tailored to Neudanii's dark editorial aesthetic.",
      "Hosted lookbook and archive imagery in Cloudflare R2 behind the media.neudanii.online custom domain.",
      "Integrated Cloudflare Image Transformations (/cdn-cgi/image) to serve resized AVIF and WebP variants at the edge.",
      "Built server-side /api/* proxy routes for Cohryn product catalogue, checkout, and order tracking so API keys stay off the client.",
      "Implemented Resend email delivery for custom garment commission enquiries.",
      "Deployed the application on Cloudflare Workers using OpenNext.",
    ],
    engineeringApproach: [
      {
        area: "R2 Media & Edge Image Pipeline",
        detail:
          "Uploaded archive photography to a dedicated Cloudflare R2 bucket behind media.neudanii.online and routed image requests through a CDN helper with Cloudflare Image Transformations for automatic format negotiation and responsive sizing.",
      },
      {
        area: "Edge-Proxied Commerce Architecture",
        detail:
          "Implemented Next.js server routes under /api/products, /api/checkout, /api/track, and /api/storefront-content to proxy Cohryn API requests from the Worker runtime without exposing merchant credentials to the browser.",
      },
    ],
    outcome:
      "Live at neudanii.online with the brand showcase, 1/1 archive gallery served via Cloudflare R2 and Image Transformations, and commission enquiries active while ready-to-wear drops are prepared.",
    screens: [
      {
        id: "neudanii-home",
        label: "Neudanii Home",
        viewport: "Desktop",
        caption: "Live bespoke couture landing page at neudanii.online",
        slot: {
          src: "/assets/projects/neudanii/desktop.png",
          alt: "Neudanii bespoke couture website desktop screenshot",
          width: 1440,
          height: 900,
          dropPath: "public/assets/projects/neudanii/desktop.png",
          label: "Neudanii Home",
        },
      },
      {
        id: "neudanii-shop",
        label: "Shop Neudanii",
        viewport: "Desktop",
        caption:
          "Storefront vault and custom commission entry at neudanii.online/shop",
        slot: {
          src: "/assets/projects/neudanii/shop-desktop.png",
          alt: "Neudanii shop page desktop screenshot",
          width: 1440,
          height: 900,
          dropPath: "public/assets/projects/neudanii/shop-desktop.png",
          label: "Shop Neudanii",
        },
      },
    ],
  },
];

export interface DevHardwareLearningData {
  id: string;
  title: string;
  status: string;
  tagline: string;
  summary: string;
  boardSvg: {
    src: string;
    alt: string;
  };
  benchPhoto: AssetSlot;
  benchVideoSrc: string | null;
  stack: string[];
}

export const DEV_HARDWARE_LEARNING: DevHardwareLearningData = {
  id: "hardware-learning",
  title: "ESP32 & Mini Electronics",
  status: "Learning & Experiments",
  tagline:
    "Starting out with ESP32 microcontrollers, breadboards, and hands-on mini electronics.",
  summary:
    "Alongside web and cloud engineering, I started learning how ESP32 development boards and small electronic circuits work through hands-on bench experiments.",
  boardSvg: {
    src: "/assets/hardware/esp32-wroom-32.svg",
    alt: "Espressif ESP-WROOM-32 development board pinout diagram",
  },
  benchPhoto: {
    src: "/assets/hardware/esp32-learning-bench.jpg",
    alt: "Powered ESP32 development board connected via USB beside jumper wires, breadboard, and starter sensor components",
    width: 1500,
    height: 2000,
    dropPath: "public/assets/hardware/esp32-learning-bench.jpg",
    label: "Early ESP32 & Mini Electronics Bench Setup",
  },
  benchVideoSrc: null,
  stack: [
    "ESP32",
    "ESP-WROOM-32",
    "Breadboard Prototyping",
    "Mini Electronics",
  ],
};

export const CREATIVE_WEB_WORKS: CreativeWebWorkItem[] = [
  {
    id: "web-hooked-by-mel",
    slug: "hooked-by-mel",
    name: "Hooked by Mel",
    domain: "hookedbymel.co.za",
    liveUrl: "https://hookedbymel.co.za",
    discipline: "Storefront · Powered by Cohryn",
    year: "2026",
    summary:
      "A custom storefront designed around Mel's handmade crochet brand. It pairs a warm, editorial lookbook feel with Cohryn, my e-commerce layer handling catalogue, orders, and checkout.",
    logoPath: "/assets/projects/hookedbymel/logo.png",
    desktopSlot: {
      src: "/assets/projects/hookedbymel/desktop-clean.png",
      alt: "Hooked by Mel crochet e-commerce storefront screenshot",
      width: 1440,
      height: 900,
      dropPath: "public/assets/projects/hookedbymel/desktop-clean.png",
      label: "Hooked by Mel Storefront",
    },
    linkedPlatform: {
      name: "Cohryn",
      relation: "E-Commerce Layer",
      href: "/developer/cohryn",
      liveUrl: "https://cohryn.co.za",
      liveLabel: "cohryn.co.za",
    },
  },
  {
    id: "web-neudanii",
    slug: "neudanii",
    name: "Neudanii",
    domain: "neudanii.online",
    liveUrl: "https://neudanii.online",
    discipline: "Bespoke Couture Brand Site",
    year: "2026",
    summary:
      "An editorial brand website and lookbook archive designed for Neudanii, a one-of-one bespoke couture label focused on handcrafted, sustainable garments with no repeats.",
    logoPath: "/assets/projects/neudanii/logo.jpg",
    desktopSlot: {
      src: "/assets/projects/neudanii/desktop.png",
      alt: "Neudanii bespoke couture website desktop screenshot",
      width: 1440,
      height: 900,
      dropPath: "public/assets/projects/neudanii/desktop.png",
      label: "Neudanii Home",
    },
    secondaryDesktopSlot: {
      src: "/assets/projects/neudanii/shop-desktop.png",
      alt: "Neudanii shop page desktop screenshot",
      width: 1440,
      height: 900,
      dropPath: "public/assets/projects/neudanii/shop-desktop.png",
      label: "Shop Neudanii",
    },
  },
  {
    id: "web-saktus",
    slug: "saktus",
    name: "Saktus",
    domain: "saktus.xyz",
    liveUrl: "https://saktus.xyz",
    discipline: "Study Web App",
    year: "2026",
    summary:
      "A study web app built for students to track daily study time and streaks, manage timetables and exam deadlines, review flashcards, run focus sprints, and study alongside friends in live rooms.",
    logoPath: "/assets/projects/saktus/logo.png",
    desktopSlot: {
      src: "/assets/projects/saktus/app-dashboard.jpg",
      alt: "Saktus Study OS live dashboard screenshot",
      width: 1866,
      height: 843,
      dropPath: "public/assets/projects/saktus/app-dashboard.jpg",
      label: "Study OS Dashboard",
    },
    secondaryDesktopSlot: {
      src: "/assets/projects/saktus/desktop.png",
      alt: "Saktus landing page screenshot",
      width: 1440,
      height: 900,
      dropPath: "public/assets/projects/saktus/desktop.png",
      label: "Saktus Landing",
    },
  },
  {
    id: "web-estavo",
    slug: "estavo",
    name: "Estavo",
    domain: "estavo.co.za",
    liveUrl: "https://estavo.co.za",
    discipline: "Estate Management SaaS",
    year: "2026",
    summary:
      "My B2B SaaS platform for South African residential estates, bringing gate access with existing booms, visitor passes, resident records, photo-backed maintenance tracking, levies, security patrols, and estate notices into one system.",
    logoPath: "/assets/projects/estavo/logo.svg",
    desktopSlot: {
      src: "/assets/projects/estavo/finance-dashboard.jpg",
      alt: "Estavo Manager Portal finance dashboard screenshot",
      width: 1919,
      height: 909,
      dropPath: "public/assets/projects/estavo/finance-dashboard.jpg",
      label: "Finance Dashboard",
    },
    secondaryDesktopSlot: {
      src: "/assets/projects/estavo/mobile-app-management.jpg",
      alt: "Estavo Resident App Management dashboard screenshot",
      width: 1917,
      height: 909,
      dropPath: "public/assets/projects/estavo/mobile-app-management.jpg",
      label: "Resident App Hub",
    },
  },
];

export const CREATIVE_POSTERS: CreativePosterItem[] = [
  {
    id: "poster-david-barker",
    title: "David & Barker Bookings Key Art",
    client: "David & Barker",
    category: "Music & Bookings",
    year: "2026",
    src: "/assets/creative/posters/david-and-barker-bookings.jpg",
    width: 828,
    height: 941,
    notes: "Monochrome torn-paper editorial duotone key art for talent bookings.",
  },
  {
    id: "poster-madani-tequila",
    title: "Tequila Fridays at Madani Lounge",
    client: "Maspala / Madani Restaurant & Lounge",
    category: "Events & Nightlife",
    year: "2026",
    src: "/assets/creative/posters/madani-tequila-fridays.jpg",
    width: 1080,
    height: 1080,
    notes: "Square nightlife visual pairing gold typography with splash photography.",
  },
  {
    id: "poster-madani-lounge",
    title: "Madani Lounge Fridays Flyer",
    client: "Maspala Events",
    category: "Events & Nightlife",
    year: "2026",
    src: "/assets/creative/posters/madani-lounge-fridays.jpg",
    width: 905,
    height: 1280,
    notes: "Mixed-media newspaper collage and bold crimson brush poster layout.",
  },
  {
    id: "poster-nfs-meet-flick",
    title: "NFS Presents: Meet & Flick",
    client: "NFS / 4 By Neudani Showcase",
    category: "Events & Nightlife",
    year: "2025",
    src: "/assets/creative/posters/nfs-meet-and-flick.jpg",
    width: 1050,
    height: 1400,
    notes: "Illustrated street-fashion meetup poster printed for the Pretoria CBD showcase.",
  },
  {
    id: "poster-aws-summit-jhb",
    title: "AWS Summit JHB 2026 Poster",
    client: "Tech & Community",
    category: "Tech & Community",
    year: "2026",
    isAws: true,
    src: "/assets/creative/posters/aws-summit-jhb-2026.jpg",
    width: 1080,
    height: 1080,
    notes: "Swiss geometric grid poster for Johannesburg AWS Summit student delegation.",
  },
  {
    id: "poster-aws-toolkit",
    title: "AWS Student Success Toolkit (KIRO)",
    client: "Tech & Community",
    category: "Tech & Community",
    year: "2026",
    isAws: true,
    src: "/assets/creative/posters/aws-student-success-toolkit.jpg",
    width: 1080,
    height: 1350,
    notes: "Wireframe event poster.",
  },
  {
    id: "poster-aws-workshop-2",
    title: "AWS Workshop 2: Cloud Practitioner",
    client: "Tech & Community",
    category: "Tech & Community",
    year: "2026",
    isAws: true,
    src: "/assets/creative/posters/aws-workshop-2.jpg",
    width: 1400,
    height: 1980,
    notes: "Dark chrome-ring poster for Cloud Practitioner prep session.",
  },
  {
    id: "poster-intro-aws",
    title: "Introduction to AWS (Cloud Clubs)",
    client: "Tech & Community",
    category: "Tech & Community",
    year: "2026",
    isAws: true,
    src: "/assets/creative/posters/introduction-to-aws.jpg",
    width: 1400,
    height: 1980,
    notes: "Cloud computing introductory event visual.",
  },
  {
    id: "poster-step-ahead",
    title: "How To Be A Step Ahead 2026",
    client: "Tech & Community",
    category: "Tech & Community",
    year: "2026",
    isAws: true,
    src: "/assets/creative/posters/how-to-be-a-step-ahead-2026.jpg",
    width: 1080,
    height: 1350,
    notes: "Joint AI/ML, Data Science & Cybersecurity career session poster.",
  },
  {
    id: "poster-recruitment",
    title: "Core Team Recruitment Poster",
    client: "Tech & Community",
    category: "Tech & Community",
    year: "2026",
    isAws: true,
    src: "/assets/creative/posters/aws-core-team-recruitment.jpg",
    width: 1400,
    height: 1980,
    notes: "Editorial halftone & Swiss layout for core team recruitment.",
  },
  {
    id: "poster-standard-bank",
    title: "Standard Bank Financial Literacy",
    client: "Standard Bank Private × TUT",
    category: "Brand & Institutional",
    year: "2026",
    src: "/assets/creative/posters/standard-bank-financial-literacy.jpg",
    width: 1080,
    height: 1350,
    notes: "Campus workshop flyer aligning TUT & Standard Bank branding.",
  },
  {
    id: "poster-aws-aug",
    title: "AWS Workshops, August 2026",
    client: "Tech & Community",
    category: "Tech & Community",
    year: "2026",
    isAws: true,
    src: "/assets/creative/posters/aws-workshops-aug-2026.jpg",
    width: 1400,
    height: 1867,
    notes: "Series announcement poster with QR registration flow.",
  },
  {
    id: "poster-vibe-ship-win",
    title: "Vibe. Ship. Win. (UP Collaboration)",
    client: "Tech & Community",
    category: "Tech & Community",
    year: "2026",
    isAws: true,
    src: "/assets/creative/posters/ai-literacy-vibe-coding.jpg",
    width: 1200,
    height: 675,
    notes: "Event banner for University of Pretoria workshop.",
  },
];

export const CREATIVE_PHOTOGRAPHY: CreativePhotoItem[] = [
  {
    id: "photo-dj-pioneer",
    title: "Amapiano DJ Set",
    label: "DJ · Amapiano",
    year: "2026",
    src: "/assets/creative/photography/live-dj-set-pioneer.jpg",
    width: 1500,
    height: 2000,
    alt: "Bryson Mabilo performing an Amapiano DJ set",
  },
  {
    id: "photo-bronze-profile",
    title: "Editorial Fashion Modelling",
    label: "Modelling · Editorial Lookbook",
    year: "2026",
    src: "/assets/creative/photography/bronze-doors-profile.jpg",
    width: 1500,
    height: 2000,
    alt: "Bryson Mabilo editorial fashion lookbook portrait",
  },
  {
    id: "photo-bronze-front",
    title: "Fashion Brand Shoot",
    label: "Modelling · Fashion Shoot",
    year: "2026",
    src: "/assets/creative/photography/bronze-doors-front.jpg",
    width: 1500,
    height: 2000,
    alt: "Bryson Mabilo modelling denim look",
  },
  {
    id: "photo-urban-streetwear",
    title: "Streetwear Lookbook",
    label: "Modelling · Streetwear",
    year: "2026",
    src: "/assets/creative/photography/urban-streetwear-editorial.jpg",
    width: 1500,
    height: 2000,
    alt: "Bryson Mabilo modelling streetwear lookbook",
  },
  {
    id: "photo-night-street",
    title: "Evening Streetwear Look",
    label: "Modelling · Night Editorial",
    year: "2026",
    src: "/assets/creative/photography/night-street-lookbook.jpg",
    width: 1500,
    height: 2000,
    alt: "Bryson Mabilo evening streetwear lookbook frame",
  },
  {
    id: "photo-broadcast-desk",
    title: "Live Event Production & Coverage",
    label: "Photography & Live Production",
    year: "2026",
    src: "/assets/creative/photography/broadcast-production-desk.jpg",
    width: 1500,
    height: 2000,
    alt: "Live event AV and camera production control desk",
  },
];

export const CREATIVE_PROJECTS: CreativeCaseStudyData[] = [
  {
    slug: "visual-identity-systems",
    title: "Web Design Direction",
    subtitle:
      "Original websites designed for e-commerce, bespoke couture, estates, and student productivity.",
    category: "Web Direction",
    year: "2026",
    role: "Designer & Developer",
    tools: ["Next.js", "Tailwind CSS", "Typography"],
    palette: {
      bg: "#13110E",
      surface: "#1E1914",
      accent: "#E8A838",
      text: "#F6EFEA",
      muted: "#B4A69A",
      accentText: "#13110E",
    },
    galleryLayout: "dominant-wide",
    aspectLabel: "Live Web Showcase",
    coverSlot: {
      src: "/assets/projects/hookedbymel/desktop-clean.png",
      alt: "Hooked by Mel custom website designed by Bryson Mabilo",
      width: 1440,
      height: 900,
      dropPath: "public/assets/projects/hookedbymel/desktop-clean.png",
      label: "Hooked by Mel Live Website",
    },
    overview:
      "Websites designed around each brand's identity: Hooked by Mel's handmade crochet storefront powered by Cohryn, Neudanii's one-of-one bespoke couture brand site, Saktus for student study tracking, and Estavo for residential estate operations.",
    mediaFrames: [
      {
        title: "Hooked by Mel Storefront",
        caption: "Live e-commerce storefront at hookedbymel.co.za",
        layout: "full",
        slot: {
          src: "/assets/projects/hookedbymel/desktop-clean.png",
          alt: "Hooked by Mel desktop web design",
          width: 1440,
          height: 900,
          dropPath: "public/assets/projects/hookedbymel/desktop-clean.png",
          label: "hookedbymel.co.za",
        },
      },
      {
        title: "Neudanii Couture Website",
        caption:
          "Editorial one-of-one bespoke couture brand website and archive at neudanii.online",
        layout: "full",
        slot: {
          src: "/assets/projects/neudanii/desktop.png",
          alt: "Neudanii bespoke couture website desktop screenshot",
          width: 1440,
          height: 900,
          dropPath: "public/assets/projects/neudanii/desktop.png",
          label: "neudanii.online",
        },
      },
      {
        title: "Saktus Study OS Dashboard",
        caption:
          "Live Study OS dashboard with timetable, tasks, streaks and spaced-repetition flashcards at saktus.xyz",
        layout: "split-left",
        slot: {
          src: "/assets/projects/saktus/app-dashboard.jpg",
          alt: "Saktus Study OS live dashboard screenshot",
          width: 1866,
          height: 843,
          dropPath: "public/assets/projects/saktus/app-dashboard.jpg",
          label: "saktus.xyz",
        },
      },
      {
        title: "Estavo Manager Finance Dashboard",
        caption:
          "Residential estate finance, consolidated ledgers and levy recovery at estavo.co.za",
        layout: "split-right",
        slot: {
          src: "/assets/projects/estavo/finance-dashboard.jpg",
          alt: "Estavo Manager Portal finance dashboard",
          width: 1919,
          height: 909,
          dropPath: "public/assets/projects/estavo/finance-dashboard.jpg",
          label: "Estavo Finance Dashboard",
        },
      },
    ],
  },
  {
    slug: "editorial-print-posters",
    title: "Posters & Graphic Design",
    subtitle: "Event flyers, music bookings graphics and tech community posters.",
    category: "Graphic & Poster",
    year: "2026",
    role: "Graphic Designer",
    tools: ["Layout", "Typography", "Key Art"],
    palette: {
      bg: "#160B0A",
      surface: "#F7F2EC",
      accent: "#D92B21",
      text: "#F7F2EC",
      muted: "#C4B1AA",
      accentText: "#FFFFFF",
    },
    galleryLayout: "tall-portrait",
    aspectLabel: "Poster Plate",
    coverSlot: {
      src: "/assets/creative/posters/david-and-barker-bookings.jpg",
      alt: "David & Barker monochrome bookings poster",
      width: 828,
      height: 941,
      dropPath: "public/assets/creative/posters/david-and-barker-bookings.jpg",
      label: "David & Barker Poster",
    },
    overview:
      "13 graphic posters spanning live music bookings, Madani Lounge Fridays, Standard Bank Financial Literacy workshops and Tech & Community AWS talks.",
    mediaFrames: [
      {
        title: "Madani Lounge Fridays",
        caption: "Mixed-media collage & crimson display typography",
        layout: "split-left",
        slot: {
          src: "/assets/creative/posters/madani-lounge-fridays.jpg",
          alt: "Madani Lounge Fridays poster",
          width: 905,
          height: 1280,
          dropPath: "public/assets/creative/posters/madani-lounge-fridays.jpg",
          label: "Madani Lounge Fridays",
        },
      },
      {
        title: "AWS Summit JHB 2026",
        caption: "Tech & Community",
        layout: "split-right",
        slot: {
          src: "/assets/creative/posters/aws-summit-jhb-2026.jpg",
          alt: "AWS Summit JHB 2026 poster",
          width: 1080,
          height: 1080,
          dropPath: "public/assets/creative/posters/aws-summit-jhb-2026.jpg",
          label: "AWS Summit JHB 2026",
        },
      },
    ],
  },
  {
    slug: "motion-digital-direction",
    title: "DJing, Modelling & Photography",
    subtitle:
      "Amapiano DJ sets, fashion lookbook modelling, and event photography. Open for bookings.",
    category: "Photography & Culture",
    year: "2026",
    role: "DJ, Model & Photographer",
    tools: ["Amapiano DJ", "Fashion Modelling", "Event Photography"],
    palette: {
      bg: "#0B160F",
      surface: "#122419",
      accent: "#7ED957",
      text: "#F3F6F1",
      muted: "#9BB0A2",
      accentText: "#0B160F",
    },
    galleryLayout: "landscape-offset",
    aspectLabel: "3:4 Frame",
    coverSlot: {
      src: "/assets/creative/photography/bronze-doors-profile.jpg",
      alt: "Bryson Mabilo fashion lookbook modelling portrait",
      width: 1500,
      height: 2000,
      dropPath: "public/assets/creative/photography/bronze-doors-profile.jpg",
      label: "Fashion Modelling",
    },
    overview:
      "Amapiano DJ sets, fashion lookbook modelling, and live event photography and production. Available for bookings, brand campaigns, and event coverage.",
    mediaFrames: [
      {
        title: "Amapiano DJ",
        caption: "DJ · Amapiano",
        layout: "split-left",
        slot: {
          src: "/assets/creative/photography/live-dj-set-pioneer.jpg",
          alt: "Bryson Mabilo performing an Amapiano DJ set",
          width: 1500,
          height: 2000,
          dropPath: "public/assets/creative/photography/live-dj-set-pioneer.jpg",
          label: "DJ · Amapiano",
        },
      },
      {
        title: "Live Event Production",
        caption: "Camera & projection switching",
        layout: "split-right",
        slot: {
          src: "/assets/creative/photography/broadcast-production-desk.jpg",
          alt: "Live event AV control desk",
          width: 1500,
          height: 2000,
          dropPath: "public/assets/creative/photography/broadcast-production-desk.jpg",
          label: "Live Event Production",
        },
      },
    ],
  },
  {
    slug: "visual-storytelling-campaigns",
    title: "Community & Event Posters",
    subtitle: "Announcements for tech communities, universities and hospitality venues.",
    category: "Brand Systems",
    year: "2026",
    role: "Visual Designer",
    tools: ["Poster Design", "Social Systems", "Print"],
    palette: {
      bg: "#0D131F",
      surface: "#131C2E",
      accent: "#2D68C4",
      text: "#F2ECE1",
      muted: "#9AA9C2",
      accentText: "#FFFFFF",
    },
    galleryLayout: "panoramic",
    aspectLabel: "Campaign Frame",
    coverSlot: {
      src: "/assets/creative/posters/ai-literacy-vibe-coding.jpg",
      alt: "AI Literacy x AWS Vibe Ship Win campaign banner",
      width: 1200,
      height: 675,
      dropPath: "public/assets/creative/posters/ai-literacy-vibe-coding.jpg",
      label: "Tech & Community",
    },
    overview:
      "Campaign posters created for student tech communities, financial literacy sessions and live hospitality events.",
    mediaFrames: [
      {
        title: "Standard Bank × TUT Financial Literacy",
        caption: "Campus workshop poster",
        layout: "split-left",
        slot: {
          src: "/assets/creative/posters/standard-bank-financial-literacy.jpg",
          alt: "Standard Bank Financial Literacy poster",
          width: 1080,
          height: 1350,
          dropPath: "public/assets/creative/posters/standard-bank-financial-literacy.jpg",
          label: "Standard Bank × TUT",
        },
      },
      {
        title: "NFS Meet & Flick",
        caption: "Pretoria CBD street-fashion event print poster",
        layout: "split-right",
        slot: {
          src: "/assets/creative/posters/nfs-meet-and-flick.jpg",
          alt: "NFS Meet and Flick upright poster",
          width: 1050,
          height: 1400,
          dropPath: "public/assets/creative/posters/nfs-meet-and-flick.jpg",
          label: "NFS Meet & Flick",
        },
      },
    ],
  },
];
