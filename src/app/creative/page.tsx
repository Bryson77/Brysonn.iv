import type { Metadata } from "next";
import { CreativeExperience } from "@/components/creative/CreativeExperience";

export const metadata: Metadata = {
  title: "Creative Studio",
  description:
    "Bryson Studio (@brysonn.iv) — Website design, graphic posters and key art, editorial photography and live event production.",
};

export default function CreativePage() {
  return <CreativeExperience />;
}
