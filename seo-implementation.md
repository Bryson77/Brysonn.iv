# SEO & AI Discoverability Implementation Record

**Date:** 2026-11-25  
**Canonical Domain:** `https://brysonmabilo.site`  
**Email Provider:** Resend (`bryson@brysonmabilo.site`, verified domain `brysonmabilo.site` in `eu-west-1`)  
**Dependencies Added:** None (built exclusively on native Next.js 16 Metadata APIs, Route Handlers, Node.js, and existing `dotenv`)

---

## 1. Summary of Changes

### Core SEO & Structured Data (`src/lib/seo.ts`, `src/components/JsonLd.tsx`)
- Centralized canonical origin (`SITE_URL` from `NEXT_PUBLIC_SITE_URL`, defaulting to `https://brysonmabilo.site`), `canonicalUrl()`, `absoluteAssetUrl()`, and `buildPageMetadata()`.
- Enforced consistent canonical URLs without trailing slashes (`trailingSlash: false`) across `<link rel="canonical">`, `og:url`, JSON-LD `@id`/`url`, and `/sitemap.xml`.
- Added explicit `CONTENT_LAST_MODIFIED` revision dates so sitemap `<lastmod>` values update only on material content changes.
- Built server-rendered Schema.org JSON-LD generators via `<JsonLd />` (with `<` escaped to `\u003c`):
  - **Home (`/`):** `WebSite`, `Person` (`@id: #person`), `WebPage`, `ItemList` of software products.
  - **About (`/about`):** `ProfilePage` (`mainEntity: #person`), `Person` (with verified `sameAs`, `knowsAbout`, `memberOf` AWS SBG TUT, and `hasCredential` for AWS Academy Cloud Foundations and Cisco CCNA ITN), `BreadcrumbList`.
  - **Developer (`/developer`):** `CollectionPage`, `ItemList`, `BreadcrumbList`.
  - **Developer Projects (`/developer/[slug]`):** `SoftwareApplication` (Cohryn, Estavo, Saktus) or `WebSite` (Hooked by Mel storefront), `WebPage`, `BreadcrumbList`. Zero fabricated ratings, prices, or reviews.
  - **Creative Studio (`/creative` & `/creative/[slug]`):** `CollectionPage` / `CreativeWork`, `ItemList`, `BreadcrumbList`.
  - **Contact (`/contact`) & Resume (`/resume`):** `ContactPage` / `WebPage`, `BreadcrumbList`.

### Crawlability, Sitemap & AI Resources
- **`src/app/robots.ts` (`/robots.txt`):**
  - Explicitly allows search discovery and user-retrieval crawlers: `Googlebot`, `Bingbot`, `Applebot`, `OAI-SearchBot`, `ChatGPT-User`, `Claude-SearchBot`, `Claude-User`, `PerplexityBot`, `Perplexity-User`, plus wildcard `*` (`Allow: /`, `Disallow: /api/`).
  - Separately governs AI model-training crawlers (`GPTBot`, `ClaudeBot`, `Google-Extended`) via `ALLOW_AI_TRAINING_CRAWLERS` in `src/lib/seo.ts` (currently `true` to preserve default open posture without silently opting out; flipping to `false` blocks training crawlers independently of Search).
  - Publishes `Sitemap: https://brysonmabilo.site/sitemap.xml` following RFC 9309 (omitting non-standard `Host:` directives).
- **`src/app/sitemap.ts` (`/sitemap.xml`):**
  - Dynamically generates the 15 canonical public URLs with accurate `<lastmod>` dates and deduplicated image sitemap entries on `/developer/[slug]` and `/creative/[slug]`. Excludes `/api/*` and query-parameter routes.
- **`src/app/llms.txt/route.ts` (`/llms.txt`):**
  - Statically generated (`force-static`) `text/markdown; charset=utf-8` directory following `llmstxt.org`, sourced directly from verified `src/data/portfolio.ts` data (Home, Developer, About, Creative, Resume, Contact, Cohryn, Hooked by Mel, Estavo, Saktus, Neudanii, skills, credentials, and public profiles).

### Social Share Media, Headers & Internal Linking
- **OG & Twitter Images (`1200×630`):** Generated `public/assets/brand/og-cover.png`, `src/app/opengraph-image.png`, and `src/app/twitter-image.png`, and uploaded `og-cover.png` to Cloudflare R2.
- **HTTP & Security Headers (`next.config.ts`):**
  - Enabled `trailingSlash: false`.
  - Added `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, and `X-Frame-Options: SAMEORIGIN` globally.
  - Added `X-Robots-Tag: noindex, nofollow` on `/api/:path*`.
  - Added `Cache-Control: public, max-age=31536000, immutable` on `/assets/:path*`.
- **Internal Linking Fix (`src/components/creative/CreativeExperience.tsx`):**
  - Linked all 4 previously orphaned `/creative/[slug]` case study pages (`visual-identity-systems`, `editorial-print-posters`, `motion-digital-direction`, `visual-storytelling-campaigns`) from existing Creative Studio sections without changing layout structure.
- **Resend Contact Delivery (`src/app/api/contact/route.ts`, `.env`):**
  - Configured Resend delivery in `.env` (`RESEND_API_KEY`, `CONTACT_TO_EMAIL=bryson@brysonmabilo.site`, `CONTACT_FROM_EMAIL=Bryson Portfolio <contact@brysonmabilo.site>`, `NEXT_PUBLIC_SITE_URL=https://brysonmabilo.site`).
  - Enhanced plain-text and HTML email formatting with category badge, sender details, clickable reply link, SAST submission timestamp, and preserved message formatting.

### Automation & Validation Scripts
- **`scripts/validate-seo.mjs` (`pnpm run validate:seo`):** End-to-end verification of `robots.txt`, `sitemap.xml`, `llms.txt`, OG/Twitter/icon assets, per-route metadata, canonicals, JSON-LD parsing, internal links, 404/API headers, mobile-first HTML equivalence, and the 10-question raw-HTML AI retrieval test suite.
- **`scripts/submit-indexnow.mjs` (`pnpm run indexnow`):** IndexNow submission script supporting `--dry-run` and key-file verification before posting to `https://api.indexnow.org/indexnow`.

---

## 2. Files Added & Modified

- **Added:**
  - `src/lib/seo.ts`
  - `src/components/JsonLd.tsx`
  - `src/app/robots.ts`
  - `src/app/sitemap.ts`
  - `src/app/llms.txt/route.ts`
  - `src/app/opengraph-image.png`, `src/app/twitter-image.png`, `public/assets/brand/og-cover.png`
  - `scripts/validate-seo.mjs`
  - `scripts/submit-indexnow.mjs`
  - `public/bce09c4e86f3444cef1f0861e9c97ad5.txt` (IndexNow verification key)
  - `seo-audit.md`, `seo-implementation.md`, `seo-validation.md`, `seo-monitoring.md`
- **Modified:**
  - `next.config.ts`, `.env.example`, `package.json`
  - `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/about/page.tsx`, `src/app/developer/page.tsx`, `src/app/developer/[slug]/page.tsx`, `src/app/creative/page.tsx`, `src/app/creative/[slug]/page.tsx`, `src/app/contact/page.tsx`, `src/app/resume/page.tsx`
  - `src/components/creative/CreativeExperience.tsx`
  - `src/app/api/contact/route.ts`
