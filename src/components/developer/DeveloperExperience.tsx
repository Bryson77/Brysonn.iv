"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Download, Link2 } from "lucide-react";
import {
  CREDENTIALS,
  DEV_APPROACH_PILLARS,
  DEV_HARDWARE_LEARNING,
  DEV_PRODUCTS,
  DEV_SKILLS,
  DEV_TECH_GROUPS,
  OWNER,
  PORTRAIT_ASSETS,
  type DevProductData,
} from "@/data/portfolio";
import { resolveMediaUrl } from "@/lib/media";
import { AssetFrame } from "@/components/AssetFrame";
import { CredentialDisplay } from "@/components/CredentialDisplay";
import { SiteFooter } from "@/components/SiteFooter";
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
    "hooked-by-mel": 0,
    estavo: 0,
    saktus: 0,
    neudanii: 0,
  });

  return (
    <div className="min-h-dvh overflow-x-clip bg-[#FFFFFF] text-[#111111]">
      <SiteNavigation variant="home" />

      <main id="main-content">
        {/* 1. INTRODUCTION */}
        <section className="border-b border-[#111111]/12 px-5 pb-20 pt-28 sm:px-8 lg:px-12 lg:pb-24 lg:pt-32">
          <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-14 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="type-meta text-[#E5241D]">
                Computer Science Student · Founder · {OWNER.certification}
              </p>

              <h1 className="type-display mt-5 text-[#111111]">
                {OWNER.fullName}
              </h1>

              <p className="type-heading-sm mt-4 text-[#E5241D]">
                Build. Ship. Innovate.
              </p>

              <div className="type-body mt-7 max-w-xl space-y-4 text-[#404045]">
                <p>
                  I&apos;m a computer science student and founder focused on
                  building practical software, designing solid application
                  systems, and taking them cleanly into production.
                </p>
                <p>
                  I founded Cohryn and Estavo, built Saktus, and engineered web
                  platforms for Hooked by Mel and Neudanii. Most of my work
                  focuses on multi-tenant SaaS platforms, e-commerce
                  infrastructure, web apps, and cloud systems.
                </p>
                <p>
                  I work across application development, relational databases,
                  API integrations, system architecture, and cloud deployment,
                  and recently started exploring ESP32 and mini electronics.
                  Day to day, I build with TypeScript, Next.js, React, React
                  Native, PostgreSQL, Supabase, Cloudflare, and AWS.
                </p>
                <p className="font-medium text-[#111111]">
                  {OWNER.awsCredential} · CCNA: Introduction to Networks ·{" "}
                  {OWNER.awsStatus}.
                </p>
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  className="type-button inline-flex items-center gap-2 bg-[#111111] px-6 py-3.5 text-[#FFFFFF] transition-colors hover:bg-[#E5241D]"
                >
                  <span>Explore Projects</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <Link
                  href={OWNER.resume.route}
                  className="type-button inline-flex items-center gap-2 border border-[#111111] px-5 py-3.5 text-[#111111] transition-colors hover:bg-[#111111] hover:text-[#FFFFFF]"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Download Resume</span>
                </Link>
                <a
                  href="#contact"
                  className="type-button inline-flex items-center gap-2 border border-[#E5241D] px-5 py-3.5 text-[#E5241D] transition-colors hover:bg-[#E5241D] hover:text-[#FFFFFF]"
                >
                  <span>Let&apos;s Connect</span>
                </a>
              </div>

              <div className="mt-12 grid max-w-3xl grid-cols-2 gap-6 border-t border-[#111111]/12 pt-6 sm:grid-cols-3 lg:grid-cols-5">
                {DEV_PRODUCTS.map((p) => (
                  <a
                    key={p.slug}
                    href={`#project-${p.slug}`}
                    className="group transition-colors hover:text-[#E5241D]"
                  >
                    <p
                      className={`type-meta ${
                        p.systemLayer ? "text-[#E5241D]" : "text-[#404045]"
                      }`}
                    >
                      {p.systemLayer || p.liveLabel || "Product"}
                    </p>
                    <p className="type-caption mt-1 font-medium text-[#111111] group-hover:text-[#E5241D]">
                      {p.name}
                    </p>
                  </a>
                ))}
              </div>
            </div>

            <div className="flex justify-center lg:col-span-5 lg:justify-end">
              <div className="w-full max-w-[380px] border border-[#111111]/12 bg-[#F5F5F5]">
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

        {/* 2. ENGINEERING CAPABILITIES */}
        <section
          id="capabilities"
          className="scroll-mt-20 border-b border-[#111111]/12 px-5 py-24 sm:px-8 sm:py-32 lg:px-12"
        >
          <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="type-section text-[#111111]">
                Engineering Capabilities
              </h2>
              <p className="type-supporting mt-4 max-w-sm text-[#404045]">
                My work covers designing, building, and shipping complete
                software systems. These are the core areas I work in across my
                own products and client projects.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-x-12 gap-y-12 sm:grid-cols-2 lg:col-span-8">
              {DEV_SKILLS.map((skill, idx) => {
                const isLastOdd =
                  idx === DEV_SKILLS.length - 1 && DEV_SKILLS.length % 2 === 1;
                return (
                  <div
                    key={skill.area}
                    className={`border-t border-[#111111]/15 pt-6 ${
                      isLastOdd ? "sm:col-span-2" : ""
                    }`}
                  >
                    <h3 className="type-heading-sm text-[#111111]">
                      {skill.area}
                    </h3>
                    <p
                      className={`type-supporting mt-3 text-[#404045] ${
                        isLastOdd ? "max-w-2xl" : ""
                      }`}
                    >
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
                            className="h-4 w-4 shrink-0 text-[#E5241D]"
                          />
                          <span>{item.label}</span>
                        </span>
                      ))}
                    </div>

                    <ul
                      className={`type-caption mt-5 text-[#111111] ${
                        isLastOdd
                          ? "grid grid-cols-1 gap-x-10 gap-y-2 sm:grid-cols-2"
                          : "space-y-2"
                      }`}
                    >
                      {skill.capabilities.map((cap) => (
                        <li key={cap} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#E5241D]"
                          />
                          <span>{cap}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. TECHNICAL STACK */}
        <section
          id="technologies"
          className="scroll-mt-20 border-b border-[#111111]/12 px-5 py-24 sm:px-8 sm:py-28 lg:px-12"
        >
          <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="type-section text-[#111111]">Technical Stack</h2>
              <p className="type-supporting mt-4 max-w-sm text-[#404045]">
                The languages, frameworks, and cloud services I use across my
                projects.
              </p>
            </div>

            <div className="divide-y divide-[#111111]/12 border-t border-[#111111]/12 lg:col-span-8 lg:border-t-0">
              {DEV_TECH_GROUPS.map((group) => (
                <div
                  key={group.discipline}
                  className="grid grid-cols-1 gap-6 py-9 first:pt-0 sm:grid-cols-12"
                >
                  <p className="type-meta text-[#404045] sm:col-span-4">
                    {group.discipline}
                  </p>
                  <div className="sm:col-span-8">
                    <ul className="grid grid-cols-1 gap-x-10 gap-y-6 sm:grid-cols-2">
                      {group.items.map((tech) => (
                        <li
                          key={`${group.discipline}-${tech.name}`}
                          className="flex items-start gap-3.5"
                        >
                          <TechBrandMark
                            id={tech.id}
                            className="mt-0.5 h-5 w-5 shrink-0 text-[#E5241D]"
                          />
                          <div>
                            <p className="type-supporting font-medium text-[#111111]">
                              {tech.name}
                            </p>
                            <p className="type-caption mt-1 text-[#404045]">
                              {tech.role}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ul>

                    {group.discipline === "Hardware & Embedded" ? (
                      <div className="mt-6 grid grid-cols-1 gap-4 border-t border-[#111111]/10 pt-5 sm:grid-cols-12 sm:items-center">
                        <div className="border border-[#111111]/15 bg-[#111111] p-3 sm:col-span-7">
                          <img
                            src={resolveMediaUrl(
                              DEV_HARDWARE_LEARNING.boardSvg.src
                            )}
                            alt={DEV_HARDWARE_LEARNING.boardSvg.alt}
                            width={1024}
                            height={512}
                            loading="lazy"
                            className="h-auto w-full object-contain"
                          />
                        </div>
                        <div className="flex items-center gap-4 sm:col-span-5">
                          <div className="w-20 shrink-0 border border-[#111111]/15 bg-[#F5F5F5]">
                            <AssetFrame
                              slot={DEV_HARDWARE_LEARNING.benchPhoto}
                              surface="home"
                              aspectClassName="aspect-[3/4]"
                              imageClassName="object-cover"
                              sizes="80px"
                            />
                          </div>
                          <div>
                            <p className="type-meta text-[#E5241D]">
                              {DEV_HARDWARE_LEARNING.status}
                            </p>
                            <p className="type-caption mt-1 text-[#404045]">
                              ESP-WROOM-32 pinout &amp; bench setup.
                            </p>
                            <a
                              href="#project-hardware-learning"
                              className="type-button link-underline mt-2 inline-flex items-center gap-1 text-[#111111]"
                            >
                              <span>View learning lab</span>
                              <ArrowUpRight
                                className="h-3.5 w-3.5"
                                aria-hidden="true"
                              />
                            </a>
                          </div>
                        </div>
                      </div>
                    ) : null}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. CERTIFICATIONS & BADGES */}
        <section
          id="credentials"
          className="scroll-mt-20 border-b border-[#111111]/12 px-5 py-24 sm:px-8 sm:py-28 lg:px-12"
        >
          <div className="mx-auto max-w-[1440px]">
            <div className="max-w-2xl pb-12">
              <p className="type-meta text-[#E5241D]">Credentials</p>
              <h2 className="type-section mt-3 text-[#111111]">
                Certifications &amp; Badges
              </h2>
              <p className="type-supporting mt-4 text-[#404045]">
                Verified cloud, networking, and AWS student community
                credentials, shown as issued.
              </p>
              <p className="type-meta mt-3 text-[#111111]">
                {OWNER.awsStatus}.
              </p>
            </div>

            <CredentialDisplay
              items={CREDENTIALS}
              accentClassName="text-[#E5241D]"
            />
          </div>
        </section>

        {/* 5. SELECTED PROJECTS */}
        <section
          id="projects"
          className="scroll-mt-20 border-b border-[#111111]/12 px-5 py-24 sm:px-8 sm:py-32 lg:px-12"
        >
          <div className="mx-auto max-w-[1440px]">
            <div className="border-b border-[#111111]/12 pb-8">
              <h2 className="type-section text-[#111111]">Selected Projects</h2>
              <p className="type-supporting mt-3 max-w-2xl text-[#404045]">
                Software products and platforms I&apos;ve designed, built, and
                shipped.
              </p>
            </div>

            <div className="mt-16 space-y-24 sm:mt-20 sm:space-y-28">
              {DEV_PRODUCTS.map((product, index) => {
                const desktopScreens = product.screens.filter(
                  (s) => s.viewport === "Desktop"
                );
                const activeIdx = selectedScreens[product.slug] ?? 0;
                const activeDesktop =
                  desktopScreens[activeIdx] || desktopScreens[0];

                return (
                  <div key={product.slug}>
                    {product.slug === "hooked-by-mel" ? (
                      <div className="mb-10 border-t-2 border-[#E5241D]/30 pt-8">
                        <div className="inline-flex items-center gap-2 border border-[#E5241D]/30 bg-[#E5241D]/8 px-3.5 py-1.5 text-[#E5241D]">
                          <Link2
                            className="h-3.5 w-3.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span className="type-meta">
                            Linked System · E-Commerce Layer (Cohryn) ↔
                            Storefront (Hooked by Mel)
                          </span>
                        </div>
                      </div>
                    ) : null}

                    <article
                      id={`project-${product.slug}`}
                      className={`scroll-mt-24 ${
                        index > 0 && product.slug !== "hooked-by-mel"
                          ? "border-t border-[#111111]/12 pt-20 sm:pt-24"
                          : ""
                      }`}
                    >
                      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
                        <div className="lg:col-span-5">
                          <div className="flex flex-wrap items-center gap-3">
                            <ProductLogo product={product} />
                            <span className="type-meta text-[#E5241D]">
                              {product.category}
                            </span>
                            {product.systemLayer ? (
                              <span className="type-meta border border-[#E5241D]/30 bg-[#E5241D]/8 px-2.5 py-0.5 text-[#E5241D]">
                                {product.systemLayer}
                              </span>
                            ) : null}
                          </div>
                          <h3 className="type-section mt-4 text-[#111111]">
                            {product.name}
                          </h3>
                          <p className="type-body mt-4 max-w-md text-[#404045]">
                            {product.tagline}
                          </p>
                        </div>

                        <div className="flex flex-col justify-between gap-6 lg:col-span-6 lg:col-start-7">
                          <div className="type-body max-w-xl space-y-3 text-[#404045]">
                            <p>{product.summary}</p>
                            {product.secondarySummary ? (
                              <p className="text-[#111111]">
                                {product.secondarySummary}
                              </p>
                            ) : null}
                            {product.tertiarySummary ? (
                              <p>{product.tertiarySummary}</p>
                            ) : null}
                          </div>

                          {product.linkedProject ? (
                            <div className="border border-[#111111]/12 bg-[#F5F5F5]/75 px-4 py-3.5">
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className="type-meta inline-flex items-center gap-1.5 text-[#E5241D]">
                                  <Link2
                                    className="h-3.5 w-3.5 shrink-0"
                                    aria-hidden="true"
                                  />
                                  <span>
                                    Linked {product.linkedProject.relation}:{" "}
                                    {product.linkedProject.name}
                                  </span>
                                </span>
                                <div className="type-meta flex flex-wrap items-center gap-3">
                                  <a
                                    href={`#project-${product.linkedProject.slug}`}
                                    className="link-underline text-[#111111]"
                                  >
                                    {product.slug === "cohryn"
                                      ? "View below"
                                      : "View above"}
                                  </a>
                                  <Link
                                    href={`/developer/${product.linkedProject.slug}`}
                                    className="link-underline text-[#E5241D]"
                                  >
                                    Case Study
                                  </Link>
                                  {product.linkedProject.liveUrl ? (
                                    <a
                                      href={product.linkedProject.liveUrl}
                                      target="_blank"
                                      rel="noreferrer"
                                      className="link-underline inline-flex items-center gap-1 text-[#404045] hover:text-[#111111]"
                                    >
                                      <span>
                                        {product.linkedProject.liveLabel ||
                                          product.linkedProject.name}
                                      </span>
                                      <ArrowUpRight
                                        className="h-3 w-3"
                                        aria-hidden="true"
                                      />
                                    </a>
                                  ) : null}
                                </div>
                              </div>
                              <p className="type-caption mt-1.5 text-[#404045]">
                                {product.linkedProject.summary}
                              </p>
                            </div>
                          ) : null}

                          <div className="flex flex-wrap items-center gap-3">
                            <Link
                              href={`/developer/${product.slug}`}
                              className="type-button inline-flex items-center gap-2 bg-[#111111] px-5 py-2.5 text-[#FFFFFF] transition-colors hover:bg-[#E5241D]"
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
                                className="type-button inline-flex items-center gap-1.5 border border-[#111111] px-4 py-2.5 text-[#111111] transition-colors hover:bg-[#111111] hover:text-[#FFFFFF]"
                              >
                                <span>
                                  {product.liveLabel || product.liveUrl}
                                </span>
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
                                      ? "bg-[#111111] text-[#FFFFFF]"
                                      : "text-[#404045] hover:text-[#111111]"
                                  }`}
                                >
                                  {screen.label}
                                </button>
                              );
                            })}
                          </div>
                        ) : (
                          <span className="type-meta text-[#404045]">
                            {activeDesktop?.label || "Desktop Preview"}
                          </span>
                        )}

                        <p className="type-meta text-[#404045]">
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
                                  activeDesktop.slot.height >=
                                2.16
                                  ? "aspect-[1866/843]"
                                  : activeDesktop.slot.width /
                                        activeDesktop.slot.height >
                                      1.8
                                    ? "aspect-[1919/909]"
                                    : "aspect-[16/10]"
                              }
                              imageClassName="object-cover object-top"
                              sizes="(max-width: 1024px) 94vw, 90vw"
                            />
                          </div>
                          <figcaption className="type-caption mt-3 text-[#404045]">
                            {activeDesktop.caption}
                          </figcaption>
                        </figure>
                      ) : null}

                      {/* Engineering Contributions */}
                      {product.productDecisions?.length ? (
                        <div className="mt-12 grid grid-cols-1 gap-8 border-t border-[#111111]/12 pt-10 lg:grid-cols-12">
                          <div className="lg:col-span-4">
                            <p className="type-meta text-[#E5241D]">
                              Engineering Contributions
                            </p>
                            <p className="type-caption mt-2 text-[#404045]">
                              {product.stack.join(" · ")}
                            </p>
                          </div>

                          <ul className="type-supporting grid grid-cols-1 gap-x-10 gap-y-4 text-[#111111] sm:grid-cols-2 lg:col-span-8">
                            {product.productDecisions.map((decision) => (
                              <li
                                key={decision}
                                className="flex items-start gap-2.5"
                              >
                                <span
                                  aria-hidden="true"
                                  className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-[#E5241D]"
                                />
                                <span>{decision}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ) : null}
                    </article>
                  </div>
                );
              })}

              <article
                id="project-hardware-learning"
                className="scroll-mt-24 border-t border-[#111111]/12 pt-20 sm:pt-24"
              >
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
                  <div className="lg:col-span-5">
                    <span className="type-meta inline-block border border-[#E5241D]/30 bg-[#E5241D]/8 px-2.5 py-0.5 text-[#E5241D]">
                      {DEV_HARDWARE_LEARNING.status}
                    </span>
                    <h3 className="type-section mt-4 text-[#111111]">
                      {DEV_HARDWARE_LEARNING.title}
                    </h3>
                    <p className="type-body mt-4 max-w-md text-[#404045]">
                      {DEV_HARDWARE_LEARNING.tagline}
                    </p>
                  </div>

                  <div className="flex flex-col justify-between gap-5 lg:col-span-6 lg:col-start-7">
                    <p className="type-body max-w-xl text-[#404045]">
                      {DEV_HARDWARE_LEARNING.summary}
                    </p>
                    <p className="type-meta text-[#404045]">
                      {DEV_HARDWARE_LEARNING.stack.join(" · ")}
                    </p>
                  </div>
                </div>

                <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
                  <figure className="lg:col-span-5">
                    <div className="border border-[#111111]/15 bg-[#F5F5F5]">
                      {DEV_HARDWARE_LEARNING.benchVideoSrc ? (
                        <video
                          poster={resolveMediaUrl(
                            DEV_HARDWARE_LEARNING.benchPhoto.src || ""
                          )}
                          src={resolveMediaUrl(
                            DEV_HARDWARE_LEARNING.benchVideoSrc
                          )}
                          playsInline
                          muted
                          loop
                          controls
                          className="aspect-[3/4] w-full object-cover"
                        />
                      ) : (
                        <AssetFrame
                          slot={DEV_HARDWARE_LEARNING.benchPhoto}
                          surface="home"
                          aspectClassName="aspect-[3/4]"
                          imageClassName="object-cover"
                          sizes="(max-width: 1024px) 92vw, 38vw"
                        />
                      )}
                    </div>
                    <figcaption className="type-caption mt-3 text-[#404045]">
                      {DEV_HARDWARE_LEARNING.benchPhoto.label}
                    </figcaption>
                  </figure>

                  <figure className="lg:col-span-7">
                    <div className="border border-[#111111]/15 bg-[#111111] p-6 sm:p-10">
                      <img
                        src={resolveMediaUrl(DEV_HARDWARE_LEARNING.boardSvg.src)}
                        alt={DEV_HARDWARE_LEARNING.boardSvg.alt}
                        width={1024}
                        height={512}
                        loading="lazy"
                        className="h-auto w-full object-contain"
                      />
                    </div>
                    <figcaption className="type-caption mt-3 text-[#404045]">
                      Espressif ESP-WROOM-32 development board reference
                    </figcaption>
                  </figure>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* 6. DEVELOPMENT APPROACH */}
        <section
          id="approach"
          className="px-5 py-24 sm:px-8 sm:py-28 lg:px-12"
        >
          <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="type-meta text-[#E5241D]">Development Approach</p>
            </div>
            <div className="lg:col-span-8">
              <h2 className="type-page-title max-w-3xl text-[#111111]">
                From product requirements to deployed software.
              </h2>
              <div className="type-body mt-8 max-w-2xl space-y-5 text-[#404045]">
                <p>
                  For me, software development goes well beyond writing code.
                </p>
                <p>
                  A typical build starts with understanding the real problem and
                  defining clear requirements, then planning the architecture,
                  modelling the data, building features, connecting external
                  services, and shipping to production.
                </p>
                <p className="font-medium text-[#111111]">
                  Five things I focus on in every build:
                </p>
              </div>

              <dl className="mt-6 max-w-2xl divide-y divide-[#111111]/12 border-y border-[#111111]/12">
                {DEV_APPROACH_PILLARS.map((pillar) => (
                  <div
                    key={pillar.title}
                    className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-12 sm:gap-6"
                  >
                    <dt className="type-supporting font-medium text-[#111111] sm:col-span-4">
                      {pillar.title}
                    </dt>
                    <dd className="type-supporting text-[#404045] sm:col-span-8">
                      {pillar.detail}
                    </dd>
                  </div>
                ))}
              </dl>

              <p className="type-body mt-6 max-w-2xl text-[#404045]">
                I also use AI coding tools as part of my everyday workflow,
                guided by clear technical specs, careful code review, and
                thorough validation.
              </p>
            </div>
          </div>
        </section>

        {/* 7. LET'S CONNECT */}
        <SiteFooter
          variant="light"
          scope="developer"
          id="contact"
          eyebrow="Let's Connect"
          heading="Have a project in mind?"
          description={[
            "I enjoy software development, agentic-driven engineering, cloud infrastructure, and system architecture, and I'm always open to building useful products.",
            "If you have a project, collaboration, or technical question in mind, send a message below or reach out directly.",
          ]}
        />
      </main>
    </div>
  );
}
