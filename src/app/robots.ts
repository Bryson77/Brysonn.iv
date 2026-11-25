import type { MetadataRoute } from "next";
import { ALLOW_AI_TRAINING_CRAWLERS, SITE_URL } from "@/lib/seo";

/**
 * Robots policy following RFC 9309, Google Search, OpenAI, Anthropic, and Perplexity specs.
 * Search discovery and user-retrieval crawlers are explicitly permitted on all public pages.
 * Model-training crawlers (GPTBot, ClaudeBot, Google-Extended) are governed separately via
 * ALLOW_AI_TRAINING_CRAWLERS so owner preferences are never silently changed.
 */
export default function robots(): MetadataRoute.Robots {
  const trainingCrawlerRules: MetadataRoute.Robots["rules"] =
    ALLOW_AI_TRAINING_CRAWLERS
      ? [
          {
            userAgent: ["GPTBot", "ClaudeBot", "Google-Extended"],
            allow: "/",
            disallow: ["/api/"],
          },
        ]
      : [
          {
            userAgent: ["GPTBot", "ClaudeBot", "Google-Extended"],
            disallow: "/",
          },
        ];

  return {
    rules: [
      {
        userAgent: [
          "Googlebot",
          "Bingbot",
          "Applebot",
          "OAI-SearchBot",
          "ChatGPT-User",
          "Claude-SearchBot",
          "Claude-User",
          "PerplexityBot",
          "Perplexity-User",
        ],
        allow: "/",
        disallow: ["/api/"],
      },
      ...trainingCrawlerRules,
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
