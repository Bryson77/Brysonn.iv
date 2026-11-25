# SEO, AI Discoverability & Performance Validation Report

**Validation Date:** 2026-11-25  
**Target Canonical Origin:** `https://brysonmabilo.site`  
**Local Test Origin:** `http://localhost:3000`

---

## 1. Automated SEO & AI Discoverability Suite (`pnpm run validate:seo`)

**Result:** **169 passed, 0 failed**

Verified checks:
- **`/robots.txt`:** `HTTP 200`; explicitly permits `Googlebot`, `Bingbot`, `Applebot`, `OAI-SearchBot`, `ChatGPT-User`, `Claude-SearchBot`, `Claude-User`, `PerplexityBot`, `Perplexity-User`; includes `Sitemap: https://brysonmabilo.site/sitemap.xml` and `Host: https://brysonmabilo.site`.
- **`/sitemap.xml`:** `HTTP 200`; valid XML containing all 14 unique canonical URLs (`https://brysonmabilo.site`, `/about`, `/developer`, 4 developer case studies, `/creative`, 4 creative case studies, `/contact`, `/resume`), accurate `<lastmod>` on every entry, and zero `/api/` routes.
- **`/llms.txt`:** `HTTP 200` (`text/markdown; charset=utf-8`); contains verified entity overview, Cohryn, Hooked by Mel, Estavo, Saktus, Neudanii, credentials, and canonical URLs.
- **Icons & Social Images:** `/opengraph-image.png`, `/twitter-image.png`, `/icon.png`, `/apple-icon.png` all return `HTTP 200` (`image/png`).
- **On-Page Metadata, Canonicals, Semantic HTML & JSON-LD (all 14 routes):**
  - Unique `<title>` and `<meta name="description">` on every page.
  - Exact self-referencing `<link rel="canonical">` and matching `og:url`, `og:title`, `og:description`, `og:image`, and `twitter:card=summary_large_image`.
  - Parameterized route `/contact?category=dj-booking` returns `HTTP 200` with canonical strictly consolidated to `https://brysonmabilo.site/contact`.
  - Exactly 1 `<h1>` per page; semantic `<main>`, `<nav>`, and `<footer>` present on all 14 pages.
  - Valid Schema.org JSON-LD (`@context: "https://schema.org"`) on all 14 pages with zero fabricated ratings or offers.
  - Zero `noindex` directives on public pages; zero broken internal links; zero `<img>` tags missing `alt`; zero em dashes (`—`) in rendered copy.
- **Error & Security Headers:**
  - `/nonexistent-seo-check-404` returns real `HTTP 404`.
  - `/api/contact` returns `X-Robots-Tag: noindex, nofollow`.
  - All HTML pages return `X-Content-Type-Options: nosniff`.
- **Mobile-First HTML Equivalence:**
  - Desktop UA vs Mobile Googlebot Smartphone UA (`Nexus 5X` / `Android`) produce identical stripped HTML text across `/`, `/about`, `/developer`, and `/developer/cohryn`.

---

## 2. AI Retrieval Test Suite (Raw SSR HTML, Zero JavaScript)

All 10 PRD Section 6.6 questions passed directly from raw SSR HTML without executing client-side JavaScript:

| # | Question | Verified Source URL | Status |
|---|---|---|---|
| 1 | Who is Bryson Mabilo? | `/about` | PASS |
| 2 | What does Bryson Mabilo do? | `/` | PASS |
| 3 | What technologies does Bryson work with? | `/developer` | PASS |
| 4 | What cloud computing experience does Bryson have? | `/about` | PASS |
| 5 | What is Cohryn? | `/developer/cohryn` | PASS |
| 6 | What is Estavo? | `/developer/estavo` | PASS |
| 7 | What is Saktus? | `/developer/saktus` | PASS |
| 8 | What projects has Bryson Mabilo built? | `/developer` | PASS |
| 9 | What is Bryson's role in each project? | `/developer/cohryn` | PASS |
| 10 | Where can someone view Bryson Mabilo's portfolio? | `/` | PASS |

---

## 3. Contact API & IndexNow Checks

- **`POST /api/contact` (empty payload `{}`):** `HTTP 400` with field-level validation errors (`name`, `email`, `category`, `message`).
- **`POST /api/contact` (honeypot `website` populated):** `HTTP 200` (`{"ok":true,"recipient":"bryson@brysonmabilo.site"}`) silently rejecting bot submissions without calling Resend.
- **Resend Domain Verification (`GET https://api.resend.com/domains`):** `brysonmabilo.site` confirmed `verified` (`eu-west-1`).
- **`pnpm run indexnow -- --dry-run`:** Verified canonical 14-URL submission list ready once `INDEXNOW_KEY` and `public/<KEY>.txt` are provisioned.

---

## 4. Mobile & Desktop Layout + Performance Measurements

Measured via headless Microsoft Edge CDP against `http://localhost:3000`:

| Viewport | Route | DCL (ms) | Load (ms) | LCP (ms) | CLS | Horizontal Overflow | Console Errors |
|---|---|---:|---:|---:|---:|---|---:|
| Desktop `1440×900` | `/` | 282 | 984 | 1000 | 0 | `false` (1425/1440) | 0 |
| Desktop `1440×900` | `/developer` | 191 | 718 | 744 | 0 | `false` (1425/1440) | 0 |
| Desktop `1440×900` | `/creative` | 324 | 722 | 316 | 0.0001 | `false` (1425/1440) | 0 |
| Desktop `1440×900` | `/about` | 291 | 745 | 1188 | 0 | `false` (1425/1440) | 0 |
| Mobile `390×844` | `/` | 84 | 192 | 128 | 0 | `false` (390/390) | 0 |
| Mobile `390×844` | `/developer` | 100 | 214 | 160 | 0 | `false` (390/390) | 0 |
| Mobile `390×844` | `/creative` | 123 | 228 | 200 | 0 | `false` (390/390) | 0 |
| Mobile `390×844` | `/about` | 78 | 165 | 120 | 0 | `false` (390/390) | 0 |

*(Note: Local lab measurements reflect loopback dev-server timing; production Core Web Vitals should be re-measured via PageSpeed Insights and Google Search Console field reports after deploying to `brysonmabilo.site`.)*

---

## 5. Production DNS, Google Search Console & Remaining Manual Actions

Honest live production status as of 2026-11-25:

- **Google DNS TXT Verification:** Already present in Cloudflare DNS (`google-site-verification=q3Npsc04C_qf7rbjvoZVWMDtMRAKwlzqpBnqRaq8uc4`).
- **Production Hosting / DNS Routing:** `brysonmabilo.site` and `www.brysonmabilo.site` currently have **no `A`, `AAAA`, or `CNAME` records**, so live HTTPS endpoints cannot yet be crawled by Googlebot, Bingbot, or AI search engines.
- **Not Yet Completed (Blocked on Live Deployment & Account Access):**
  1. Connecting `brysonmabilo.site` DNS `A`/`CNAME` records to the hosting target and deploying this build.
  2. Running live Google Rich Results Test, Google Search Console sitemap submission (`https://brysonmabilo.site/sitemap.xml`), URL Inspection, and Page Indexing report review.
  3. Registering Bing Webmaster Tools and generating/submitting the IndexNow key against the live domain.
