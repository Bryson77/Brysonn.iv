import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { DeveloperExperience } from "@/components/developer/DeveloperExperience";
import { PORTRAIT_ASSETS } from "@/data/portfolio";
import { buildDeveloperGraph, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Developer Portfolio",
  description:
    "Developer portfolio of Bryson Mabilo, computer science student and founder, featuring engineering capabilities, technical stack, and live platforms including Cohryn, Hooked by Mel, Estavo, Saktus, and Neudanii.",
  path: "/developer",
  image: PORTRAIT_ASSETS.developerHero.src
    ? {
        url: PORTRAIT_ASSETS.developerHero.src,
        width: PORTRAIT_ASSETS.developerHero.width,
        height: PORTRAIT_ASSETS.developerHero.height,
        alt: PORTRAIT_ASSETS.developerHero.alt,
      }
    : undefined,
});

export default function DeveloperPage() {
  return (
    <>
      <JsonLd data={buildDeveloperGraph()} />
      <DeveloperExperience />
    </>
  );
}
