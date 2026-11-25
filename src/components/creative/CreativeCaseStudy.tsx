"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowUpRight, X } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";
import type { CreativeCaseStudyData } from "@/data/portfolio";
import { AssetFrame } from "@/components/AssetFrame";
import { SiteFooter } from "@/components/SiteFooter";

interface CreativeCaseStudyProps {
  project: CreativeCaseStudyData;
  nextProject: CreativeCaseStudyData;
}

export function CreativeCaseStudy({
  project,
  nextProject,
}: CreativeCaseStudyProps) {
  const scopeRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".cs-reveal",
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.08,
            duration: 0.7,
            ease: "power3.out",
            clearProps: "transform,opacity",
          }
        );
      });
      return () => mm.revert();
    },
    { scope: scopeRef }
  );

  const sections = [
    { label: "Context", body: project.context },
    { label: "Creative Direction", body: project.creativeDirection },
    { label: "Execution", body: project.execution },
    { label: "Outcome", body: project.outcome },
  ].filter((c) => Boolean(c.body));

  return (
    <div
      ref={scopeRef}
      className="min-h-dvh"
      style={{
        backgroundColor: project.palette.bg,
        color: project.palette.text,
      }}
    >
      <div className="no-print fixed left-1/2 top-5 z-40 -translate-x-1/2">
        <Link
          href="/creative"
          aria-label="Close and return to Creative Studio"
          className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2 text-xs font-medium transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2"
          style={{
            backgroundColor: project.palette.accent,
            color: project.palette.accentText,
          }}
        >
          <X className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Close</span>
        </Link>
      </div>

      <main
        id="main-content"
        className="mx-auto max-w-[1440px] px-5 pb-32 pt-28 sm:px-10"
      >
        <div className="cs-reveal">
          <AssetFrame
            slot={project.coverSlot}
            surface="creative"
            priority
            aspectClassName="aspect-[16/9]"
          />
        </div>

        <section className="cs-reveal mt-16 grid grid-cols-1 gap-10 border-b border-current/15 pb-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <nav
              aria-label="Breadcrumb"
              className="font-mono text-xs opacity-70"
            >
              <Link href="/creative" className="hover:underline">
                Creative Studio
              </Link>
              <span className="mx-2">›</span>
              <span>{project.title}</span>
            </nav>
            <h1 className="mt-4 font-creative text-[clamp(2.5rem,5.5vw,5rem)] font-bold leading-[0.94] tracking-[-0.04em]">
              {project.title}
            </h1>
            <p
              className="mt-3 font-mono text-xs uppercase tracking-[0.14em]"
              style={{ color: project.palette.accent }}
            >
              {project.category}, {project.year}
            </p>
          </div>

          <div className="space-y-6 lg:col-span-5">
            <p className="max-w-lg text-lg leading-relaxed">
              {project.overview}
            </p>

            <dl className="grid grid-cols-2 gap-4 border-t border-current/15 pt-6 text-sm">
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-wider opacity-65">
                  Role
                </dt>
                <dd className="mt-1 font-medium">{project.role}</dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-wider opacity-65">
                  Year
                </dt>
                <dd className="mt-1 font-medium">{project.year}</dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-wider opacity-65">
                  Focus
                </dt>
                <dd className="mt-1 font-medium">{project.tools.join(", ")}</dd>
              </div>
              {project.collaborators ? (
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-wider opacity-65">
                    Collaborators
                  </dt>
                  <dd className="mt-1 font-medium">{project.collaborators}</dd>
                </div>
              ) : null}
            </dl>
          </div>
        </section>

        {sections.length > 0 ? (
          <section className="mt-20 space-y-20">
            {sections.map((section) => (
              <div
                key={section.label}
                className="grid grid-cols-1 gap-6 lg:grid-cols-12"
              >
                <div className="lg:col-span-4">
                  <p
                    className="font-mono text-xs uppercase tracking-[0.16em]"
                    style={{ color: project.palette.accent }}
                  >
                    {section.label}
                  </p>
                </div>
                <div className="lg:col-span-7 lg:col-start-6">
                  <p className="max-w-xl text-xl leading-relaxed">
                    {section.body}
                  </p>
                </div>
              </div>
            ))}
          </section>
        ) : null}

        <section className="mt-24 space-y-16">
          <div className="border-b border-current/15 pb-4">
            <p
              className="font-mono text-xs uppercase tracking-[0.16em]"
              style={{ color: project.palette.accent }}
            >
              Selected Plates
            </p>
          </div>

          {project.mediaFrames.map((frame) => (
            <div
              key={frame.title}
              className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12"
            >
              <div
                className={
                  frame.layout === "full"
                    ? "lg:col-span-12"
                    : frame.layout === "split-left"
                      ? "lg:col-span-7"
                      : "lg:col-span-7 lg:col-start-6"
                }
              >
                <AssetFrame
                  slot={frame.slot}
                  surface="creative"
                  aspectClassName={
                    frame.layout === "full" ? "aspect-[16/10]" : "aspect-[3/4]"
                  }
                />
              </div>
              <div
                className={
                  frame.layout === "full"
                    ? "lg:col-span-6"
                    : frame.layout === "split-left"
                      ? "lg:col-span-4 lg:col-start-9"
                      : "lg:col-span-4 lg:col-start-1 lg:row-start-1"
                }
              >
                <p className="font-medium">{frame.title}</p>
                <p className="mt-1 text-sm opacity-75">{frame.caption}</p>
              </div>
            </div>
          ))}
        </section>

        <section className="mt-28 border-t border-current/15 pt-16">
          <p className="font-mono text-xs uppercase tracking-[0.16em] opacity-65">
            Next Project
          </p>
          <Link
            href={`/creative/${nextProject.slug}`}
            className="mt-5 flex flex-col justify-between gap-6 border border-current/20 p-8 transition-colors hover:border-current sm:flex-row sm:items-center sm:p-10"
            style={{
              backgroundColor: nextProject.palette.accent,
              color: nextProject.palette.accentText,
            }}
          >
            <div>
              <p className="font-mono text-xs uppercase tracking-wider opacity-80">
                {nextProject.category} · {nextProject.year}
              </p>
              <h2 className="mt-2 font-creative text-3xl font-bold tracking-tight sm:text-4xl">
                {nextProject.title}
              </h2>
            </div>
            <span className="inline-flex items-center gap-2 text-sm font-semibold">
              <span>Explore Work</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </Link>
        </section>
      </main>

      <SiteFooter
        variant="creative"
        scope="creative"
        id="creative-contact"
        eyebrow="Open for Bookings"
        heading="Book a Set, Shoot or Design Project"
        description={[
          "Available for DJ sets, fashion modelling, event photography, posters and web design.",
        ]}
      />
    </div>
  );
}
