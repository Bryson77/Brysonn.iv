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
  slug: "cohryn" | "estavo" | "saktus" | "hooked-by-mel";
  name: string;
  category: string;
  tagline: string;
  year: string;
  role: string;
  summary: string;
  secondarySummary?: string;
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
  featuredClientNote?: {
    name: string;
    url: string;
    summary: string;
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

export const OWNER = {
  fullName: "Bryson Mabilo",
  firstName: "Bryson",
  lastName: "Mabilo",
  monogram: "BM",
  handle: "brysonn.iv",
  location: "South Africa",
  timezone: "Africa/Johannesburg",
  email: "brysonmabilo@icloud.com",
  certification: "Cloud Infrastructure · AWS Builder Lead",
  awsStatus: "Working towards AWS Certified Cloud Practitioner",
  availability:
    "Founder and software developer based in South Africa.",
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

export const DEV_SKILLS: DevSkillItem[] = [
  {
    area: "Full-Stack & Application Development",
    summary:
      "Building complete web and mobile applications across TypeScript, Next.js, React, React Native and Expo.",
    icons: [
      { id: "typescript", label: "TypeScript" },
      { id: "nextjs", label: "Next.js" },
      { id: "react", label: "React" },
      { id: "tailwindcss", label: "Tailwind CSS" },
      { id: "expo", label: "Expo" },
      { id: "yoco", label: "Yoco" },
    ],
    capabilities: [
      "TypeScript, Next.js and React",
      "React Native and Expo cross-platform development",
      "REST APIs and application integrations",
      "Payment integrations and webhooks",
      "Responsive application interfaces",
    ],
  },
  {
    area: "Cloud & Infrastructure",
    summary:
      "Deploying and managing serverless compute, object storage, DNS routing, application environments and cloud deployments.",
    icons: [
      { id: "cloudflare", label: "Cloudflare" },
      { id: "aws", label: "AWS" },
      { id: "docker", label: "Docker" },
      { id: "git", label: "Git" },
      { id: "github", label: "GitHub" },
    ],
    capabilities: [
      "Cloudflare Workers, Pages and R2",
      "AWS cloud infrastructure and deployment",
      "Serverless architecture",
      "Environment secrets and configuration",
      "CI/CD and deployment workflows",
    ],
  },
  {
    area: "Programming & Databases",
    summary:
      "Designing relational data structures and multi-tenant database systems with clear tenant boundaries.",
    icons: [
      { id: "java", label: "Java" },
      { id: "postgresql", label: "PostgreSQL" },
      { id: "mysql", label: "MySQL" },
      { id: "supabase", label: "Supabase" },
    ],
    capabilities: [
      "Java, SQL, MySQL and PostgreSQL",
      "Relational database modelling",
      "Supabase authentication and database services",
      "Row-Level Security",
      "Database functions and RPCs",
      "Tenant isolation and access boundaries",
    ],
  },
  {
    area: "AI-Enabled Development",
    summary:
      "Using structured specifications, coding agents and automated validation to support software implementation.",
    icons: [
      { id: "ai", label: "AI Workflows" },
      { id: "typescript", label: "TypeScript" },
      { id: "git", label: "Git" },
      { id: "github", label: "GitHub" },
    ],
    capabilities: [
      "AI coding-agent orchestration",
      "Specification-led implementation",
      "Workflow automation",
      "Code validation and testing",
      "AI-assisted development workflows",
    ],
  },
];

export const DEV_TECH_GROUPS: TechGroup[] = [
  {
    discipline: "Interface & Frontend",
    items: [
      {
        id: "react",
        name: "React & React Native",
        role: "Web and mobile application interfaces.",
      },
      {
        id: "nextjs",
        name: "Next.js",
        role: "App Router, React Server Components and server/edge rendering.",
      },
      {
        id: "typescript",
        name: "TypeScript",
        role: "Strongly typed application development.",
      },
      {
        id: "tailwindcss",
        name: "Tailwind CSS",
        role: "Utility-driven styling and design systems.",
      },
    ],
  },
  {
    discipline: "Data & Messaging",
    items: [
      {
        id: "supabase",
        name: "Supabase",
        role: "Authentication, PostgreSQL integration and RLS.",
      },
      {
        id: "postgresql",
        name: "PostgreSQL & SQL / Java",
        role: "Relational schemas, queries and database programming.",
      },
      {
        id: "mysql",
        name: "MySQL",
        role: "Relational database development.",
      },
      {
        id: "resend",
        name: "Resend",
        role: "Transactional emails and application notifications.",
      },
    ],
  },
  {
    discipline: "Cloud, Edge & Delivery",
    items: [
      {
        id: "cloudflare",
        name: "Cloudflare",
        role: "Workers, Pages, R2 storage and DNS.",
      },
      {
        id: "aws",
        name: "AWS",
        role: "Cloud infrastructure and deployment. Working towards AWS Certified Cloud Practitioner.",
      },
      {
        id: "docker",
        name: "Docker",
        role: "Containerised services and reproducible environments.",
      },
      {
        id: "git",
        name: "Git",
        role: "Source control and collaborative development.",
      },
      {
        id: "github",
        name: "GitHub",
        role: "Repository management and development workflows.",
      },
    ],
  },
];

export const DEV_PRODUCTS: DevProductData[] = [
  {
    slug: "cohryn",
    name: "Cohryn",
    category: "Multi-Tenant E-Commerce Platform",
    tagline:
      "Bespoke Next.js storefronts backed by a zero-commission merchant operations engine.",
    year: "2026 – Present",
    role: "Founder & Lead Developer · Cohryn",
    summary:
      "A commerce infrastructure platform for South African businesses, combining bespoke storefronts with merchant operations, order processing, inventory management and payment integrations.",
    secondarySummary:
      "Hooked by Mel is Cohryn's first paying merchant, with a live storefront operating for two months.",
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
      "Cohryn is a multi-tenant e-commerce platform built for South African retail brands. Instead of locking merchants into standard templates or taking commission on every sale, Cohryn pairs custom Next.js storefronts with a dedicated merchant operations dashboard on flat monthly plans.",
    problem:
      "Small brands outgrowing Instagram DM orders often get stuck between generic storefront templates or disconnected systems that don't handle local South African payments and real-time stock.",
    productDecisions: [
      "Zero commission per sale, with flat monthly merchant plans.",
      "Separation between public storefront rendering and the merchant operations workspace.",
      "Direct merchant payment settlement through Yoco rather than Cohryn holding customer funds.",
      "Merchant-specific data access and tenant boundaries.",
      "Inventory management and order processing backed by PostgreSQL.",
      "Cloudflare Workers, Pages and R2 for application delivery and media.",
    ],
    engineeringApproach: [
      {
        area: "Workspace Structure",
        detail:
          "Structured with pnpm workspaces across distinct surfaces — public storefront API, marketing site, merchant dashboard, administration portal and payment webhook worker — sharing interface and database client packages.",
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
          "Webhook handlers verify gateway signatures and amount parity before confirming orders; external storefronts authenticate with scoped API keys resolved strictly to their merchant record.",
      },
    ],
    challengesAndLessons: [
      "Keeping tenant isolation strict across external storefronts required resolving merchant context from API credentials rather than client-supplied IDs.",
      "Handling payment gateway callbacks reinforced verifying signatures and exact totals before updating order states or stock levels.",
    ],
    outcome:
      "Running in production and powering Hooked by Mel (hookedbymel.co.za) with live catalogue browsing, Yoco checkout, Cloudflare R2 media and order management.",
    featuredClientNote: {
      name: "Hooked by Mel",
      url: "https://hookedbymel.co.za",
      summary:
        "Custom Next.js 15 handmade crochet storefront built on Cohryn's commerce API and cloud infrastructure.",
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
    slug: "estavo",
    name: "Estavo",
    category: "Estate Management SaaS Platform",
    tagline:
      "Everything your residential estate needs to run, in one place — gate access, residents, levies, maintenance, security and records.",
    year: "2026 – Present",
    role: "Founder & Developer · Estavo (Pty) Ltd",
    summary:
      "My own B2B SaaS platform built for South African residential estates, connecting residents, estate managers, trustees, security staff and maintenance teams in one operational system.",
    secondarySummary:
      "Estavo integrates with existing gates and booms without forced hardware replacement, supporting visitor QR and six-digit access codes via WhatsApp, unit records, photo-backed maintenance jobs, levies and arrears tracking, security patrol and incident logs, staff rosters and estate notices.",
    liveUrl: "https://estavo.co.za",
    liveLabel: "estavo.co.za",
    logoPath: "/assets/projects/estavo/logo.svg",
    stack: [
      "Next.js",
      "React",
      "React Native",
      "Expo",
      "TypeScript",
      "PostgreSQL",
      "Supabase",
      "Cloudflare",
    ],
    hasVerifiedDetails: true,
    overview:
      "Estavo brings daily estate operations together into a single multi-tenant system — replacing scattered levy spreadsheets, resident group chats and manual contractor follow-ups with dedicated interfaces for estate managers, trustees, security guards and residents.",
    problem:
      "Residential estates often juggle disconnected spreadsheets for levies, WhatsApp chats for maintenance and paper logs at the gate, leaving trustees waiting on manual month-end reports.",
    productDecisions: [
      "Works with existing booms and gates without requiring forced hardware replacement.",
      "Dedicated Manager Portal, Trustee Portal, Resident App, Gate Security Control and Maintenance Log.",
      "Single-entry, day and date-range visitor passes issued with 6-digit and QR codes shareable on WhatsApp.",
      "Estate-level database isolation using Supabase Row-Level Security and POPIA-conscious data handling.",
      "Levies, arrears, contractor quotes, staff shift rosters and incident logging connected to one estate record.",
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
        id: "estavo-desktop",
        label: "Estavo Overview",
        viewport: "Desktop",
        caption: "Live platform website at estavo.co.za",
        slot: {
          src: "/assets/projects/estavo/desktop.png",
          alt: "Estavo estate management platform desktop screenshot",
          width: 1440,
          height: 900,
          dropPath: "public/assets/projects/estavo/desktop.png",
          label: "Estavo Overview",
        },
      },
      {
        id: "estavo-portals",
        label: "Role Portals",
        viewport: "Desktop",
        caption: "Manager, Trustee, Resident and Security portal views at estavo.co.za",
        slot: {
          src: "/assets/projects/estavo/portals-desktop.png",
          alt: "Estavo role portals desktop screenshot",
          width: 1440,
          height: 900,
          dropPath: "public/assets/projects/estavo/portals-desktop.png",
          label: "Role Portals",
        },
      },
    ],
  },
  {
    slug: "saktus",
    name: "Saktus",
    category: "Student Study Web App",
    tagline:
      "Plan your study day, practise with flashcards, focus with a timer and study alongside friends.",
    year: "2026 – Present",
    role: "Creator & Developer · Saktus",
    summary:
      "A student productivity web application (Study OS) where learners manage their timetable, track daily study time and streaks, monitor exams and deadlines, review spaced-repetition flashcards, run Focus Timer sessions, and study with peers in Study Rooms and Communities.",
    secondarySummary: "Currently used by 40 active students.",
    liveUrl: "https://saktus.xyz",
    liveLabel: "saktus.xyz",
    logoPath: "/assets/projects/saktus/logo.png",
    stack: ["React", "Next.js", "TypeScript", "Supabase", "Tailwind CSS"],
    hasVerifiedDetails: true,
    overview:
      "Saktus puts daily academic planning, timetable tracking, exam deadlines, spaced-repetition flashcards, focus timers, analytics and live friend study rooms into one browser workspace so students can track their consistency without juggling separate tools.",
    problem:
      "Studying for exams usually means bouncing between a separate focus timer, flashcard apps, calendar lists and noisy chats.",
    productDecisions: [
      "Unified Study OS dashboard combining Timetable, Exams & Deadlines, spaced-repetition Flashcards, Focus Timer, Study Rooms and Analytics.",
      "Weekly study-hour tracking and friend presence showing what peers are revising.",
      "Collaborative study rooms where friends can send encouragement and stay accountable.",
      "Keyboard-friendly web interface built with Supabase authentication and persistence.",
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
    slug: "hooked-by-mel",
    name: "Hooked by Mel",
    category: "Custom E-Commerce Storefront",
    tagline:
      "A bespoke Next.js 15 storefront designed around Mel's handmade crochet brand and powered by Cohryn.",
    year: "2026",
    role: "Developer & Designer",
    summary:
      "I designed and built a custom e-commerce storefront for Mel's handmade South African crochet brand, connecting directly to Cohryn — my own multi-tenant commerce platform — for product catalogue, orders and Yoco checkout.",
    secondarySummary:
      "Operating live in production as Cohryn's first paying merchant storefront.",
    liveUrl: "https://hookedbymel.co.za",
    liveLabel: "hookedbymel.co.za",
    logoPath: "/assets/projects/hookedbymel/logo.png",
    stack: ["Next.js 15", "React", "TypeScript", "Cloudflare Workers", "Cohryn API"],
    hasVerifiedDetails: true,
    overview:
      "Hooked by Mel pairs a custom brand-led storefront in Next.js 15 with Cohryn's merchant dashboard and checkout API — letting the business sell handmade crochet pieces online with zero commission per sale.",
    problem:
      "Taking handmade custom orders exclusively through direct messages becomes difficult to manage as volume grows, while standard store templates lose the brand's visual feel.",
    productDecisions: [
      "Custom storefront designed around Mel's crochet brand instead of a generic shop template.",
      "Direct integration with Cohryn's API for real-time product catalogue, inventory and order management.",
      "Zero per-sale commission fees with direct local card settlement through Yoco.",
      "Deployed on Cloudflare Workers with OpenNext.",
    ],
    outcome:
      "Live storefront at hookedbymel.co.za serving South African customers.",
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
];

export const CREATIVE_WEB_WORKS: CreativeWebWorkItem[] = [
  {
    id: "web-hooked-by-mel",
    slug: "hooked-by-mel",
    name: "Hooked by Mel",
    domain: "hookedbymel.co.za",
    liveUrl: "https://hookedbymel.co.za",
    discipline: "E-Commerce Storefront Design",
    year: "2026",
    summary:
      "I created an e-commerce storefront designed around Mel's handmade crochet brand — pairing a soft handmade visual aesthetic and editorial lookbook feel with Cohryn, my own e-commerce platform.",
    logoPath: "/assets/projects/hookedbymel/logo.png",
    desktopSlot: {
      src: "/assets/projects/hookedbymel/desktop-clean.png",
      alt: "Hooked by Mel crochet e-commerce storefront screenshot",
      width: 1440,
      height: 900,
      dropPath: "public/assets/projects/hookedbymel/desktop-clean.png",
      label: "Hooked by Mel Storefront",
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
      "A Study OS web app built for students to track daily study time and streaks, manage timetables and exam deadlines, review spaced-repetition flashcards, run Focus Timer sprints and study alongside friends in Study Rooms.",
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
      "My own B2B SaaS platform for South African residential estates — bringing gate access with existing booms and gates, visitor passes, residents, photo-backed maintenance tracking, levies, security patrols and estate notices into one system.",
    logoPath: "/assets/projects/estavo/logo.svg",
    desktopSlot: {
      src: "/assets/projects/estavo/desktop.png",
      alt: "Estavo estate management SaaS website screenshot",
      width: 1440,
      height: 900,
      dropPath: "public/assets/projects/estavo/desktop.png",
      label: "Estavo Overview",
    },
  },
];

export const CREATIVE_POSTERS: CreativePosterItem[] = [
  {
    id: "poster-david-barker",
    title: "David & Barker — Bookings Key Art",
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
    title: "Tequila Fridays — Madani Lounge",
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
    title: "AWS Workshop 2 — Cloud Practitioner",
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
    title: "Introduction to AWS — Cloud Clubs",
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
    title: "AWS Workshops — August 2026",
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
    title: "Vibe. Ship. Win. — UP Collaboration",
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
    title: "Amapiano DJ",
    label: "DJ · Amapiano",
    year: "2026",
    src: "/assets/creative/photography/live-dj-set-pioneer.jpg",
    width: 1500,
    height: 2000,
    alt: "Bryson Mabilo performing an Amapiano DJ set",
  },
  {
    id: "photo-bronze-profile",
    title: "Modelling — Friend's Fashion Brand",
    label: "Modelling — Friend's Fashion Brand",
    year: "2026",
    src: "/assets/creative/photography/bronze-doors-profile.jpg",
    width: 1500,
    height: 2000,
    alt: "Bryson Mabilo modelling for a friend's fashion brand",
  },
  {
    id: "photo-bronze-front",
    title: "Fashion Brand Shoot",
    year: "2026",
    src: "/assets/creative/photography/bronze-doors-front.jpg",
    width: 1500,
    height: 2000,
    alt: "Bryson Mabilo modelling denim look",
  },
  {
    id: "photo-urban-streetwear",
    title: "Streetwear Lookbook",
    year: "2026",
    src: "/assets/creative/photography/urban-streetwear-editorial.jpg",
    width: 1500,
    height: 2000,
    alt: "Bryson Mabilo modelling streetwear lookbook",
  },
  {
    id: "photo-night-street",
    title: "Evening Streetwear Look",
    year: "2026",
    src: "/assets/creative/photography/night-street-lookbook.jpg",
    width: 1500,
    height: 2000,
    alt: "Bryson Mabilo evening streetwear lookbook frame",
  },
  {
    id: "photo-broadcast-desk",
    title: "Live Event Production",
    label: "Live Event Production",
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
    subtitle: "Original websites designed for e-commerce, estates and student productivity.",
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
      label: "Hooked by Mel — Live Website",
    },
    overview:
      "Websites designed around each product's identity: Hooked by Mel's handmade crochet storefront powered by Cohryn, Saktus for student study tracking, and Estavo for residential estate operations.",
    mediaFrames: [
      {
        title: "Hooked by Mel — Storefront Design",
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
        title: "Saktus — Study OS Dashboard",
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
        title: "Estavo — Estate Management SaaS",
        caption: "Residential estate platform at estavo.co.za",
        layout: "split-right",
        slot: {
          src: "/assets/projects/estavo/desktop.png",
          alt: "Estavo desktop landing design",
          width: 1440,
          height: 900,
          dropPath: "public/assets/projects/estavo/desktop.png",
          label: "estavo.co.za",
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
    title: "DJing, Modelling & Production",
    subtitle: "Amapiano DJ sets, modelling for a friend's fashion brand and live event production.",
    category: "Photography & Culture",
    year: "2026",
    role: "DJ, Model & Visual Director",
    tools: ["DJ · Amapiano", "Fashion Lookbooks", "Live Events"],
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
      alt: "Bryson Mabilo modelling for a friend's fashion brand",
      width: 1500,
      height: 2000,
      dropPath: "public/assets/creative/photography/bronze-doors-profile.jpg",
      label: "Fashion Modelling",
    },
    overview:
      "Amapiano DJ performances, lookbook modelling for a friend's fashion brand and live AV production behind the scenes.",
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
