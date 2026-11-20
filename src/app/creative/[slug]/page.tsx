import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CREATIVE_PROJECTS } from "@/data/portfolio";
import { CreativeCaseStudy } from "@/components/creative/CreativeCaseStudy";

export function generateStaticParams() {
  return CREATIVE_PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = CREATIVE_PROJECTS.find((p) => p.slug === slug);
  if (!project) return { title: "Creative Work" };
  return {
    title: `${project.title} — Creative`,
    description: project.subtitle,
  };
}

export default async function CreativeProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const idx = CREATIVE_PROJECTS.findIndex((p) => p.slug === slug);
  if (idx === -1) notFound();

  const project = CREATIVE_PROJECTS[idx];
  const nextProject = CREATIVE_PROJECTS[(idx + 1) % CREATIVE_PROJECTS.length];

  return <CreativeCaseStudy project={project} nextProject={nextProject} />;
}
