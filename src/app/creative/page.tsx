import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { CreativeExperience } from "@/components/creative/CreativeExperience";
import { buildCreativeGraph, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Creative Studio",
  description:
    "Bryson Studio (@brysonn.iv) covers website design including Hooked by Mel and Neudanii, graphic posters, Amapiano DJing, fashion modelling, and event photography.",
  path: "/creative",
});

export default function CreativePage() {
  return (
    <>
      <JsonLd data={buildCreativeGraph()} />
      <CreativeExperience />
    </>
  );
}
