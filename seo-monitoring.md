# Ongoing SEO, Indexing & AI Discoverability Monitoring Guide

**Target Production Domain:** `https://brysonmabilo.site`

---

## 1. Go-Live Setup Checklist (Required Once Deployed)

### A. Cloudflare DNS & Redirect Canonicalization
1. Deploy this Next.js repository to your hosting provider (Vercel or Cloudflare Workers via OpenNext) with all `.env` variables configured (`NEXT_PUBLIC_SITE_URL=https://brysonmabilo.site`, `NEXT_PUBLIC_R2_PUBLIC_URL`, `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`).
2. In Cloudflare DNS for `brysonmabilo.site`:
   - Add the hosting provider's `A` or `CNAME` record for `@` (`brysonmabilo.site`) and `www`.
   - Configure a Cloudflare Redirect Rule redirecting `https://www.brysonmabilo.site/*` -> `https://brysonmabilo.site/$1` with HTTP `301` (Permanent), and enable **Always Use HTTPS**.
   - Keep the existing `google-site-verification` TXT record intact.
3. Verify Cloudflare Bot / WAF rules do **not** challenge or block verified `Googlebot`, `Bingbot`, `OAI-SearchBot`, `Claude-SearchBot`, `PerplexityBot`, `Claude-User`, or `Perplexity-User` requests (confirm `HTTP 200` via `pnpm run validate:seo -- --url https://brysonmabilo.site`).

### B. Google Search Console
1. Open [Google Search Console](https://search.google.com/search-console) and verify the `brysonmabilo.site` Domain property (the DNS TXT record `google-site-verification=q3Npsc04C_qf7rbjvoZVWMDtMRAKwlzqpBnqRaq8uc4` is already published).
2. Submit `https://brysonmabilo.site/sitemap.xml` under **Indexing -> Sitemaps**.
3. Run **URL Inspection** on priority URLs (`/`, `/about`, `/developer`, `/developer/cohryn`, `/developer/estavo`, `/developer/saktus`, `/developer/hooked-by-mel`, `/creative`) to verify Googlebot fetch, `HTTP 200`, rendered HTML, and canonical agreement. Request indexing once for newly published URLs.
4. Confirm zero Security Issues or Manual Actions.

### C. Bing Webmaster Tools & IndexNow
1. Register `https://brysonmabilo.site` in [Bing Webmaster Tools](https://www.bing.com/webmasters/) (import from Google Search Console or set `BING_SITE_VERIFICATION` in `.env`).
2. Submit `https://brysonmabilo.site/sitemap.xml`.
3. Provision IndexNow:
   - Generate a 32-character hex key (e.g., `node -e "console.log(crypto.randomBytes(16).toString('hex'))"`).
   - Save that exact key string inside `public/<KEY>.txt` and set `INDEXNOW_KEY=<KEY>` in `.env`.
   - Deploy, then run `pnpm run indexnow` after publishing or materially updating pages.

---

## 2. Content Publishing & Maintenance Workflow

Whenever a project, credential, or page is added, materially updated, or removed:
1. Update `src/data/portfolio.ts` (single source of truth for pages, JSON-LD, sitemap, and `/llms.txt`).
2. Bump only the corresponding date in `CONTENT_LAST_MODIFIED` in `src/lib/seo.ts`.
3. Run `pnpm typecheck && pnpm build` and `pnpm run validate:seo` locally.
4. Deploy to production, then run `pnpm run validate:seo -- --url https://brysonmabilo.site` and `pnpm run indexnow`.

---

## 3. Monthly Monitoring Checklist

- [ ] **Google Search Console -> Page Indexing:** Check for `Discovered - currently not indexed`, `Crawled - currently not indexed`, `Duplicate without user-selected canonical`, `404`, or `5xx` issues.
- [ ] **Google Search Console -> Search Performance:** Review impressions, clicks, CTR, and average position for branded queries (`Bryson Mabilo`, `Bryson Mabilo developer`, `Cohryn`, `Estavo`, `Saktus`).
- [ ] **Core Web Vitals & PageSpeed Insights:** Confirm field/lab LCP (`<= 2.5s`), INP (`<= 200ms`), and CLS (`<= 0.1`) on mobile and desktop.
- [ ] **Bing Webmaster Tools:** Review crawl stats, IndexNow submission history, and indexed URL count.
- [ ] **Live Crawl & AI Retrieval Check:** Run `pnpm run validate:seo -- --url https://brysonmabilo.site` and spot-check retrieval in ChatGPT Search, Perplexity, and Claude.
- [ ] **Cloudflare Security & Bot Logs:** Confirm legitimate search and AI discovery bots receive `HTTP 200` without WAF challenge interference, while `/api/contact` remains `noindex` and protected.
