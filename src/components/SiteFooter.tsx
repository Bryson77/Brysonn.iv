"use client";

import Link from "next/link";
import type { ContactCategoryId } from "@/data/contact";
import { OWNER } from "@/data/portfolio";
import { ContactForm } from "@/components/ContactForm";
import { CopyEmailPill } from "@/components/CopyEmailPill";

interface SiteFooterProps {
  variant?: "light" | "creative";
  scope?: "all" | "developer" | "creative";
  showForm?: boolean;
  id?: string;
  eyebrow?: string;
  heading?: string;
  description?: string[];
  selectedCategory?: ContactCategoryId;
  onCategoryChange?: (category: ContactCategoryId) => void;
  className?: string;
}

export function SiteFooter({
  variant = "light",
  scope = "all",
  showForm = true,
  id,
  eyebrow = "Let's Connect",
  heading = "Have a project or booking in mind?",
  description = [
    "Send a message straight to bryson@brysonmabilo.site for software builds, Cohryn, Estavo, DJ sets, modelling, photography, or design.",
  ],
  selectedCategory,
  onCategoryChange,
  className = "",
}: SiteFooterProps) {
  const isCreative = variant === "creative";
  const year = 2026;

  return (
    <footer
      id={id}
      className={`scroll-mt-20 border-t ${
        isCreative
          ? "border-[#F6EFEA]/12 bg-[#0B0706] text-[#F6EFEA]"
          : "border-[#111111]/12 bg-[#FFFFFF] text-[#111111]"
      } ${className}`}
    >
      {showForm ? (
        <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 sm:py-24 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <p
                className={
                  isCreative
                    ? "font-mono text-xs uppercase tracking-[0.18em] text-[#E5241D]"
                    : "type-meta text-[#0F4C5C]"
                }
              >
                {eyebrow}
              </p>

              <h2
                className={
                  isCreative
                    ? "mt-4 font-creative text-3xl font-bold tracking-tight sm:text-4xl"
                    : "type-section mt-4 text-[#111111]"
                }
              >
                {heading}
              </h2>

              <div
                className={`mt-4 max-w-lg space-y-3 ${
                  isCreative
                    ? "text-sm leading-relaxed text-[#B4A69A]"
                    : "type-body text-[#5C5C57]"
                }`}
              >
                {description.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>

              {isCreative ? (
                <a
                  href={`mailto:${OWNER.contactEmail}`}
                  className="mt-7 block break-all font-creative text-[clamp(1.15rem,2.4vw,1.9rem)] font-bold tracking-[-0.03em] hover:text-[#E5241D] sm:break-normal"
                >
                  {OWNER.contactEmail}
                </a>
              ) : (
                <div className="mt-8">
                  <CopyEmailPill email={OWNER.contactEmail} tone="light" />
                </div>
              )}

              <div
                className={`mt-8 flex flex-wrap items-center gap-3 ${
                  isCreative ? "text-xs" : "type-button text-[#111111]"
                }`}
              >
                <a
                  href={OWNER.socials.github.href}
                  target="_blank"
                  rel="noreferrer"
                  className={
                    isCreative
                      ? "border border-[#F6EFEA]/25 px-4 py-2 font-mono text-[#F6EFEA] transition-colors hover:border-[#E5241D] hover:text-white"
                      : "border border-[#111111] px-4 py-2 transition-colors hover:bg-[#111111] hover:text-[#FFFFFF]"
                  }
                >
                  GitHub: {OWNER.socials.github.handle}
                </a>
                <a
                  href={OWNER.socials.instagram.href}
                  target="_blank"
                  rel="noreferrer"
                  className={
                    isCreative
                      ? "border border-[#F6EFEA]/25 px-4 py-2 font-mono text-[#F6EFEA] transition-colors hover:border-[#E5241D] hover:text-white"
                      : "border border-[#111111]/25 px-4 py-2 transition-colors hover:border-[#111111]"
                  }
                >
                  Instagram: {OWNER.socials.instagram.handle}
                </a>
                <Link
                  href={OWNER.resume.route}
                  className={
                    isCreative
                      ? "border border-[#F6EFEA]/25 px-4 py-2 font-mono text-[#F6EFEA] transition-colors hover:border-[#E5241D] hover:text-white"
                      : "border border-[#111111]/25 px-4 py-2 transition-colors hover:border-[#111111]"
                  }
                >
                  Resume
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ContactForm
                tone={isCreative ? "creative" : "light"}
                scope={scope}
                selectedCategory={selectedCategory}
                onCategoryChange={onCategoryChange}
                compact
              />
            </div>
          </div>
        </div>
      ) : null}

      {/* Bottom Footer Bar */}
      <div
        className={`border-t px-5 py-6 sm:px-8 lg:px-12 ${
          isCreative ? "border-[#F6EFEA]/12" : "border-[#111111]/12"
        }`}
      >
        <div
          className={`type-caption mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-6 ${
            isCreative ? "text-[#B4A69A]" : "text-[#5C5C57]"
          }`}
        >
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span>
              © {year} {OWNER.fullName} · {OWNER.location}
            </span>
            <a
              href={`mailto:${OWNER.contactEmail}`}
              className={`link-underline ${
                isCreative ? "text-[#F6EFEA]" : "text-[#111111]"
              }`}
            >
              {OWNER.contactEmail}
            </a>
            <a
              href={OWNER.socials.github.href}
              target="_blank"
              rel="noreferrer"
              className={`link-underline ${
                isCreative ? "text-[#F6EFEA]" : "text-[#111111]"
              }`}
            >
              GitHub
            </a>
            <a
              href={OWNER.socials.instagram.href}
              target="_blank"
              rel="noreferrer"
              className={`link-underline ${
                isCreative ? "text-[#F6EFEA]" : "text-[#111111]"
              }`}
            >
              Instagram
            </a>
            <a
              href={OWNER.socials.tiktok.href}
              target="_blank"
              rel="noreferrer"
              className={`link-underline ${
                isCreative ? "text-[#F6EFEA]" : "text-[#111111]"
              }`}
            >
              TikTok
            </a>
          </div>

          <nav
            aria-label="Footer navigation"
            className={`flex flex-wrap items-center gap-6 ${
              isCreative ? "text-[#F6EFEA]" : "text-[#111111]"
            }`}
          >
            <Link href="/" className="link-underline">
              Home
            </Link>
            <Link href="/developer" className="link-underline">
              Developer
            </Link>
            <Link href="/creative" className="link-underline">
              Creative
            </Link>
            <Link href="/about" className="link-underline">
              About
            </Link>
            <Link href="/contact" className="link-underline">
              Contact
            </Link>
            <Link href={OWNER.resume.route} className="link-underline">
              Resume
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
