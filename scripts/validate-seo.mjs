import fs from "node:fs";
import path from "node:path";

const ORIGIN = (() => {
  const idx = process.argv.indexOf("--url");
  if (idx !== -1 && process.argv[idx + 1]) {
    return process.argv[idx + 1].replace(/\/+$/, "");
  }
  return "http://localhost:3000";
})();

const CANONICAL_ORIGIN = "https://brysonmabilo.site";

const EXPECTED_PUBLIC_PATHS = [
  "/",
  "/about",
  "/developer",
  "/developer/cohryn",
  "/developer/hooked-by-mel",
  "/developer/estavo",
  "/developer/saktus",
  "/developer/neudanii",
  "/creative",
  "/creative/visual-identity-systems",
  "/creative/editorial-print-posters",
  "/creative/motion-digital-direction",
  "/creative/visual-storytelling-campaigns",
  "/contact",
  "/resume",
];

const failures = [];
const passes = [];

function pass(msg) {
  passes.push(msg);
  console.log(`PASS: ${msg}`);
}

function fail(msg) {
  failures.push(msg);
  console.error(`FAIL: ${msg}`);
}

function stripTags(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&#x27;|&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/\s+/g, " ")
    .trim();
}

function matchMeta(html, attrName, attrVal) {
  const re1 = new RegExp(
    `<meta[^>]+${attrName}=["']${attrVal}["'][^>]+content=["']([^"']*)["']`,
    "i"
  );
  const re2 = new RegExp(
    `<meta[^>]+content=["']([^"']*)["'][^>]+${attrName}=["']${attrVal}["']`,
    "i"
  );
  return html.match(re1)?.[1] ?? html.match(re2)?.[1] ?? null;
}

async function fetchText(p, headers = {}) {
  const res = await fetch(`${ORIGIN}${p}`, {
    redirect: "manual",
    headers,
  });
  const text = await res.text();
  return { status: res.status, headers: res.headers, text };
}

async function main() {
  console.log(`Running SEO & AI Discoverability validation against ${ORIGIN}\n`);

  // 1. robots.txt
  const robots = await fetchText("/robots.txt");
  if (robots.status === 200) pass("/robots.txt returns HTTP 200");
  else fail(`/robots.txt returned HTTP ${robots.status}`);

  for (const token of [
    "Googlebot",
    "Bingbot",
    "OAI-SearchBot",
    "Claude-SearchBot",
    "Claude-User",
    "PerplexityBot",
    "Perplexity-User",
    "ChatGPT-User",
    `Sitemap: ${CANONICAL_ORIGIN}/sitemap.xml`,
  ]) {
    if (robots.text.includes(token)) pass(`robots.txt includes ${token}`);
    else fail(`robots.txt missing ${token}`);
  }

  if (!/^Host:/im.test(robots.text)) {
    pass("robots.txt omits non-standard Host directive");
  } else {
    fail("robots.txt still contains non-standard Host directive");
  }

  // 2. sitemap.xml
  const sitemap = await fetchText("/sitemap.xml");
  if (sitemap.status === 200) pass("/sitemap.xml returns HTTP 200");
  else fail(`/sitemap.xml returned HTTP ${sitemap.status}`);

  const locs = [...sitemap.text.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
  const uniqueLocs = new Set(locs);
  if (locs.length === uniqueLocs.size && locs.length >= EXPECTED_PUBLIC_PATHS.length) {
    pass(`/sitemap.xml has ${locs.length} unique canonical URLs`);
  } else {
    fail(`/sitemap.xml URL count/uniqueness issue (total=${locs.length}, unique=${uniqueLocs.size})`);
  }

  for (const p of EXPECTED_PUBLIC_PATHS) {
    const expected = p === "/" ? CANONICAL_ORIGIN : `${CANONICAL_ORIGIN}${p}`;
    if (uniqueLocs.has(expected)) pass(`sitemap.xml contains ${expected}`);
    else fail(`sitemap.xml missing ${expected}`);
  }

  if (!sitemap.text.includes("/api/") && (sitemap.text.match(/<lastmod>/g)?.length ?? 0) === locs.length) {
    pass("sitemap.xml has accurate <lastmod> per entry and excludes /api/");
  } else {
    fail("sitemap.xml <lastmod> count mismatch or contains /api/");
  }

  const urlBlocks = [...sitemap.text.matchAll(/<url>[\s\S]*?<\/url>/g)].map((m) => m[0]);
  const duplicateImageUrls = urlBlocks.filter((block) => {
    const imgs = [...block.matchAll(/<image:loc>(.*?)<\/image:loc>/g)].map((m) => m[1]);
    return imgs.length !== new Set(imgs).size;
  });
  if (duplicateImageUrls.length === 0) {
    pass("sitemap.xml has zero duplicate <image:loc> per URL");
  } else {
    fail(`sitemap.xml has duplicate <image:loc> in ${duplicateImageUrls.length} URL block(s)`);
  }

  // 3. llms.txt
  const llms = await fetchText("/llms.txt");
  if (llms.status === 200 && (llms.headers.get("content-type") || "").includes("text/markdown")) {
    pass("/llms.txt returns HTTP 200 text/markdown");
  } else {
    fail(`/llms.txt status=${llms.status} content-type=${llms.headers.get("content-type")}`);
  }

  for (const term of ["Bryson Mabilo", "Cohryn", "Hooked by Mel", "Estavo", "Saktus", "Neudanii", CANONICAL_ORIGIN]) {
    if (llms.text.includes(term)) pass(`llms.txt contains ${term}`);
    else fail(`llms.txt missing ${term}`);
  }

  // 4. Icons and OG/Twitter Images
  for (const imgPath of ["/opengraph-image.png", "/twitter-image.png", "/icon.png", "/apple-icon.png"]) {
    const res = await fetch(`${ORIGIN}${imgPath}`);
    const ct = res.headers.get("content-type") || "";
    if (res.status === 200 && ct.startsWith("image/")) {
      pass(`${imgPath} returns HTTP 200 (${ct})`);
    } else {
      fail(`${imgPath} failed: HTTP ${res.status} (${ct})`);
    }
  }

  // 5. All public pages: Metadata, Canonical, OG, Semantic HTML, JSON-LD, Links
  const titles = new Map();
  const descriptions = new Map();
  const pageHtmlMap = new Map();
  const internalLinks = new Set();

  for (const p of EXPECTED_PUBLIC_PATHS) {
    const { status, headers, text } = await fetchText(p);
    pageHtmlMap.set(p, text);

    if (status === 200) pass(`GET ${p} -> HTTP 200`);
    else {
      fail(`GET ${p} -> HTTP ${status}`);
      continue;
    }

    // Security headers
    if (headers.get("x-content-type-options") === "nosniff") {
      pass(`${p} includes X-Content-Type-Options: nosniff`);
    } else {
      fail(`${p} missing X-Content-Type-Options: nosniff`);
    }

    const title = text.match(/<title[^>]*>(.*?)<\/title>/is)?.[1]?.trim() || "";
    if (title.length >= 10) {
      if (titles.has(title)) fail(`Duplicate title "${title}" on ${p} and ${titles.get(title)}`);
      else titles.set(title, p);
    } else {
      fail(`Missing/short <title> on ${p}`);
    }

    const desc = matchMeta(text, "name", "description") || "";
    if (desc.length >= 40) {
      if (descriptions.has(desc)) fail(`Duplicate description on ${p} and ${descriptions.get(desc)}`);
      else descriptions.set(desc, p);
    } else {
      fail(`Missing/short meta description on ${p}`);
    }

    const expectedCanon = p === "/" ? CANONICAL_ORIGIN : `${CANONICAL_ORIGIN}${p}`;
    const canonMatch = text.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)["']/i)?.[1]
      || text.match(/<link[^>]+href=["']([^"']+)["'][^>]+rel=["']canonical["']/i)?.[1];
    if (canonMatch === expectedCanon) {
      pass(`${p} canonical matches ${expectedCanon}`);
    } else {
      fail(`${p} canonical mismatch: got "${canonMatch}", expected "${expectedCanon}"`);
    }

    const robotsMeta = matchMeta(text, "name", "robots") || "";
    if (robotsMeta.toLowerCase().includes("noindex")) {
      fail(`${p} unexpectedly contains noindex`);
    }

    const ogTitle = matchMeta(text, "property", "og:title");
    const ogDesc = matchMeta(text, "property", "og:description");
    const ogUrl = matchMeta(text, "property", "og:url");
    const ogImage = matchMeta(text, "property", "og:image");
    const twCard = matchMeta(text, "name", "twitter:card");
    if (ogTitle && ogDesc && ogUrl === expectedCanon && ogImage && twCard === "summary_large_image") {
      pass(`${p} has complete Open Graph and Twitter metadata`);
    } else {
      fail(`${p} incomplete OG/Twitter metadata (ogTitle=${Boolean(ogTitle)}, ogUrl=${ogUrl}, ogImage=${Boolean(ogImage)}, twCard=${twCard})`);
    }

    const h1Count = (text.match(/<h1[\s>]/gi) || []).length;
    if (h1Count === 1) pass(`${p} has exactly 1 <h1>`);
    else fail(`${p} has ${h1Count} <h1> elements`);

    const hasMain = /<main[\s>]/i.test(text);
    const hasNav = /<nav[\s>]/i.test(text);
    const hasFooter = /<footer[\s>]/i.test(text);
    if (hasMain && hasNav && hasFooter) {
      pass(`${p} has semantic <main>, <nav>, and <footer>`);
    } else {
      fail(`${p} missing semantic landmarks (main=${hasMain}, nav=${hasNav}, footer=${hasFooter})`);
    }

    // JSON-LD parsing & hygiene
    const ldScripts = [...text.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
    if (ldScripts.length >= 1) {
      let valid = true;
      for (const s of ldScripts) {
        try {
          const parsed = JSON.parse(s[1]);
          if (parsed["@context"] !== "https://schema.org") valid = false;
          if (JSON.stringify(parsed).includes("aggregateRating")) {
            fail(`${p} JSON-LD contains forbidden aggregateRating`);
            valid = false;
          }
        } catch {
          valid = false;
        }
      }
      if (valid) pass(`${p} has valid Schema.org JSON-LD`);
      else fail(`${p} has invalid JSON-LD`);
    } else {
      fail(`${p} missing JSON-LD`);
    }

    // Check internal links & img alt attributes
    for (const m of text.matchAll(/<a[^>]+href=["'](\/[^"'#?]*)(?:[?#][^"']*)?["']/gi)) {
      const target = m[1] || "/";
      internalLinks.add(target);
    }

    for (const imgTag of text.matchAll(/<img\b[^>]*>/gi)) {
      if (!/\balt=["'][^"']*["']/i.test(imgTag[0])) {
        fail(`${p} contains <img> missing alt attribute: ${imgTag[0].slice(0, 80)}`);
      }
    }

    const plain = stripTags(text);
    if (plain.includes("\u2014")) {
      fail(`${p} rendered text contains an em dash`);
    }
  }

  // Query parameter canonical check
  const contactFiltered = await fetchText("/contact?category=dj-booking");
  const contactCanon = contactFiltered.text.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)["']/i)?.[1];
  if (contactFiltered.status === 200 && contactCanon === `${CANONICAL_ORIGIN}/contact`) {
    pass("/contact?category=dj-booking canonicalizes cleanly to /contact");
  } else {
    fail(`/contact?category=dj-booking canonical=${contactCanon}`);
  }

  // Verify every discovered internal link returns HTTP 200 or exists in public/
  for (const linkPath of internalLinks) {
    if (linkPath.startsWith("/_next")) continue;
    const diskAsset = path.resolve(process.cwd(), "public", linkPath.replace(/^\//, ""));
    if (fs.existsSync(diskAsset)) {
      pass(`Internal asset link exists on disk: ${linkPath}`);
      continue;
    }
    const r = await fetchText(linkPath);
    if (r.status === 200) pass(`Internal link HTTP 200: ${linkPath}`);
    else fail(`Broken internal link ${linkPath} -> HTTP ${r.status}`);
  }

  // Verify 404 handling
  const nf = await fetchText("/nonexistent-seo-check-404");
  if (nf.status === 404) pass("Unknown route returns HTTP 404");
  else fail(`Unknown route returned HTTP ${nf.status} instead of 404`);

  // Verify API X-Robots-Tag
  const apiRes = await fetch(`${ORIGIN}/api/contact`, { method: "GET" });
  if ((apiRes.headers.get("x-robots-tag") || "").includes("noindex")) {
    pass("/api/contact includes X-Robots-Tag: noindex");
  } else {
    fail(`/api/contact missing X-Robots-Tag noindex (got ${apiRes.headers.get("x-robots-tag")})`);
  }

  // 6. Mobile-first HTML equivalence (Desktop UA vs Mobile Googlebot UA)
  const mobileUa = "Mozilla/5.0 (Linux; Android 6.0.1; Nexus 5X Build/MMB29P) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Mobile Safari/537.36 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)";
  for (const p of ["/", "/about", "/developer", "/developer/cohryn"]) {
    const mobile = await fetchText(p, { "User-Agent": mobileUa });
    const desktopText = stripTags(pageHtmlMap.get(p) || "");
    const mobileText = stripTags(mobile.text);
    if (mobile.status === 200 && desktopText === mobileText) {
      pass(`Mobile-first HTML equivalence verified on ${p}`);
    } else {
      fail(`Mobile-first HTML mismatch on ${p} (status=${mobile.status})`);
    }
  }

  // 7. AI Retrieval Test Suite (10 Questions against raw SSR HTML, zero JS)
  const retrievalTests = [
    {
      q: "1. Who is Bryson Mabilo?",
      path: "/about",
      patterns: [/Bryson Mabilo/i, /founder/i, /South Africa/i],
    },
    {
      q: "2. What does Bryson Mabilo do?",
      path: "/",
      patterns: [/computer science student/i, /agentic-driven/i, /Creative Studio/i],
    },
    {
      q: "3. What technologies does Bryson work with?",
      path: "/developer",
      patterns: [/TypeScript/i, /Next\.js/i, /PostgreSQL/i, /Supabase/i, /Cloudflare/i, /AWS/i, /ESP32/i, /Mini Electronics/i],
    },
    {
      q: "4. What cloud computing experience does Bryson have?",
      path: "/about",
      patterns: [/AWS Academy Graduate/i, /Cloud Foundations/i, /Cloudflare/i, /AWS Student Builder Group/i],
    },
    {
      q: "5. What is Cohryn?",
      path: "/developer/cohryn",
      patterns: [/multi-tenant e-commerce platform/i, /South African retail/i, /Yoco/i],
    },
    {
      q: "6. What is Estavo?",
      path: "/developer/estavo",
      patterns: [/residential estate/i, /multi-tenant/i, /levies/i, /visitor management/i],
    },
    {
      q: "7. What is Saktus?",
      path: "/developer/saktus",
      patterns: [/study platform/i, /40 active students/i, /flashcards/i],
    },
    {
      q: "8. What projects has Bryson Mabilo built?",
      path: "/developer",
      patterns: [/Cohryn/i, /Hooked by Mel/i, /Estavo/i, /Saktus/i, /Neudanii/i],
    },
    {
      q: "9. What is Bryson's role in each project?",
      path: "/developer/cohryn",
      patterns: [/Founder & Lead Developer/i, /Cohryn/i],
    },
    {
      q: "10. Where can someone view Bryson Mabilo's portfolio?",
      path: "/",
      checkRawHtml: true,
      patterns: [/Developer Portfolio/i, /Creative Studio/i, /https:\/\/github\.com\/bryson77/i],
    },
  ];

  console.log("\n=== AI RETRIEVAL TEST SUITE (RAW SSR HTML, ZERO JS) ===");
  for (const t of retrievalTests) {
    const rawHtml = pageHtmlMap.get(t.path) || "";
    const target = t.checkRawHtml ? rawHtml : stripTags(rawHtml);
    const ok = t.patterns.every((re) => re.test(target));
    if (ok) pass(`${t.q} -> extractable from ${t.path}`);
    else fail(`${t.q} -> missing expected tokens in ${t.path}`);
  }

  console.log(`\nSummary: ${passes.length} passed, ${failures.length} failed.`);
  if (failures.length > 0) process.exit(1);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
