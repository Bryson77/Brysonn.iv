import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Award, Download } from "lucide-react";
import {
  ABOUT_PERSONAL_PHOTOS,
  OWNER,
  PORTRAIT_ASSETS,
} from "@/data/portfolio";
import { AssetFrame } from "@/components/AssetFrame";
import { SiteNavigation } from "@/components/SiteNavigation";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Bryson Mabilo — Founder of Cohryn and Estavo, creator of Saktus, and full-stack software developer based in South Africa, working towards AWS Certified Cloud Practitioner.",
};

export default function AboutPage() {
  return (
    <div className="min-h-dvh bg-[#FAFAF7] text-[#111111]">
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
                I am{" "}
                <strong className="font-medium text-[#111111]">
                  {OWNER.fullName}
                </strong>
                , a founder and full-stack software developer based in{" "}
                {OWNER.location}.
              </p>
              <p>
                I build and operate software products from database architecture
                to production deployment — working primarily across TypeScript,
                Next.js, React Native, PostgreSQL, Supabase, Cloudflare and AWS.
              </p>
              <p>
                I am the founder of{" "}
                <strong className="font-medium text-[#111111]">Cohryn</strong>,
                a multi-tenant e-commerce platform powering{" "}
                <strong className="font-medium text-[#111111]">
                  Hooked by Mel
                </strong>
                &apos;s live storefront, and founder of{" "}
                <strong className="font-medium text-[#111111]">Estavo</strong>, a
                residential estate management B2B SaaS platform. I also created{" "}
                <strong className="font-medium text-[#111111]">Saktus</strong>,
                a student study web application used by 40 active students.
              </p>
              <p>
                Alongside building software, I maintain a creative side that
                lives in its own dedicated space in the{" "}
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
            <p className="type-body max-w-xl text-[#5C5C57]">
              I serve in marketing and event leadership at the{" "}
              <strong className="font-medium text-[#111111]">
                AWS Student Builder Group at Tshwane University of Technology
              </strong>
              , contributing to student engagement around cloud computing,
              software development and emerging technologies.
            </p>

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
                className="type-button inline-flex items-center gap-2 bg-[#111111] px-5 py-2.5 text-[#FAFAF7] transition-colors hover:bg-[#0F4C5C]"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Download Resume</span>
              </Link>
            </div>
          </div>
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
                  My separate creative practice under @{OWNER.handle} lives
                  exclusively in the Creative Studio.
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

        {/* Closing */}
        <section className="mt-24 border-t border-[#111111]/12 pt-16">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="type-meta text-[#5C5C57]">
                Let&apos;s Work Together
              </p>
            </div>
            <div className="lg:col-span-7 lg:col-start-6">
              <h2 className="type-section max-w-xl text-[#111111]">
                I build practical software products and enjoy working with teams
                that value clean engineering and solid execution.
              </h2>
              <div className="mt-7 flex flex-wrap items-center gap-6">
                <a
                  href={`mailto:${OWNER.email}`}
                  className="link-underline type-button text-[#0F4C5C]"
                >
                  {OWNER.email}
                </a>
                <Link
                  href="/contact"
                  className="link-underline type-button text-[#111111]"
                >
                  Let&apos;s Connect
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
