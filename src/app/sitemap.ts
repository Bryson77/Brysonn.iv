import type { MetadataRoute } from "next";
import { CREATIVE_PROJECTS, DEV_PRODUCTS } from "@/data/portfolio";
import {
  CONTENT_LAST_MODIFIED,
  absoluteAssetUrl,
  canonicalUrl,
} from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: canonicalUrl("/"),
      lastModified: CONTENT_LAST_MODIFIED.home,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: canonicalUrl("/developer"),
      lastModified: CONTENT_LAST_MODIFIED.developer,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: canonicalUrl("/about"),
      lastModified: CONTENT_LAST_MODIFIED.about,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: canonicalUrl("/creative"),
      lastModified: CONTENT_LAST_MODIFIED.creative,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: canonicalUrl("/contact"),
      lastModified: CONTENT_LAST_MODIFIED.contact,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: canonicalUrl("/resume"),
      lastModified: CONTENT_LAST_MODIFIED.resume,
      changeFrequency: "monthly",
      priority: 0.75,
    },
  ];

  const developerProjectPages: MetadataRoute.Sitemap = DEV_PRODUCTS.map(
    (product) => {
      const images = [
        ...new Set(
          product.screens
            .map((screen) => screen.slot.src)
            .filter((src): src is string => Boolean(src))
            .map((src) => absoluteAssetUrl(src))
        ),
      ];

      return {
        url: canonicalUrl(`/developer/${product.slug}`),
        lastModified: CONTENT_LAST_MODIFIED.developerProject,
        changeFrequency: "monthly",
        priority: 0.85,
        ...(images.length ? { images } : {}),
      };
    }
  );

  const creativeProjectPages: MetadataRoute.Sitemap = CREATIVE_PROJECTS.map(
    (project) => {
      const images = [
        ...new Set(
          [
            project.coverSlot.src,
            ...project.mediaFrames.map((frame) => frame.slot.src),
          ]
            .filter((src): src is string => Boolean(src))
            .map((src) => absoluteAssetUrl(src))
        ),
      ];

      return {
        url: canonicalUrl(`/creative/${project.slug}`),
        lastModified: CONTENT_LAST_MODIFIED.creativeProject,
        changeFrequency: "monthly",
        priority: 0.7,
        ...(images.length ? { images } : {}),
      };
    }
  );

  return [...staticPages, ...developerProjectPages, ...creativeProjectPages];
}
