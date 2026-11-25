"use client";

import Link from "next/link";
import { ArrowUpRight, Download, Printer } from "lucide-react";
import {
  CREDENTIALS,
  DEV_PRODUCTS,
  DEV_TECH_GROUPS,
  OWNER,
} from "@/data/portfolio";
import { resolveMediaUrl } from "@/lib/media";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteNavigation } from "@/components/SiteNavigation";

export function ResumeView({ hasPdf }: { hasPdf: boolean }) {
  return (
    <div className="min-h-dvh bg-[#FFFFFF] text-[#111111]">
      <SiteNavigation variant="home" />

      <main
        id="main-content"
        className="mx-auto max-w-4xl px-5 pb-28 pt-28 sm:px-8 sm:pt-32"
      >
        <div className="no-print flex flex-wrap items-center justify-between gap-4 border-b border-[#111111]/12 pb-6">
          <div>
            <p className="type-meta text-[#0F4C5C]">Curriculum Vitae</p>
            <h1 className="type-page-title mt-2">{OWNER.fullName}</h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {hasPdf ? (
              <a
                href={OWNER.resume.pdfPath}
                download="Bryson-Mabilo-Resume.pdf"
                className="type-button inline-flex items-center gap-2 bg-[#111111] px-5 py-2.5 text-[#FFFFFF] transition-colors hover:bg-[#0F4C5C]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download PDF</span>
              </a>
            ) : (
              <button
                type="button"
                onClick={() => window.print()}
                className="type-button inline-flex cursor-pointer items-center gap-2 bg-[#111111] px-5 py-2.5 text-[#FFFFFF] transition-colors hover:bg-[#0F4C5C]"
              >
                <Printer className="h-4 w-4" aria-hidden="true" />
                <span>Save / Print Resume PDF</span>
              </button>
            )}
          </div>
        </div>

        <article className="mt-10 border border-[#111111]/12 bg-white p-8 sm:p-14">
          <header className="border-b border-[#111111]/12 pb-6">
            <h2 className="type-section">{OWNER.fullName}</h2>
            <p className="type-supporting mt-2 text-[#5C5C57]">
              Founder &amp; Computer Science Student · {OWNER.certification}
            </p>
            <div className="type-caption mt-4 flex flex-wrap gap-4 text-[#111111]">
              <span>{OWNER.email}</span>
              <span>·</span>
              <span>github.com/bryson77</span>
              <span>·</span>
              <span>@{OWNER.handle}</span>
              <span>·</span>
              <span>{OWNER.location}</span>
            </div>
          </header>

          <section className="mt-10">
            <h3 className="type-heading-sm text-[#111111]">Profile</h3>
            <p className="type-supporting mt-3 max-w-2xl text-[#333330]">
              Founder of Cohryn and Estavo, creator of Saktus, and computer
              science student based in South Africa. I build and ship
              multi-tenant e-commerce infrastructure, residential estate SaaS,
              relational databases, and cloud deployments on Cloudflare and AWS,
              alongside a separate creative practice under @{OWNER.handle}.
            </p>
          </section>

          <section className="mt-10">
            <h3 className="type-heading-sm text-[#111111]">
              Selected Projects &amp; Platforms
            </h3>
            <div className="mt-4 space-y-6">
              {DEV_PRODUCTS.map((p) => (
                <div key={p.slug}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div className="flex flex-wrap items-baseline gap-2.5">
                      <h4 className="type-subheading text-[#111111]">
                        {p.name} · {p.role}
                      </h4>
                      {p.systemLayer ? (
                        <span className="type-meta border border-[#0F4C5C]/25 bg-[#0F4C5C]/8 px-2 py-0.5 text-[#0F4C5C]">
                          {p.linkedProject && p.slug === "hooked-by-mel"
                            ? `${p.systemLayer} · Powered by ${p.linkedProject.name}`
                            : p.systemLayer}
                        </span>
                      ) : null}
                    </div>
                    <span className="type-meta text-[#5C5C57]">{p.year}</span>
                  </div>
                  <p className="type-caption mt-1.5 max-w-2xl text-[#5C5C57]">
                    {p.summary}
                    {p.secondarySummary ? ` ${p.secondarySummary}` : ""}
                    {p.tertiarySummary ? ` ${p.tertiarySummary}` : ""}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-10">
            <h3 className="type-heading-sm text-[#111111]">
              Leadership &amp; Background
            </h3>
            <div className="type-caption mt-4 space-y-4 text-[#5C5C57]">
              <div className="flex items-start gap-3.5">
                <img
                  src={resolveMediaUrl(
                    "/assets/credentials/aws-sbg-core-team-badge.png"
                  )}
                  alt="AWS Student Builder Group Core Team Member official badge"
                  width={44}
                  height={44}
                  className="h-11 w-11 shrink-0 border border-[#111111]/12 object-cover"
                />
                <div>
                  <p className="font-medium text-[#111111]">
                    {OWNER.awsRole}, AWS Student Builder Group (Tshwane
                    University of Technology)
                  </p>
                  <p className="mt-1">
                    Core Team Member contributing to student engagement around
                    cloud computing, software development and emerging
                    technologies.
                  </p>
                </div>
              </div>
              {CREDENTIALS.filter((c) => c.kind === "Certification").map(
                (cert) => (
                  <div key={cert.id}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="font-medium text-[#111111]">
                        {cert.title} · {cert.issuer}
                      </p>
                      <span className="type-meta text-[#5C5C57]">
                        {cert.issued}
                      </span>
                    </div>
                    <p className="mt-1">{cert.summary}</p>
                    {cert.verifyUrl ? (
                      <div className="no-print mt-1.5 flex flex-wrap gap-4">
                        <a
                          href={cert.verifyUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="link-underline inline-flex items-center gap-1 text-[#0F4C5C]"
                        >
                          <span>{cert.verifyLabel || "Verify"}</span>
                          <ArrowUpRight
                            className="h-3 w-3"
                            aria-hidden="true"
                          />
                        </a>
                      </div>
                    ) : null}
                  </div>
                )
              )}
              <div>
                <p className="font-medium text-[#111111]">
                  Diploma in Computer Science, Tshwane University of Technology
                </p>
                <p className="mt-1">
                  Expected course completion: 2028 · Graduation: 2029 ·{" "}
                  {OWNER.awsStatus}.
                </p>
              </div>
            </div>
          </section>

          <section className="mt-10">
            <h3 className="type-heading-sm text-[#111111]">
              Technologies &amp; Tools
            </h3>
            <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {DEV_TECH_GROUPS.map((g) => (
                <div key={g.discipline}>
                  <p className="type-meta text-[#111111]">{g.discipline}</p>
                  <p className="type-caption mt-1.5 text-[#5C5C57]">
                    {g.items.map((i) => i.name).join(", ")}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="no-print mt-10 border-t border-[#111111]/12 pt-5">
            <div className="type-button flex flex-wrap gap-6">
              <Link href="/developer" className="link-underline">
                Developer Portfolio
              </Link>
              <Link href="/creative" className="link-underline">
                Creative Studio
              </Link>
            </div>
          </section>
        </article>
      </main>

      <SiteFooter
        variant="light"
        scope="developer"
        id="contact"
        className="no-print"
        eyebrow="Let's Connect"
        heading="Get in Touch"
        description={[
          "Open to software development roles, agentic-driven product builds, cloud architecture, and collaborations.",
        ]}
      />
    </div>
  );
}
