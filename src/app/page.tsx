import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { HomeExperience } from "@/components/home/HomeExperience";
import { buildHomeGraph, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  absoluteTitle: "Bryson Mabilo | Founder & Computer Science Student",
  description:
    "Bryson Mabilo is a South African computer science student and founder building Cohryn, Estavo, and Saktus with agentic-driven engineering, plus a creative studio under @brysonn.iv.",
  path: "/",
  keywords: [
    "Bryson Mabilo",
    "Computer Science Student South Africa",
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
