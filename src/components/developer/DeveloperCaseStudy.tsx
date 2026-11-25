"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Download, Link2 } from "lucide-react";
import { OWNER, type DevProductData } from "@/data/portfolio";
import { resolveMediaUrl } from "@/lib/media";
import { AssetFrame } from "@/components/AssetFrame";
import { SiteFooter } from "@/components/SiteFooter";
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
      title: "Engineering Contributions",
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
    <div className="min-h-dvh bg-[#FFFFFF] text-[#111111]">
      <SiteNavigation variant="home" />

      <main
        id="main-content"
        className="mx-auto max-w-[1440px] px-5 pb-28 pt-28 sm:px-8 sm:pt-32 lg:px-12"
      >
        <Link
          href="/developer"
          className="type-caption inline-flex items-center gap-2 text-[#404045] transition-colors hover:text-[#E5241D]"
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
            <span className="type-meta text-[#E5241D]">
              {product.category} · {product.year}
            </span>
            {product.systemLayer ? (
              <span className="type-meta border border-[#E5241D]/30 bg-[#E5241D]/8 px-2.5 py-0.5 text-[#E5241D]">
                {product.systemLayer}
              </span>
            ) : null}
          </div>

          <h1 className="type-display mt-5 text-[#111111]">{product.name}</h1>
          <p className="type-body mt-5 max-w-2xl text-[#404045]">
            {product.tagline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            {product.liveUrl ? (
              <a
                href={product.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="type-button inline-flex items-center gap-2 bg-[#111111] px-5 py-2.5 text-[#FFFFFF] transition-colors hover:bg-[#E5241D]"
              >
                <span>Visit {product.liveLabel || product.name}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ) : null}
            {product.linkedProject ? (
              <Link
                href={`/developer/${product.linkedProject.slug}`}
                className="type-button inline-flex items-center gap-2 border border-[#E5241D] px-4 py-2.5 text-[#E5241D] transition-colors hover:bg-[#E5241D] hover:text-[#FFFFFF]"
              >
                <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {product.linkedProject.relation}: {product.linkedProject.name}
                </span>
              </Link>
            ) : null}
            <Link
              href={OWNER.resume.route}
              className="type-button inline-flex items-center gap-2 border border-[#111111] px-5 py-2.5 text-[#111111] transition-colors hover:bg-[#111111] hover:text-[#FFFFFF]"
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
              <p className="type-meta text-[#404045]">Contents</p>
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
                              ? "font-medium text-[#E5241D]"
                              : "text-[#404045] hover:text-[#111111]"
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
                <p className="type-meta text-[#404045]">Technologies</p>
                <p className="type-caption mt-3 text-[#111111]">
                  {product.stack.join(" · ")}
                </p>
              </div>

              {product.linkedProject ? (
                <div className="mt-8 border-t border-[#111111]/12 pt-6">
                  <p className="type-meta inline-flex items-center gap-1.5 text-[#E5241D]">
                    <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Linked {product.linkedProject.relation}</span>
                  </p>
                  <p className="type-subheading mt-2 text-[#111111]">
                    {product.linkedProject.name}
                  </p>
                  <p className="type-caption mt-1.5 text-[#404045]">
                    {product.linkedProject.summary}
                  </p>
                  <div className="type-button mt-4 flex flex-wrap items-center gap-4">
                    <Link
                      href={`/developer/${product.linkedProject.slug}`}
                      className="link-underline text-[#E5241D]"
                    >
                      View Case Study
                    </Link>
                    {product.linkedProject.liveUrl ? (
                      <a
                        href={product.linkedProject.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="link-underline inline-flex items-center gap-1 text-[#111111]"
                      >
                        <span>
                          {product.linkedProject.liveLabel ||
                            product.linkedProject.liveUrl}
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : null}
                  </div>
                </div>
              ) : null}
            </div>
          </aside>

          <div className="space-y-20 lg:col-span-8">
            <section id="cs-overview" className="scroll-mt-24">
              <h2 className="type-section text-[#111111]">Project Overview</h2>
              <p className="type-body mt-5 max-w-2xl text-[#111111]">
                {product.overview}
              </p>
              {product.secondarySummary ? (
                <p className="type-body mt-4 max-w-2xl text-[#404045]">
                  {product.secondarySummary}
                </p>
              ) : null}
              {product.tertiarySummary ? (
                <p className="type-body mt-4 max-w-2xl text-[#404045]">
                  {product.tertiarySummary}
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
                <p className="type-body mt-5 max-w-2xl text-[#404045]">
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
                  Engineering Contributions
                </h2>
                <ul className="type-body mt-6 max-w-2xl space-y-4 text-[#111111]">
                  {product.productDecisions.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-[#E5241D]"
                      />
                      <span>{item}</span>
                    </li>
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
                      <p className="type-supporting mt-3 max-w-2xl text-[#404045]">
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
                          screen.slot.width / screen.slot.height >= 2.16
                            ? "aspect-[1866/843]"
                            : screen.slot.width / screen.slot.height > 1.8
                              ? "aspect-[1919/909]"
                              : "aspect-[16/10]"
                        }
                        imageClassName="object-cover object-top"
                      />
                    </div>
                    <figcaption className="type-caption mt-3 text-[#404045]">
                      <span className="font-medium text-[#111111]">
                        {screen.label}:
                      </span>{" "}
                      {screen.caption}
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
                <ul className="type-supporting mt-6 max-w-2xl space-y-4 text-[#404045]">
                  {product.challengesAndLessons.map((lesson) => (
                    <li key={lesson} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-[#E5241D]"
                      />
                      <span>{lesson}</span>
                    </li>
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
                {product.linkedProject ? (
                  <div className="mt-8 border-t border-[#111111]/12 pt-6">
                    <p className="type-meta inline-flex items-center gap-1.5 text-[#E5241D]">
                      <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Linked {product.linkedProject.relation}</span>
                    </p>
                    <p className="type-subheading mt-1.5 text-[#111111]">
                      {product.linkedProject.name}
                    </p>
                    <p className="type-supporting mt-1.5 max-w-xl text-[#404045]">
                      {product.linkedProject.summary}
                    </p>
                    <div className="mt-4 flex flex-wrap items-center gap-4">
                      <Link
                        href={`/developer/${product.linkedProject.slug}`}
                        className="type-button inline-flex items-center gap-1.5 bg-[#111111] px-4 py-2 text-[#FFFFFF] transition-colors hover:bg-[#E5241D]"
                      >
                        <span>
                          View {product.linkedProject.name} Case Study
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                      {product.linkedProject.liveUrl ? (
                        <a
                          href={product.linkedProject.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="type-button inline-flex items-center gap-1.5 text-[#E5241D] underline underline-offset-4 hover:text-[#111111]"
                        >
                          <span>
                            {product.linkedProject.liveLabel ||
                              product.linkedProject.liveUrl}
                          </span>
                          <ArrowUpRight
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                        </a>
                      ) : null}
                    </div>
                  </div>
                ) : null}
              </section>
            ) : null}

            <section className="border-t border-[#111111]/12 pt-14">
              <p className="type-meta text-[#404045]">Next Project</p>
              <Link
                href={`/developer/${nextProduct.slug}`}
                className="mt-5 flex items-center justify-between border border-[#111111]/20 p-7 transition-colors hover:border-[#E5241D]"
              >
                <div>
                  <p className="type-meta text-[#E5241D]">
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

      <SiteFooter
        variant="light"
        scope="developer"
        id="contact"
        eyebrow="Let's Connect"
        heading="Have a project in mind?"
        description={[
          "Want to work together on a full-stack product, system architecture, or cloud build? Send a message below.",
        ]}
      />
    </div>
  );
}
