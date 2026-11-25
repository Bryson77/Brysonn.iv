import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Download } from "lucide-react";
import { getContactCategory } from "@/data/contact";
import { OWNER } from "@/data/portfolio";
import { buildContactGraph, buildPageMetadata } from "@/lib/seo";
import { ContactForm } from "@/components/ContactForm";
import { CopyEmailPill } from "@/components/CopyEmailPill";
import { JsonLd } from "@/components/JsonLd";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteNavigation } from "@/components/SiteNavigation";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact",
  description:
    "Contact Bryson Mabilo for software development, Cohryn, Estavo, DJ bookings, fashion modelling, or creative projects at bryson@brysonmabilo.site.",
  path: "/contact",
});

const CHANNELS = [
  {
    label: OWNER.socials.github.label,
    handle: OWNER.socials.github.handle,
    href: OWNER.socials.github.href,
    context: "Software repositories & development work",
  },
  {
    label: OWNER.socials.instagram.label,
    handle: OWNER.socials.instagram.handle,
    href: OWNER.socials.instagram.href,
    context: "Creative studio & visual work",
  },
  {
    label: OWNER.socials.tiktok.label,
    handle: OWNER.socials.tiktok.handle,
    href: OWNER.socials.tiktok.href,
    context: "Creative clips & updates",
  },
] as const;

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const initialCategory = getContactCategory(category)?.id;

  return (
    <>
      <JsonLd data={buildContactGraph()} />
      <div className="min-h-dvh bg-[#FFFFFF] text-[#111111]">
      <SiteNavigation variant="home" />

      <main
        id="main-content"
        className="mx-auto max-w-[1440px] px-5 pb-28 pt-28 sm:px-8 sm:pt-36 lg:px-12"
      >
        <div className="max-w-2xl">
          <p className="type-meta text-[#0F4C5C]">
            Contact · {OWNER.location}
          </p>

          <h1 className="type-page-title mt-5 text-[#111111]">
            Let&apos;s Work Together
          </h1>

          <p className="type-body mt-5 text-[#5C5C57]">
            Pick a category below to send a message directly to{" "}
            <strong className="font-medium text-[#111111]">
              {OWNER.contactEmail}
            </strong>
            .
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <ContactForm
              tone="light"
              scope="all"
              initialCategory={initialCategory}
            />
          </div>

          <aside className="space-y-12 lg:col-span-5">
            <div>
              <p className="type-meta text-[#5C5C57]">Direct Email</p>
              <div className="mt-4">
                <CopyEmailPill email={OWNER.contactEmail} tone="light" />
              </div>
              <div className="mt-5">
                <Link
                  href={OWNER.resume.route}
                  className="type-button inline-flex items-center gap-2 border border-[#111111] px-5 py-2.5 text-[#111111] transition-colors hover:bg-[#111111] hover:text-[#FFFFFF]"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Download Resume</span>
                </Link>
              </div>
            </div>

            <div>
              <h2 className="type-section text-[#111111]">Channels</h2>
              <ul className="mt-6 divide-y divide-[#111111]/12 border-y border-[#111111]/12">
                {CHANNELS.map((channel) => (
                  <li key={channel.label}>
                    <a
                      href={channel.href}
                      target="_blank"
                      rel="noreferrer"
                      className="group flex items-center justify-between gap-4 py-6 transition-colors hover:text-[#0F4C5C]"
                    >
                      <div>
                        <p className="type-subheading text-[#111111] group-hover:text-[#0F4C5C]">
                          {channel.label} · {channel.handle}
                        </p>
                        <p className="type-caption mt-1 text-[#5C5C57]">
                          {channel.context}
                        </p>
                      </div>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-[#5C5C57] group-hover:text-[#0F4C5C]"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </main>

      <SiteFooter variant="light" showForm={false} />
      </div>
    </>
  );
}
