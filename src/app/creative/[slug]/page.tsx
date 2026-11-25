import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CREATIVE_PROJECTS } from "@/data/portfolio";
import { CreativeCaseStudy } from "@/components/creative/CreativeCaseStudy";
import { JsonLd } from "@/components/JsonLd";
import { buildCreativeProjectGraph, buildPageMetadata } from "@/lib/seo";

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

  return buildPageMetadata({
    title: `${project.title} | Creative`,
    description: `${project.subtitle} ${project.overview}`.slice(0, 158),
    path: `/creative/${project.slug}`,
    image: project.coverSlot.src
      ? {
          url: project.coverSlot.src,
          width: project.coverSlot.width,
          height: project.coverSlot.height,
          alt: project.coverSlot.alt,
        }
      : undefined,
  });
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

  return (
    <>
      <JsonLd data={buildCreativeProjectGraph(project)} />
      <CreativeCaseStudy project={project} nextProject={nextProject} />
    </>
  );
}
