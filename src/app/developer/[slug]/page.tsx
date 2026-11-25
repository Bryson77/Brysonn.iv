import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { DEV_PRODUCTS } from "@/data/portfolio";
import { DeveloperCaseStudy } from "@/components/developer/DeveloperCaseStudy";
import { JsonLd } from "@/components/JsonLd";
import { buildDeveloperProjectGraph, buildPageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return DEV_PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = DEV_PRODUCTS.find((p) => p.slug === slug);
  if (!product) return { title: "Project" };

  const primaryScreen = product.screens[0]?.slot;
  return buildPageMetadata({
    title: `${product.name} | Project`,
    description: `${product.tagline} ${product.summary}`.slice(0, 158),
    path: `/developer/${product.slug}`,
    image: primaryScreen?.src
      ? {
          url: primaryScreen.src,
          width: primaryScreen.width,
          height: primaryScreen.height,
          alt: primaryScreen.alt,
        }
      : undefined,
  });
}

export default async function DeveloperProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const idx = DEV_PRODUCTS.findIndex((p) => p.slug === slug);
  if (idx === -1) notFound();

  const product = DEV_PRODUCTS[idx];
  const nextProduct = DEV_PRODUCTS[(idx + 1) % DEV_PRODUCTS.length];

  return (
    <>
      <JsonLd data={buildDeveloperProjectGraph(product)} />
      <DeveloperCaseStudy product={product} nextProduct={nextProduct} />
    </>
  );
}
