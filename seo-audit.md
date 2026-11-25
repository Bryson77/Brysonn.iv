# Baseline Technical SEO & AI Discoverability Audit

**Audit Date:** 2026-11-25  
**Target Production Domain:** `https://brysonmabilo.site`  
**Repository:** `C:\Users\thori\Documents\GitHub\brysonn.iv` (`main` branch, base commit `8cc01f3`)  
**Status:** Pre-implementation baseline measured directly against the repository, DNS, live domain probes, and local SSR output (`http://localhost:3000`).

---

## 1. Architecture & Stack Baseline

| Component | Baseline State | Notes |
|---|---|---|
| Framework | Next.js `16.4.6` (App Router, Turbopack) | React `19.3.1`, TypeScript `7.0.2` |
| Styling & Motion | Tailwind CSS `4.3.5`, GSAP `3.15.1`, Lenis `1.3.27` | No Framer Motion dependency; GSAP respects `prefers-reduced-motion` |
| Rendering | Server Components + SSR HTML with `"use client"` experience wrappers | Meaningful text renders into initial HTML on all routes except client-only dynamic toggles |
| Media Hosting | Cloudflare R2 (`NEXT_PUBLIC_R2_PUBLIC_URL` configured in `.env`) | Local `/assets/...` fallback in `src/lib/media.ts`; `images.unoptimized: true` in `next.config.ts` |
| Fonts | `next/font/google`: `DM_Serif_Display`, `Geist`, `Syne`, `Geist_Mono` | Self-hosted via Next.js font optimization with CSS variables |
| Contact & Email | `POST /api/contact` via Resend API (`RESEND_API_KEY`) | Recipient `bryson@brysonmabilo.site`; Cloudflare Email Routing MX records active |

---

## 2. Production Domain & DNS Baseline

Probed via `Resolve-DnsName` and `Invoke-WebRequest` on 2026-11-25:

- **Nameservers (`brysonmabilo.site`):** `dom.ns.cloudflare.com`, `rihana.ns.cloudflare.com`
- **MX Records:** `route1.mx.cloudflare.net`, `route2.mx.cloudflare.net`, `route3.mx.cloudflare.net`
- **TXT Records:**
  - `v=spf1 include:_spf.mx.cloudflare.net ~all`
  - `google-site-verification=q3Npsc04C_qf7rbjvoZVWMDtMRAKwlzqpBnqRaq8uc4` (Google Search Console DNS verification TXT record is already published)
- **A / AAAA / CNAME Records (`brysonmabilo.site` and `www.brysonmabilo.site`):** **None present.**
- **Live HTTP/HTTPS Probes:**
  - `https://brysonmabilo.site` -> DNS resolution error (`The remote name could not be resolved: 'brysonmabilo.site'`)
  - `https://www.brysonmabilo.site` -> DNS resolution error
  - `https://brysonmabilo.vercel.app` and `https://brysonn.vercel.app` -> `HTTP 404` (`DEPLOYMENT_NOT_FOUND`)

**Critical Finding:** The site is not yet live at `brysonmabilo.site`. DNS `A`/`CNAME` records pointing the apex and `www` subdomain to the hosting deployment (e.g., Cloudflare Workers/Pages or Vercel) must be connected before live Google Search Console URL Inspection, Googlebot crawling, or IndexNow submission can complete.

---

## 3. Route Inventory & Baseline SSR Probe

Measured against local Next.js server (`http://localhost:3000`):

| Route | HTTP | HTML Bytes | Title | H1 | Canonical | OG Tags | JSON-LD |
|---|---:|---:|---|---|---|---|---|
| `/` | 200 | 52,248 | `Bryson Mabilo \| Founder & Software Developer` | `Bryson Mabilo` | None | 0 | 0 |
| `/about` | 200 | 59,629 | `About \| Bryson Mabilo` | `Founder & Software Developer` | None | 0 | 0 |
| `/developer` | 200 | 107,192 | `Developer Portfolio \| Bryson Mabilo` | `Bryson Mabilo` | None | 0 | 0 |
| `/developer/cohryn` | 200 | 56,413 | `Cohryn \| Project \| Bryson Mabilo` | `Cohryn` | None | 0 | 0 |
| `/developer/hooked-by-mel` | 200 | 51,504 | `Hooked by Mel \| Project \| Bryson Mabilo` | `Hooked by Mel` | None | 0 | 0 |
| `/developer/estavo` | 200 | 52,195 | `Estavo \| Project \| Bryson Mabilo` | `Estavo` | None | 0 | 0 |
| `/developer/saktus` | 200 | 49,165 | `Saktus \| Project \| Bryson Mabilo` | `Saktus` | None | 0 | 0 |
| `/creative` | 200 | 79,851 | `Creative Studio \| Bryson Mabilo` | `Bryson Studio` | None | 0 | 0 |
| `/creative/[slug]` (×4) | 200 | - | `<title> — Creative \| Bryson Mabilo` | `<project.title>` | None | 0 | 0 |
| `/contact` | 200 | 45,008 | `Contact \| Bryson Mabilo` | `Let's Work Together` | None | 0 | 0 |
| `/resume` | 200 | 39,130 | `Resume \| Bryson Mabilo` | `Bryson Mabilo` | None | 0 | 0 |
| `/robots.txt` | **404** | - | Missing | - | - | - | - |
| `/sitemap.xml` | **404** | - | Missing | - | - | - | - |
| `/llms.txt` | **404** | - | Missing | - | - | - | - |

Private / Non-Indexable Routes:
- `POST /api/contact` (form handler, no `X-Robots-Tag: noindex` header configured)

---

## 4. Identified Technical & SEO Gaps

1. **Missing Crawl Foundations:** No `/robots.txt`, no `/sitemap.xml`, and no `/llms.txt`.
2. **Missing Canonicalization & Domain Anchor:** `src/app/layout.tsx` lacks `metadataBase`, `alternates.canonical`, and `robots` directives. Parameterized URLs such as `/contact?category=dj-booking` have no canonical tag consolidating to `/contact`.
3. **Missing Social & Rich Share Metadata:** Zero Open Graph (`og:*`), Twitter card, or `1200×630` social share image assets across all pages.
4. **Zero Structured Data (JSON-LD):** No `Person`, `ProfilePage`, `WebSite`, `WebPage`, `SoftwareApplication`, `CreativeWork`, or `BreadcrumbList` schema anywhere in the app.
5. **Orphaned Creative Case Studies:** The 4 static routes under `/creative/[slug]` (`visual-identity-systems`, `editorial-print-posters`, `motion-digital-direction`, `visual-storytelling-campaigns`) have no incoming links from `/creative` or any other public page, making them unreachable to crawlers without a sitemap or added links.
6. **AI Crawler & Training Policy Undefined:** No explicit crawler directives for `OAI-SearchBot`, `Claude-SearchBot`, `PerplexityBot`, `Claude-User`, `GPTBot`, `ClaudeBot`, or `Google-Extended`.
7. **HTTP Security & Indexing Headers:** `next.config.ts` lacks `trailingSlash: false`, security headers (`X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`), and `X-Robots-Tag: noindex, nofollow` on `/api/*`.
8. **IndexNow Not Configured:** No IndexNow verification key or submission script exists for Bing/Copilot notification.
9. **Factual Alignment Note (`README.md` vs `src/data/portfolio.ts`):** `README.md` contains legacy copy (`Certified AWS Cloud Practitioner`, `Growtech Collective`), whereas `src/data/portfolio.ts` accurately reflects current verified status (`AWS Academy Graduate: Cloud Foundations`, working towards `AWS Certified Cloud Practitioner`, and live projects Cohryn, Hooked by Mel, Estavo, Saktus, Neudanii). All public website metadata and structured data must source strictly from verified `src/data/portfolio.ts` facts.
