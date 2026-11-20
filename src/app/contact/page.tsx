import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Download } from "lucide-react";
import { OWNER } from "@/data/portfolio";
import { CopyEmailPill } from "@/components/CopyEmailPill";
import { SiteNavigation } from "@/components/SiteNavigation";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Bryson Mabilo — founder and software developer based in South Africa. Connect by email, GitHub, Instagram or TikTok.",
};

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

export default function ContactPage() {
  return (
    <div className="min-h-dvh bg-[#FAFAF7] text-[#111111]">
      <SiteNavigation variant="home" />

      <main
        id="main-content"
        className="mx-auto max-w-[1440px] px-5 pb-28 pt-28 sm:px-8 sm:pt-36 lg:px-12"
      >
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="type-meta text-[#0F4C5C]">
              Contact · {OWNER.location}
            </p>

            <h1 className="type-page-title mt-5 text-[#111111]">
              Let&apos;s Work Together
            </h1>

            <p className="type-body mt-7 max-w-xl text-[#5C5C57]">
              Reach out directly by email regarding software development, product
              collaborations, Cohryn or Estavo — or creative work via @
              {OWNER.handle}.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <CopyEmailPill email={OWNER.email} tone="light" />
              <Link
                href={OWNER.resume.route}
                className="type-button inline-flex items-center gap-2 border border-[#111111] px-5 py-2.5 text-[#111111] transition-colors hover:bg-[#111111] hover:text-[#FAFAF7]"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Download Resume</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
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
        </div>
      </main>
    </div>
  );
}
