import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { DEV_PRODUCTS } from "@/data/portfolio";
import { DeveloperCaseStudy } from "@/components/developer/DeveloperCaseStudy";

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
  return {
    title: `${product.name} — Project`,
    description: product.tagline,
  };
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

  return <DeveloperCaseStudy product={product} nextProduct={nextProduct} />;
}
