"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Download } from "lucide-react";
import {
  DEV_PRODUCTS,
  DEV_SKILLS,
  DEV_TECH_GROUPS,
  OWNER,
  PORTRAIT_ASSETS,
  type DevProductData,
} from "@/data/portfolio";
import { resolveMediaUrl } from "@/lib/media";
import { AssetFrame } from "@/components/AssetFrame";
import { CopyEmailPill } from "@/components/CopyEmailPill";
import { SiteNavigation } from "@/components/SiteNavigation";
import {
  CohrynBrandMark,
  TechBrandMark,
} from "@/components/TechBrandMarks";

function ProductLogo({ product }: { product: DevProductData }) {
  if (product.slug === "cohryn") {
    return <CohrynBrandMark size={30} />;
  }
  if (product.logoPath) {
    return (
      <img
        src={resolveMediaUrl(product.logoPath)}
        alt={`${product.name} logo`}
        width={28}
        height={28}
        className="h-7 w-7 shrink-0 border border-[#111111]/15 bg-white object-contain p-0.5"
      />
    );
  }
  return null;
}

export function DeveloperExperience() {
  const [selectedScreens, setSelectedScreens] = useState<Record<string, number>>({
    cohryn: 0,
    estavo: 0,
    saktus: 0,
    "hooked-by-mel": 0,
  });

  return (
    <div className="min-h-dvh overflow-x-clip bg-[#FAFAF7] text-[#111111]">
      <SiteNavigation variant="home" />

      <main id="main-content">
        {/* 1. INTRODUCTION */}
        <section className="border-b border-[#111111]/12 px-5 pb-20 pt-28 sm:px-8 lg:px-12 lg:pb-24 lg:pt-32">
          <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-14 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="type-meta text-[#0F4C5C]">
                {OWNER.fullName} · Founder &amp; Software Developer · AWS Builder
                Lead
              </p>

              <h1 className="type-display mt-5 text-[#111111]">
                Build. Ship. Innovate.
              </h1>

              <div className="type-body mt-8 max-w-xl space-y-4 text-[#5C5C57]">
                <p>
                  Founder of Cohryn and Estavo, creator of Saktus, and
                  full-stack software developer building multi-tenant e-commerce
                  platforms, residential estate SaaS products and modern web
                  applications.
                </p>
                <p>
                  I take software products from relational database design and
                  backend APIs to production cloud deployment — working across
                  TypeScript, Next.js, React Native, PostgreSQL, Supabase,
                  Cloudflare, AWS and AI-assisted development workflows.
                </p>
                <p className="font-medium text-[#111111]">
                  {OWNER.awsStatus}.
                </p>
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-3">
                <a
                  href="#capabilities"
                  className="type-button inline-flex items-center gap-2 bg-[#111111] px-6 py-3.5 text-[#FAFAF7] transition-colors hover:bg-[#0F4C5C]"
                >
                  <span>Capabilities</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="#projects"
                  className="type-button inline-flex items-center gap-2 border border-[#111111] px-5 py-3.5 text-[#111111] transition-colors hover:bg-[#111111] hover:text-[#FAFAF7]"
                >
                  <span>Selected Projects</span>
                </a>
                <Link
                  href="/contact"
                  className="type-button inline-flex items-center gap-2 border border-[#0F4C5C] px-5 py-3.5 text-[#0F4C5C] transition-colors hover:bg-[#0F4C5C] hover:text-[#FAFAF7]"
                >
                  <span>Let&apos;s Connect</span>
                </Link>
                <Link
                  href={OWNER.resume.route}
                  className="type-button inline-flex items-center gap-2 border border-[#111111]/25 px-4 py-3.5 text-[#5C5C57] transition-colors hover:border-[#111111] hover:text-[#111111]"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Resume</span>
                </Link>
              </div>

              <div className="mt-12 grid max-w-2xl grid-cols-2 gap-6 border-t border-[#111111]/12 pt-6 sm:grid-cols-4">
                {DEV_PRODUCTS.map((p) => (
                  <a
                    key={p.slug}
                    href={`#project-${p.slug}`}
                    className="group transition-colors hover:text-[#0F4C5C]"
                  >
                    <p className="type-meta text-[#5C5C57]">
                      {p.liveLabel || "Product"}
                    </p>
                    <p className="type-caption mt-1 font-medium text-[#111111] group-hover:text-[#0F4C5C]">
                      {p.name}
                    </p>
                  </a>
                ))}
              </div>
            </div>

            <div className="flex justify-center lg:col-span-5 lg:justify-end">
              <div className="w-full max-w-[380px] border border-[#111111]/12 bg-[#F2F1EC]">
                <AssetFrame
                  slot={PORTRAIT_ASSETS.developerHero}
                  surface="home"
                  priority
                  aspectClassName="aspect-[4/5]"
                  imageClassName="object-cover object-top"
                  sizes="(max-width: 1024px) 90vw, 380px"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 2. SOFTWARE DEVELOPMENT CAPABILITIES */}
        <section
          id="capabilities"
          className="scroll-mt-20 border-b border-[#111111]/12 px-5 py-24 sm:px-8 sm:py-32 lg:px-12"
        >
          <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="type-section text-[#111111]">
                Software Development Capabilities
              </h2>
              <p className="type-supporting mt-4 max-w-sm text-[#5C5C57]">
                Core technical skills applied across shipped platforms and
                software products.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-x-12 gap-y-12 sm:grid-cols-2 lg:col-span-8">
              {DEV_SKILLS.map((skill) => (
                <div
                  key={skill.area}
                  className="border-t border-[#111111]/15 pt-6"
                >
                  <h3 className="type-heading-sm text-[#111111]">
                    {skill.area}
                  </h3>
                  <p className="type-supporting mt-3 text-[#5C5C57]">
                    {skill.summary}
                  </p>

                  {/* Platform Icons */}
                  <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 border-y border-[#111111]/10 py-3">
                    {skill.icons.map((item) => (
                      <span
                        key={`${skill.area}-${item.label}`}
                        className="type-meta inline-flex items-center gap-1.5 text-[#111111]"
                      >
                        <TechBrandMark
                          id={item.id}
                          className="h-4 w-4 shrink-0 text-[#0F4C5C]"
                        />
                        <span>{item.label}</span>
                      </span>
                    ))}
                  </div>

                  <ul className="type-caption mt-5 space-y-2 text-[#111111]">
                    {skill.capabilities.map((cap) => (
                      <li key={cap}>— {cap}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. TECHNOLOGIES & TOOLS (Before Projects) */}
        <section
          id="technologies"
          className="scroll-mt-20 border-b border-[#111111]/12 px-5 py-24 sm:px-8 sm:py-28 lg:px-12"
        >
          <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="type-section text-[#111111]">
                Technologies &amp; Tools
              </h2>
              <p className="type-supporting mt-4 max-w-sm text-[#5C5C57]">
                Languages, frameworks, data stores and cloud services running
                across active repositories and deployments.
              </p>
            </div>

            <div className="divide-y divide-[#111111]/12 border-t border-[#111111]/12 lg:col-span-8 lg:border-t-0">
              {DEV_TECH_GROUPS.map((group) => (
                <div
                  key={group.discipline}
                  className="grid grid-cols-1 gap-6 py-9 first:pt-0 sm:grid-cols-12"
                >
                  <p className="type-meta text-[#5C5C57] sm:col-span-4">
                    {group.discipline}
                  </p>
                  <ul className="grid grid-cols-1 gap-x-10 gap-y-6 sm:col-span-8 sm:grid-cols-2">
                    {group.items.map((tech) => (
                      <li key={tech.id} className="flex items-start gap-3.5">
                        <TechBrandMark
                          id={tech.id}
                          className="mt-0.5 h-5 w-5 shrink-0 text-[#0F4C5C]"
                        />
                        <div>
                          <p className="type-supporting font-medium text-[#111111]">
                            {tech.name}
                          </p>
                          <p className="type-caption mt-1 text-[#5C5C57]">
                            {tech.role}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. SELECTED PROJECTS (Desktop Captures Only) */}
        <section
          id="projects"
          className="scroll-mt-20 border-b border-[#111111]/12 px-5 py-24 sm:px-8 sm:py-32 lg:px-12"
        >
          <div className="mx-auto max-w-[1440px]">
            <div className="border-b border-[#111111]/12 pb-8">
              <h2 className="type-section text-[#111111]">Selected Projects</h2>
            </div>

            <div className="mt-16 space-y-28 sm:mt-20">
              {DEV_PRODUCTS.map((product, index) => {
                const desktopScreens = product.screens.filter(
                  (s) => s.viewport === "Desktop"
                );
                const activeIdx = selectedScreens[product.slug] ?? 0;
                const activeDesktop =
                  desktopScreens[activeIdx] || desktopScreens[0];

                return (
                  <article
                    key={product.slug}
                    id={`project-${product.slug}`}
                    className={`scroll-mt-24 ${
                      index > 0 ? "border-t border-[#111111]/12 pt-20 sm:pt-24" : ""
                    }`}
                  >
                    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
                      <div className="lg:col-span-5">
                        <div className="flex items-center gap-3">
                          <ProductLogo product={product} />
                          <span className="type-meta text-[#0F4C5C]">
                            {product.category}
                          </span>
                        </div>
                        <h3 className="type-section mt-4 text-[#111111]">
                          {product.name}
                        </h3>
                        <p className="type-body mt-4 max-w-md text-[#5C5C57]">
                          {product.tagline}
                        </p>
                      </div>

                      <div className="flex flex-col justify-between gap-6 lg:col-span-6 lg:col-start-7">
                        <div className="type-body max-w-xl space-y-3 text-[#5C5C57]">
                          <p>{product.summary}</p>
                          {product.secondarySummary ? (
                            <p className="text-[#111111]">
                              {product.secondarySummary}
                            </p>
                          ) : null}
                        </div>

                        <div className="flex flex-wrap items-center gap-3">
                          <Link
                            href={`/developer/${product.slug}`}
                            className="type-button inline-flex items-center gap-2 bg-[#111111] px-5 py-2.5 text-[#FAFAF7] transition-colors hover:bg-[#0F4C5C]"
                          >
                            <span>View Project</span>
                            <ArrowUpRight
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                          </Link>
                          {product.liveUrl ? (
                            <a
                              href={product.liveUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="type-button inline-flex items-center gap-1.5 border border-[#111111] px-4 py-2.5 text-[#111111] transition-colors hover:bg-[#111111] hover:text-[#FAFAF7]"
                            >
                              <span>{product.liveLabel || product.liveUrl}</span>
                              <ArrowUpRight
                                className="h-3.5 w-3.5"
                                aria-hidden="true"
                              />
                            </a>
                          ) : null}
                        </div>
                      </div>
                    </div>

                    {/* Screen Switcher + Technologies Inline List */}
                    <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-y border-[#111111]/12 py-4">
                      {desktopScreens.length > 1 ? (
                        <div
                          className="flex flex-wrap gap-2"
                          role="group"
                          aria-label={`${product.name} screen switcher`}
                        >
                          {desktopScreens.map((screen, sIdx) => {
                            const active = sIdx === activeIdx;
                            return (
                              <button
                                key={screen.id}
                                type="button"
                                onClick={() =>
                                  setSelectedScreens((prev) => ({
                                    ...prev,
                                    [product.slug]: sIdx,
                                  }))
                                }
                                aria-pressed={active}
                                className={`type-button cursor-pointer px-3.5 py-1.5 transition-colors ${
                                  active
                                    ? "bg-[#111111] text-[#FAFAF7]"
                                    : "text-[#5C5C57] hover:text-[#111111]"
                                }`}
                              >
                                {screen.label}
                              </button>
                            );
                          })}
                        </div>
                      ) : (
                        <span className="type-meta text-[#5C5C57]">
                          {activeDesktop?.label || "Desktop Preview"}
                        </span>
                      )}

                      <p className="type-meta text-[#5C5C57]">
                        {product.stack.join(" · ")}
                      </p>
                    </div>

                    {/* Full Desktop Capture */}
                    {activeDesktop ? (
                      <figure className="mt-8">
                        <div className="border border-[#111111]/15">
                          <AssetFrame
                            slot={activeDesktop.slot}
                            surface="home"
                            aspectClassName={
                              activeDesktop.slot.width /
                                activeDesktop.slot.height >
                              1.8
                                ? "aspect-[1866/843]"
                                : "aspect-[16/10]"
                            }
                            imageClassName="object-cover object-top"
                            sizes="(max-width: 1024px) 94vw, 90vw"
                          />
                        </div>
                        <figcaption className="type-caption mt-3 text-[#5C5C57]">
                          {activeDesktop.caption}
                        </figcaption>
                      </figure>
                    ) : null}

                    {/* Architecture Highlights */}
                    {product.productDecisions?.length ? (
                      <div className="mt-12 grid grid-cols-1 gap-8 border-t border-[#111111]/12 pt-10 lg:grid-cols-12">
                        <div className="lg:col-span-4">
                          <p className="type-meta text-[#0F4C5C]">
                            Architecture Highlights
                          </p>
                          <p className="type-caption mt-2 text-[#5C5C57]">
                            {product.stack.join(" · ")}
                          </p>
                        </div>

                        <ul className="type-supporting grid grid-cols-1 gap-x-10 gap-y-4 text-[#111111] sm:grid-cols-2 lg:col-span-8">
                          {product.productDecisions.map((decision) => (
                            <li key={decision}>— {decision}</li>
                          ))}
                        </ul>
                      </div>
                    ) : null}
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 5. DEVELOPMENT APPROACH */}
        <section
          id="approach"
          className="border-b border-[#111111]/12 px-5 py-24 sm:px-8 sm:py-28 lg:px-12"
        >
          <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="type-meta text-[#0F4C5C]">Development Approach</p>
            </div>
            <div className="lg:col-span-8">
              <h2 className="type-page-title max-w-3xl text-[#111111]">
                From database architecture to production deployment.
              </h2>
              <div className="type-body mt-8 max-w-2xl space-y-5 text-[#5C5C57]">
                <p>
                  As a founder and developer, I approach software development as
                  a complete process: defining the product, designing relational
                  data structures, building the application, connecting external
                  services and deploying to production.
                </p>
                <p>
                  I pay close attention to database integrity, tenant access
                  boundaries, clear code structure and dependable behaviour in
                  production.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 6. CONTACT */}
        <footer className="px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
          <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="type-meta text-[#0F4C5C]">Contact</p>
            </div>

            <div className="lg:col-span-8">
              <h2 className="type-section text-[#111111]">
                Let&apos;s Work Together
              </h2>
              <p className="type-body mt-4 max-w-lg text-[#5C5C57]">
                Get in touch directly by email or on GitHub.
              </p>

              <div className="mt-8">
                <CopyEmailPill email={OWNER.email} tone="light" />
              </div>

              <div className="type-button mt-10 flex flex-wrap items-center gap-3 text-[#111111]">
                <a
                  href={OWNER.socials.github.href}
                  target="_blank"
                  rel="noreferrer"
                  className="border border-[#111111] px-4 py-2 transition-colors hover:bg-[#111111] hover:text-[#FAFAF7]"
                >
                  GitHub: {OWNER.socials.github.handle}
                </a>
                <Link
                  href={OWNER.resume.route}
                  className="border border-[#111111]/25 px-4 py-2 transition-colors hover:border-[#111111]"
                >
                  Download Resume
                </Link>
                <Link
                  href="/creative"
                  className="border border-[#111111]/25 px-4 py-2 transition-colors hover:border-[#111111]"
                >
                  Creative Studio
                </Link>
                <Link
                  href="/"
                  className="border border-[#111111]/25 px-4 py-2 transition-colors hover:border-[#111111]"
                >
                  Home
                </Link>
              </div>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
