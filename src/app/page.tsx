import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { HomeExperience } from "@/components/home/HomeExperience";
import { buildHomeGraph, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  absoluteTitle: "Bryson Mabilo | Founder & Software Developer",
  description:
    "Bryson Mabilo is a South African software developer and founder building Cohryn, Estavo, and Saktus with agentic-driven engineering, plus a creative studio under @brysonn.iv.",
  path: "/",
  keywords: [
    "Bryson Mabilo",
    "Software Developer South Africa",
    "Agentic-Driven Development",
    "Cohryn",
    "Estavo",
    "Saktus",
    "Next.js",
    "AWS",
  ],
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={buildHomeGraph()} />
      <HomeExperience />
    </>
  );
}
