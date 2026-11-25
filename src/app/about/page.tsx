import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Award, Download } from "lucide-react";
import {
  ABOUT_PERSONAL_PHOTOS,
  CREDENTIALS,
  OWNER,
  PORTRAIT_ASSETS,
} from "@/data/portfolio";
import { resolveMediaUrl } from "@/lib/media";
import { buildAboutGraph, buildPageMetadata } from "@/lib/seo";
import { AssetFrame } from "@/components/AssetFrame";
import { CredentialDisplay } from "@/components/CredentialDisplay";
import { JsonLd } from "@/components/JsonLd";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteNavigation } from "@/components/SiteNavigation";

export const metadata: Metadata = buildPageMetadata({
  title: "About",
  description:
    "About Bryson Mabilo, founder of Cohryn and Estavo, creator of Saktus, and full-stack software developer based in South Africa. AWS Academy Cloud Foundations, Cisco CCNA: Introduction to Networks, working towards AWS Certified Cloud Practitioner.",
  path: "/about",
  type: "profile",
  image: PORTRAIT_ASSETS.aboutEditorial.src
    ? {
        url: PORTRAIT_ASSETS.aboutEditorial.src,
        width: PORTRAIT_ASSETS.aboutEditorial.width,
        height: PORTRAIT_ASSETS.aboutEditorial.height,
        alt: PORTRAIT_ASSETS.aboutEditorial.alt,
      }
    : undefined,
});

export default function AboutPage() {
  return (
    <>
      <JsonLd data={buildAboutGraph()} />
      <div className="min-h-dvh bg-[#FFFFFF] text-[#111111]">
      <SiteNavigation variant="home" />

      <main
        id="main-content"
        className="mx-auto max-w-[1440px] px-5 pb-28 pt-28 sm:px-8 sm:pt-36 lg:px-12"
      >
        {/* Introduction */}
        <section className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="type-meta text-[#0F4C5C]">About</p>
            <h1 className="type-page-title mt-5 text-[#111111]">
              Founder &amp; Software Developer
            </h1>

            <div className="type-body mt-10 max-w-xl space-y-5 text-[#5C5C57]">
              <p>
                I&apos;m{" "}
                <strong className="font-medium text-[#111111]">
                  {OWNER.fullName}
                </strong>
                , a founder and full-stack software developer based in{" "}
                {OWNER.location}.
              </p>
              <p>
                I build and run software products from database design through
                to production deployment, working mostly with TypeScript,
                Next.js, React Native, PostgreSQL, Supabase, Cloudflare, and
                AWS.
              </p>
              <p>
                I founded{" "}
                <strong className="font-medium text-[#111111]">Cohryn</strong>,
                a multi-tenant e-commerce platform powering{" "}
                <strong className="font-medium text-[#111111]">
                  Hooked by Mel
                </strong>
                &apos;s live storefront, as well as{" "}
                <strong className="font-medium text-[#111111]">Estavo</strong>, a
                B2B SaaS platform for residential estates. I also built{" "}
                <strong className="font-medium text-[#111111]">Saktus</strong>,
                a student study web app used by 40 active students.
              </p>
              <p>
                Outside of software, I run a separate creative practice in the{" "}
                <Link
                  href="/creative"
                  className="link-underline font-medium text-[#111111]"
                >
                  Creative Studio
                </Link>{" "}
                under{" "}
                <strong className="font-medium text-[#111111]">
                  @{OWNER.handle}
                </strong>
                .
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-5">
            <AssetFrame
              slot={PORTRAIT_ASSETS.aboutEditorial}
              surface="home"
              priority
              aspectClassName="aspect-[3/4]"
            />
            {ABOUT_PERSONAL_PHOTOS.map((slot) => (
              <AssetFrame
                key={slot.dropPath}
                slot={slot}
                surface="home"
                aspectClassName="aspect-[3/4]"
              />
            ))}
          </div>
        </section>

        {/* Background */}
        <section className="mt-24 grid grid-cols-1 gap-10 border-t border-[#111111]/12 pt-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="type-section text-[#111111]">Background</h2>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <div className="flex max-w-2xl flex-col gap-5 sm:flex-row sm:items-start">
              <img
                src={resolveMediaUrl(
                  "/assets/credentials/aws-sbg-core-team-badge.png"
                )}
                alt="AWS Student Builder Group Core Team Member official badge"
                width={88}
                height={88}
                loading="lazy"
                className="h-[88px] w-[88px] shrink-0 border border-[#111111]/12 object-cover"
              />
              <p className="type-body max-w-xl text-[#5C5C57]">
                I&apos;m the {OWNER.awsRole} for the{" "}
                <strong className="font-medium text-[#111111]">
                  AWS Student Builder Group at Tshwane University of Technology
                </strong>
                , where I help organise student workshops and events around
                cloud computing, software development, and emerging tech.
              </p>
            </div>

            <dl className="mt-8 grid max-w-xl grid-cols-1 gap-6 border-t border-[#111111]/12 pt-6 sm:grid-cols-2">
              <div>
                <dt className="type-meta text-[#5C5C57]">Role</dt>
                <dd className="type-supporting mt-1 inline-flex items-center gap-2 font-medium text-[#111111]">
                  <Award
                    className="h-4 w-4 shrink-0 text-[#0F4C5C]"
                    aria-hidden="true"
                  />
                  <span>{OWNER.certification}</span>
                </dd>
              </div>
              <div>
                <dt className="type-meta text-[#5C5C57]">AWS Progress</dt>
                <dd className="type-supporting mt-1 font-medium text-[#111111]">
                  {OWNER.awsStatus}
                </dd>
              </div>
            </dl>

            <div className="mt-8">
              <Link
                href={OWNER.resume.route}
                className="type-button inline-flex items-center gap-2 bg-[#111111] px-5 py-2.5 text-[#FFFFFF] transition-colors hover:bg-[#0F4C5C]"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Download Resume</span>
              </Link>
            </div>
          </div>
        </section>

        {/* Certifications */}
        <section className="mt-24 border-t border-[#111111]/12 pt-16">
          <div className="max-w-2xl pb-12">
            <p className="type-meta text-[#0F4C5C]">Verified Credentials</p>
            <h2 className="type-section mt-3 text-[#111111]">Certifications</h2>
            <p className="type-supporting mt-4 text-[#5C5C57]">
              Verified cloud and networking certifications, shown as issued.
            </p>
          </div>
          <CredentialDisplay
            items={CREDENTIALS.filter((c) => c.imageFormat === "certificate")}
          />
        </section>

        {/* Areas of Practice */}
        <section className="mt-24 grid grid-cols-1 gap-10 border-t border-[#111111]/12 pt-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="type-section text-[#111111]">Areas of Practice</h2>
          </div>

          <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
            <div className="flex flex-col justify-between border-t border-[#111111]/15 pt-6">
              <div>
                <h3 className="type-heading-sm text-[#111111]">
                  Founder &amp; Software Development
                </h3>
                <p className="type-body mt-3 text-[#5C5C57]">
                  Product architecture, full-stack web and mobile applications,
                  multi-tenant PostgreSQL and Supabase systems, payment
                  integrations and cloud infrastructure.
                </p>
              </div>
              <Link
                href="/developer"
                className="link-underline type-button mt-7 inline-flex w-fit items-center gap-1.5 text-[#111111]"
              >
                <span>Developer Portfolio</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="flex flex-col justify-between border-t border-[#111111]/15 pt-6">
              <div>
                <h3 className="type-heading-sm text-[#111111]">
                  Creative Studio
                </h3>
                <p className="type-body mt-3 text-[#5C5C57]">
                  Web design, graphic posters, Amapiano DJing, modelling, and
                  event photography under @{OWNER.handle} live in their own
                  Creative Studio.
                </p>
              </div>
              <Link
                href="/creative"
                className="link-underline type-button mt-7 inline-flex w-fit items-center gap-1.5 text-[#111111]"
              >
                <span>Creative Studio</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

      </main>

      <SiteFooter
        variant="light"
        scope="all"
        id="contact"
        eyebrow="Let's Work Together"
        heading="Have a project or booking in mind?"
        description={[
          "I build practical software products with agentic-driven development and enjoy working with teams that value clean engineering and solid execution.",
        ]}
      />
      </div>
    </>
  );
}
