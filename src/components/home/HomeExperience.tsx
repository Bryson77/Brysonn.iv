"use client";

import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, Download } from "lucide-react";
import { DEV_PRODUCTS, OWNER, PORTRAIT_ASSETS } from "@/data/portfolio";
import { AssetFrame } from "@/components/AssetFrame";
import { CohrynBrandMark } from "@/components/TechBrandMarks";
import { SiteNavigation } from "@/components/SiteNavigation";

export function HomeExperience() {
  const cohrynScreen = DEV_PRODUCTS[0]?.screens[0]?.slot;

  return (
    <div className="min-h-dvh bg-[#FAFAF7] text-[#111111]">
      <SiteNavigation variant="home" />

      <main id="main-content">
        {/* HERO */}
        <section
          id="home-hero"
          className="flex min-h-[calc(100dvh-2rem)] flex-col justify-between overflow-x-clip px-5 pb-12 pt-28 sm:px-8 lg:px-12 lg:pt-32"
        >
          <div className="mx-auto my-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-12 py-6 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-5 lg:pr-4">
              <p className="type-meta mb-5 text-[#0F4C5C]">
                Founder &amp; Software Developer
              </p>

              <h1 className="type-display text-[#111111]">Bryson Mabilo</h1>

              <div className="type-body mt-8 max-w-md space-y-4 text-[#111111]">
                <p>
                  Founder of Cohryn and Estavo, and creator of Saktus. I design,
                  build and ship full-stack software platforms across
                  multi-tenant e-commerce, residential estate SaaS and student
                  productivity.
                </p>
                <p className="text-[#5C5C57]">
                  Based in {OWNER.location}. Focused on TypeScript, Next.js,
                  relational databases and cloud infrastructure — with a
                  separate creative space under @{OWNER.handle}.
                </p>
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-3">
                <Link
                  href="/developer"
                  className="type-button inline-flex items-center gap-1.5 border border-[#111111] px-4 py-2.5 text-[#111111] transition-colors hover:bg-[#111111] hover:text-[#FAFAF7]"
                >
                  <span>Developer Portfolio</span>
                  <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <Link
                  href="/creative"
                  className="type-button inline-flex items-center gap-1.5 border border-[#111111] px-4 py-2.5 text-[#111111] transition-colors hover:bg-[#111111] hover:text-[#FAFAF7]"
                >
                  <span>Creative Studio</span>
                  <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <Link
                  href="/contact"
                  className="type-button inline-flex items-center gap-1.5 border border-[#0F4C5C] px-4 py-2.5 text-[#0F4C5C] transition-colors hover:bg-[#0F4C5C] hover:text-[#FAFAF7]"
                >
                  <span>Let&apos;s Connect</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <Link
                  href={OWNER.resume.route}
                  className="type-button inline-flex items-center gap-1.5 border border-[#111111]/25 px-4 py-2.5 text-[#5C5C57] transition-colors hover:border-[#111111] hover:text-[#111111]"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Download Resume</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 lg:col-start-7">
              <div className="mx-auto max-w-[460px] lg:ml-auto lg:mr-0">
                <AssetFrame
                  slot={PORTRAIT_ASSETS.homeHero}
                  surface="home"
                  priority
                  aspectClassName="aspect-[3/4]"
                  sizes="(max-width: 1024px) 92vw, 460px"
                />
              </div>
            </div>
          </div>

          <div className="mx-auto flex w-full max-w-[1440px] flex-col items-start justify-between gap-4 border-t border-[#111111]/12 pt-5 sm:flex-row sm:items-center">
            <p className="type-caption text-[#5C5C57]">
              South Africa · Founder &amp; Software Developer
            </p>

            <div className="type-caption flex flex-wrap items-center gap-6 font-medium text-[#111111]">
              <a
                href={OWNER.socials.github.href}
                target="_blank"
                rel="noreferrer"
                className="link-underline"
              >
                GitHub: {OWNER.socials.github.handle}
              </a>
              <a
                href={OWNER.socials.instagram.href}
                target="_blank"
                rel="noreferrer"
                className="link-underline"
              >
                Instagram: {OWNER.socials.instagram.handle}
              </a>
              <a href={`mailto:${OWNER.email}`} className="link-underline">
                {OWNER.email}
              </a>
            </div>
          </div>
        </section>

        {/* INTRODUCTION */}
        <section className="border-t border-[#111111]/12 px-5 py-24 sm:px-8 sm:py-32 lg:px-12">
          <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="type-meta text-[#5C5C57]">About</p>
            </div>
            <div className="lg:col-span-7 lg:col-start-6">
              <h2 className="type-section text-[#111111]">
                Founder-led software development.
              </h2>
              <div className="type-body mt-8 max-w-xl space-y-5 text-[#5C5C57]">
                <p>
                  I build software companies and digital products from the
                  ground up — from relational database design and backend APIs
                  to production cloud deployment.
                </p>
                <p>
                  Through Cohryn, Estavo and Saktus, my focus is multi-tenant
                  web platforms, PostgreSQL and Supabase systems, payment
                  integrations and serverless cloud infrastructure on Cloudflare
                  and AWS.
                </p>
                <p className="font-medium text-[#111111]">
                  Alongside software development, I keep a separate creative
                  practice in the Creative Studio.
                </p>
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-6">
                <Link
                  href="/about"
                  className="link-underline type-button text-[#111111]"
                >
                  About Bryson
                </Link>
                <Link
                  href={OWNER.resume.route}
                  className="link-underline type-button inline-flex items-center gap-1.5 text-[#111111]"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Download Resume</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* DEDICATED PORTFOLIOS */}
        <section className="px-5 pb-24 sm:px-8 sm:pb-32 lg:px-12">
          <div className="mx-auto max-w-[1440px] space-y-14 sm:space-y-16">
            {/* Developer Portfolio (Light Aesthetic Preview matching /developer) */}
            <article className="grid grid-cols-1 overflow-hidden border border-[#111111]/12 bg-[#F2F1EC] text-[#111111] lg:grid-cols-12">
              <div className="flex flex-col justify-between p-8 sm:p-12 lg:col-span-5 lg:p-14">
                <div>
                  <p className="type-meta text-[#0F4C5C]">
                    Founder &amp; Software Development
                  </p>
                  <h2 className="type-section mt-4 text-[#111111]">
                    Developer Portfolio
                  </h2>
                  <p className="type-body mt-6 max-w-md text-[#5C5C57]">
                    Multi-tenant software platforms I founded and built across
                    e-commerce, residential estate management and student
                    productivity.
                  </p>
                </div>

                <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[#111111]/12 pt-6">
                  <div className="type-caption flex items-center gap-2.5 text-[#5C5C57]">
                    <CohrynBrandMark size={22} />
                    <span>Cohryn · Estavo · Saktus · Hooked by Mel</span>
                  </div>
                  <Link
                    href="/developer"
                    className="type-button inline-flex items-center gap-2 bg-[#111111] px-6 py-3 text-[#FAFAF7] transition-colors hover:bg-[#0F4C5C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F4C5C]"
                  >
                    <span>Developer Portfolio</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div className="border-t border-[#111111]/12 bg-white p-6 sm:p-10 lg:col-span-7 lg:border-l lg:border-t-0">
                {cohrynScreen ? (
                  <AssetFrame
                    slot={cohrynScreen}
                    surface="home"
                    aspectClassName="aspect-[16/10]"
                    imageClassName="object-cover object-top"
                    sizes="(max-width: 1024px) 92vw, 55vw"
                  />
                ) : null}
              </div>
            </article>

            {/* Creative Portfolio */}
            <article className="grid grid-cols-1 overflow-hidden border border-[#111111]/12 bg-[#F6EFEA] text-[#14100E] lg:grid-cols-12">
              <div className="flex flex-col justify-between p-8 sm:p-12 lg:col-span-6 lg:p-14">
                <div>
                  <p className="type-meta text-[#E5241D]">Creative Space</p>
                  <h2 className="type-section mt-4 text-[#14100E]">
                    Creative Studio
                  </h2>
                  <p className="type-body mt-6 max-w-md text-[#6B5E58]">
                    A dedicated space for my creative work outside software
                    engineering, published under @{OWNER.handle}.
                  </p>
                </div>

                <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[#14100E]/12 pt-6">
                  <span className="type-caption text-[#6B5E58]">
                    Web Design · Posters · Visual Work
                  </span>
                  <Link
                    href="/creative"
                    className="type-button inline-flex items-center gap-2 bg-[#14100E] px-6 py-3 text-[#F6EFEA] transition-colors hover:bg-[#E5241D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5241D]"
                  >
                    <span>Creative Studio</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div className="grid grid-cols-1 items-center gap-8 bg-[#0B0706] p-8 text-[#F6EFEA] sm:grid-cols-12 sm:p-12 lg:col-span-6">
                <div className="sm:col-span-5">
                  <p className="type-meta text-[#E5241D]">@{OWNER.handle}</p>
                  <p className="type-supporting mt-4 text-[#D8CCC2]">
                    Selected creative work under @{OWNER.handle}.
                  </p>
                </div>
                <div className="sm:col-span-7">
                  <AssetFrame
                    slot={{
                      src: "/assets/creative/photography/bronze-doors-profile.jpg",
                      alt: "Bryson Mabilo creative portrait under @brysonn.iv",
                      width: 1500,
                      height: 2000,
                      dropPath:
                        "public/assets/creative/photography/bronze-doors-profile.jpg",
                      label: "Creative Studio",
                    }}
                    surface="creative"
                    aspectClassName="aspect-[3/4]"
                    sizes="(max-width: 1024px) 90vw, 28vw"
                  />
                </div>
              </div>
            </article>
          </div>
        </section>

        {/* SELECTED WORK */}
        <section className="border-t border-[#111111]/12 px-5 py-24 sm:px-8 sm:py-28 lg:px-12">
          <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="type-section text-[#111111]">Selected Work</h2>
              <div className="mt-8 space-y-3 border-t border-[#111111]/12 pt-6">
                <p className="type-button text-[#111111]">Current Focus</p>
                <p className="type-supporting text-[#5C5C57]">
                  Founder &amp; Product Engineering · Multi-Tenant SaaS &amp;
                  E-Commerce · Relational Databases &amp; Cloud Infrastructure
                </p>
                <p className="type-meta text-[#0F4C5C]">
                  {OWNER.certification}
                </p>
              </div>
            </div>

            <div className="lg:col-span-8">
              <ul className="divide-y divide-[#111111]/12 border-y border-[#111111]/12">
                {DEV_PRODUCTS.map((product) => (
                  <li key={product.slug}>
                    <Link
                      href={`/developer/${product.slug}`}
                      className="group flex flex-col justify-between gap-2 py-6 transition-colors hover:text-[#0F4C5C] sm:flex-row sm:items-baseline"
                    >
                      <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                        <span className="type-subheading text-[#111111] group-hover:text-[#0F4C5C]">
                          {product.name}
                        </span>
                        <span className="type-caption text-[#5C5C57]">
                          {product.category}
                        </span>
                      </div>
                      <span className="type-meta inline-flex items-center gap-2 text-[#5C5C57] group-hover:text-[#0F4C5C]">
                        <span>View Project</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="/creative"
                    className="group flex flex-col justify-between gap-2 py-6 transition-colors hover:text-[#0F4C5C] sm:flex-row sm:items-baseline"
                  >
                    <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                      <span className="type-subheading text-[#111111] group-hover:text-[#0F4C5C]">
                        Bryson Studio / @{OWNER.handle}
                      </span>
                      <span className="type-caption text-[#5C5C57]">
                        Separate Creative Portfolio
                      </span>
                    </div>
                    <span className="type-meta inline-flex items-center gap-2 text-[#5C5C57] group-hover:text-[#0F4C5C]">
                      <span>Creative Studio</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* CONTACT FOOTER */}
        <footer className="border-t border-[#111111]/12 px-5 py-20 sm:px-8 sm:py-24 lg:px-12">
          <div className="mx-auto max-w-[1440px]">
            <h2 className="type-section text-[#111111]">
              Let&apos;s Work Together
            </h2>
            <p className="type-body mt-4 max-w-lg text-[#5C5C57]">
              Reach out by email or connect on GitHub and Instagram.
            </p>
            <a
              href={`mailto:${OWNER.email}`}
              className="mt-6 block break-all text-[clamp(1.35rem,4.5vw,3.5rem)] font-medium leading-[1.05] tracking-[-0.02em] text-[#111111] transition-colors hover:text-[#0F4C5C] sm:break-normal"
            >
              {OWNER.email}
            </a>

            <div className="type-caption mt-12 flex flex-wrap items-center justify-between gap-6 border-t border-[#111111]/12 pt-6 text-[#5C5C57]">
              <div className="flex flex-wrap items-center gap-6">
                <span>
                  © {new Date().getFullYear()} {OWNER.fullName}
                </span>
                <a
                  href={OWNER.socials.github.href}
                  target="_blank"
                  rel="noreferrer"
                  className="link-underline text-[#111111]"
                >
                  GitHub: {OWNER.socials.github.handle}
                </a>
                <a
                  href={OWNER.socials.instagram.href}
                  target="_blank"
                  rel="noreferrer"
                  className="link-underline text-[#111111]"
                >
                  Instagram: {OWNER.socials.instagram.handle}
                </a>
              </div>
              <div className="flex flex-wrap items-center gap-6 text-[#111111]">
                <Link href="/creative" className="link-underline">
                  Creative
                </Link>
                <Link href="/developer" className="link-underline">
                  Developer
                </Link>
                <Link href="/about" className="link-underline">
                  About
                </Link>
                <Link href="/contact" className="link-underline">
                  Contact
                </Link>
                <Link href={OWNER.resume.route} className="link-underline">
                  Download Resume
                </Link>
              </div>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
