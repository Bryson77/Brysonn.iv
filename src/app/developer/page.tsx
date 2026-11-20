import type { Metadata } from "next";
import { DeveloperExperience } from "@/components/developer/DeveloperExperience";

export const metadata: Metadata = {
  title: "Developer Portfolio",
  description:
    "Founder and software developer portfolio of Bryson Mabilo — capabilities, technologies and live platforms including Cohryn, Estavo, Saktus and Hooked by Mel.",
};

export default function DeveloperPage() {
  return <DeveloperExperience />;
}
