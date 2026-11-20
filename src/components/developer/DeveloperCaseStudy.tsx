"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Download } from "lucide-react";
import { OWNER, type DevProductData } from "@/data/portfolio";
import { resolveMediaUrl } from "@/lib/media";
import { AssetFrame } from "@/components/AssetFrame";
import { SiteNavigation } from "@/components/SiteNavigation";
import { CohrynBrandMark } from "@/components/TechBrandMarks";

interface DeveloperCaseStudyProps {
  product: DevProductData;
  nextProduct: DevProductData;
}

export function DeveloperCaseStudy({
  product,
  nextProduct,
}: DeveloperCaseStudyProps) {
  const [activeSectionId, setActiveSectionId] = useState("overview");

  const desktopScreens = product.screens.filter(
    (s) => s.viewport === "Desktop"
  );

  const sections = [
    { id: "overview", title: "Project Overview", show: true },
    {
      id: "problem",
      title: "Problem & Context",
      show: Boolean(product.problem),
    },
    { id: "role", title: "Role & Ownership", show: true },
    {
      id: "decisions",
      title: "Architecture Highlights",
      show: Boolean(product.productDecisions?.length),
    },
    {
      id: "engineering",
      title: "System Implementation",
      show: Boolean(product.engineeringApproach?.length),
    },
    {
      id: "screens",
      title: "Project Screens",
      show: desktopScreens.length > 0,
    },
    {
      id: "lessons",
      title: "Challenges & Lessons",
      show: Boolean(product.challengesAndLessons?.length),
    },
    {
      id: "outcome",
      title: "Outcome",
      show: Boolean(product.outcome),
    },
  ].filter((s) => s.show);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSectionId(entry.target.id.replace(/^cs-/, ""));
          }
        }
      },
      { rootMargin: "-30% 0px -55% 0px" }
    );

    sections.forEach((sec) => {
      const el = document.getElementById(`cs-${sec.id}`);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [product.slug]);

  return (
    <div className="min-h-dvh bg-[#FAFAF7] text-[#111111]">
      <SiteNavigation variant="home" />

      <main
        id="main-content"
        className="mx-auto max-w-[1440px] px-5 pb-28 pt-28 sm:px-8 sm:pt-32 lg:px-12"
      >
        <Link
          href="/developer"
          className="type-caption inline-flex items-center gap-2 text-[#5C5C57] transition-colors hover:text-[#0F4C5C]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Developer Portfolio</span>
        </Link>

        {/* Hero */}
        <header className="mt-10 border-b border-[#111111]/12 pb-14">
          <div className="flex flex-wrap items-center gap-3">
            {product.slug === "cohryn" ? (
              <CohrynBrandMark size={30} />
            ) : product.logoPath ? (
              <img
                src={resolveMediaUrl(product.logoPath)}
                alt={`${product.name} logo`}
                width={30}
                height={30}
                className="h-7 w-7 border border-[#111111]/15 bg-white object-contain p-0.5"
              />
            ) : null}
            <span className="type-meta text-[#0F4C5C]">
              {product.category} · {product.year}
            </span>
          </div>

          <h1 className="type-display mt-5 text-[#111111]">{product.name}</h1>
          <p className="type-body mt-5 max-w-2xl text-[#5C5C57]">
            {product.tagline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            {product.liveUrl ? (
              <a
                href={product.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="type-button inline-flex items-center gap-2 bg-[#111111] px-5 py-2.5 text-[#FAFAF7] transition-colors hover:bg-[#0F4C5C]"
              >
                <span>Visit {product.liveLabel || product.name}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ) : null}
            <Link
              href={OWNER.resume.route}
              className="type-button inline-flex items-center gap-2 border border-[#111111] px-5 py-2.5 text-[#111111] transition-colors hover:bg-[#111111] hover:text-[#FAFAF7]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download Resume</span>
            </Link>
          </div>
        </header>

        {/* Sticky Sidebar + Project Details */}
        <div className="mt-16 grid grid-cols-1 gap-14 lg:grid-cols-12">
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <p className="type-meta text-[#5C5C57]">Contents</p>
              <nav aria-label="Project sections" className="mt-5">
                <ul className="space-y-3 border-l border-[#111111]/15 pl-4">
                  {sections.map((sec) => {
                    const active = sec.id === activeSectionId;
                    return (
                      <li key={sec.id}>
                        <a
                          href={`#cs-${sec.id}`}
                          className={`type-nav block transition-colors ${
                            active
                              ? "font-medium text-[#0F4C5C]"
                              : "text-[#5C5C57] hover:text-[#111111]"
                          }`}
                        >
                          {sec.title}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              <div className="mt-10 border-t border-[#111111]/12 pt-6">
                <p className="type-meta text-[#5C5C57]">Technologies</p>
                <p className="type-caption mt-3 text-[#111111]">
                  {product.stack.join(" · ")}
                </p>
              </div>
            </div>
          </aside>

          <div className="space-y-20 lg:col-span-8">
            <section id="cs-overview" className="scroll-mt-24">
              <h2 className="type-section text-[#111111]">Project Overview</h2>
              <p className="type-body mt-5 max-w-2xl text-[#111111]">
                {product.overview}
              </p>
              {product.secondarySummary ? (
                <p className="type-body mt-4 max-w-2xl text-[#5C5C57]">
                  {product.secondarySummary}
                </p>
              ) : null}
            </section>

            {product.problem ? (
              <section
                id="cs-problem"
                className="scroll-mt-24 border-t border-[#111111]/12 pt-14"
              >
                <h2 className="type-section text-[#111111]">
                  Problem &amp; Context
                </h2>
                <p className="type-body mt-5 max-w-2xl text-[#5C5C57]">
                  {product.problem}
                </p>
              </section>
            ) : null}

            <section
              id="cs-role"
              className="scroll-mt-24 border-t border-[#111111]/12 pt-14"
            >
              <h2 className="type-section text-[#111111]">
                Role &amp; Ownership
              </h2>
              <p className="type-subheading mt-5 text-[#111111]">
                {product.role}
              </p>
              {product.logoSlot ? (
                <div className="mt-6 max-w-xs">
                  <AssetFrame
                    slot={product.logoSlot}
                    surface="home"
                    aspectClassName="aspect-[3/1]"
                  />
                </div>
              ) : null}
            </section>

            {product.productDecisions?.length ? (
              <section
                id="cs-decisions"
                className="scroll-mt-24 border-t border-[#111111]/12 pt-14"
              >
                <h2 className="type-section text-[#111111]">
                  Architecture Highlights
                </h2>
                <ul className="type-body mt-6 max-w-2xl space-y-4 text-[#111111]">
                  {product.productDecisions.map((item) => (
                    <li key={item}>— {item}</li>
                  ))}
                </ul>
              </section>
            ) : null}

            {product.engineeringApproach?.length ? (
              <section
                id="cs-engineering"
                className="scroll-mt-24 border-t border-[#111111]/12 pt-14"
              >
                <h2 className="type-section text-[#111111]">
                  System Implementation
                </h2>
                <div className="mt-6 divide-y divide-[#111111]/12 border-y border-[#111111]/12">
                  {product.engineeringApproach.map((item) => (
                    <div key={item.area} className="py-7">
                      <h3 className="type-heading-sm text-[#111111]">
                        {item.area}
                      </h3>
                      <p className="type-supporting mt-3 max-w-2xl text-[#5C5C57]">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            ) : null}

            <section
              id="cs-screens"
              className="scroll-mt-24 border-t border-[#111111]/12 pt-14"
            >
              <h2 className="type-section text-[#111111]">Project Screens</h2>
              <div className="mt-8 space-y-12">
                {desktopScreens.map((screen) => (
                  <figure key={screen.id}>
                    <div className="border border-[#111111]/15">
                      <AssetFrame
                        slot={screen.slot}
                        surface="home"
                        aspectClassName={
                          screen.slot.width / screen.slot.height > 1.8
                            ? "aspect-[1866/843]"
                            : "aspect-[16/10]"
                        }
                        imageClassName="object-cover object-top"
                      />
                    </div>
                    <figcaption className="type-caption mt-3 text-[#5C5C57]">
                      {screen.label} — {screen.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </section>

            {product.challengesAndLessons?.length ? (
              <section
                id="cs-lessons"
                className="scroll-mt-24 border-t border-[#111111]/12 pt-14"
              >
                <h2 className="type-section text-[#111111]">
                  Challenges &amp; Lessons
                </h2>
                <ul className="type-supporting mt-6 max-w-2xl space-y-4 text-[#5C5C57]">
                  {product.challengesAndLessons.map((lesson) => (
                    <li key={lesson}>— {lesson}</li>
                  ))}
                </ul>
              </section>
            ) : null}

            {product.outcome ? (
              <section
                id="cs-outcome"
                className="scroll-mt-24 border-t border-[#111111]/12 pt-14"
              >
                <h2 className="type-section text-[#111111]">Outcome</h2>
                <p className="type-body mt-5 max-w-2xl text-[#111111]">
                  {product.outcome}
                </p>
                {product.featuredClientNote ? (
                  <div className="mt-8 border-t border-[#111111]/12 pt-6">
                    <p className="type-meta text-[#0F4C5C]">Live Storefront</p>
                    <p className="type-subheading mt-1 text-[#111111]">
                      {product.featuredClientNote.name}
                    </p>
                    <p className="type-supporting mt-1 max-w-xl text-[#5C5C57]">
                      {product.featuredClientNote.summary}
                    </p>
                    <a
                      href={product.featuredClientNote.url}
                      target="_blank"
                      rel="noreferrer"
                      className="type-button mt-3 inline-flex items-center gap-1.5 text-[#0F4C5C] underline underline-offset-4 hover:text-[#111111]"
                    >
                      <span>{product.featuredClientNote.url}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                ) : null}
              </section>
            ) : null}

            <section className="border-t border-[#111111]/12 pt-14">
              <p className="type-meta text-[#5C5C57]">Next Project</p>
              <Link
                href={`/developer/${nextProduct.slug}`}
                className="mt-5 flex items-center justify-between border border-[#111111]/20 p-7 transition-colors hover:border-[#0F4C5C]"
              >
                <div>
                  <p className="type-meta text-[#0F4C5C]">
                    {nextProduct.category}
                  </p>
                  <p className="type-subheading mt-1 text-[#111111]">
                    {nextProduct.name}
                  </p>
                </div>
                <ArrowUpRight
                  className="h-5 w-5 text-[#111111]"
                  aria-hidden="true"
                />
              </Link>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
