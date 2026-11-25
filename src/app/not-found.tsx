import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Download } from "lucide-react";
import { BmMonogram } from "@/components/BmMonogram";
import { OWNER } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "404 | Page Not Found",
  description: "That page doesn't exist on brysonmabilo.site.",
};

const QUICK_ROUTES = [
  {
    href: "/",
    title: "Home",
    subtitle: "Overview, engineering focus, and flagship products",
  },
  {
    href: "/developer",
    title: "Developer Portfolio",
    subtitle: "Cohryn, Hooked by Mel, Estavo, Saktus, Neudanii, and technical stack",
  },
  {
    href: "/creative",
    title: "Creative Studio",
    subtitle: "Web design, posters, Amapiano DJing, modelling, and photography",
  },
  {
    href: "/about",
    title: "About",
    subtitle: "Background, AWS SBG TUT leadership, and verified credentials",
  },
  {
    href: "/contact",
    title: "Contact",
    subtitle: `Direct enquiries to ${OWNER.contactEmail}`,
  },
  {
    href: OWNER.resume.route,
    title: "Resume",
    subtitle: "Curriculum Vitae and PDF download",
  },
] as const;

export default function NotFound() {
  return (
    <div className="flex min-h-dvh flex-col justify-between bg-[#FFFFFF] text-[#111111]">
      <header className="border-b border-[#111111]/12 bg-white/96">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 text-[#111111] transition-opacity hover:opacity-80"
            aria-label="Bryson Mabilo Home"
          >
            <BmMonogram className="h-6 w-auto shrink-0" />
            <span className="type-meta hidden text-[#5C5C57] sm:inline">
              {OWNER.fullName}
            </span>
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-5 md:flex lg:gap-7"
          >
            <Link
              href="/"
              className="type-nav text-[#5C5C57] transition-colors hover:text-[#111111]"
            >
              Home
            </Link>
            <Link
              href="/creative"
              className="type-nav text-[#5C5C57] transition-colors hover:text-[#111111]"
            >
              Creative
            </Link>
            <Link
              href="/developer"
              className="type-nav text-[#5C5C57] transition-colors hover:text-[#111111]"
            >
              Developer
            </Link>
            <Link
              href="/about"
              className="type-nav text-[#5C5C57] transition-colors hover:text-[#111111]"
            >
              About
            </Link>
            <Link
              href="/contact"
              className="type-nav text-[#5C5C57] transition-colors hover:text-[#111111]"
            >
              Contact
            </Link>
          </nav>

          <Link
            href={OWNER.resume.route}
            className="type-button inline-flex items-center gap-1.5 whitespace-nowrap border border-[#111111] px-3 py-1.5 text-[#111111] transition-colors hover:bg-[#111111] hover:text-white sm:px-4 sm:py-2"
          >
            <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span className="sm:hidden">Resume</span>
            <span className="hidden sm:inline">Download Resume</span>
          </Link>
        </div>
      </header>

      <main
        id="main-content"
        className="mx-auto my-auto w-full max-w-[1440px] px-5 py-16 sm:px-8 sm:py-24 lg:px-12"
      >
        <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="type-meta text-[#E5241D]">404 · Page Not Found</p>
            <p
              aria-hidden="true"
              className="mt-4 font-display text-[clamp(5rem,12vw,9.5rem)] leading-[0.88] tracking-[-0.03em] text-[#111111]"
            >
              404
            </p>
            <h1 className="type-section mt-6 text-[#111111]">
              This page doesn&apos;t exist.
            </h1>
            <p className="type-body mt-4 max-w-md text-[#404045]">
              The link may be outdated or mistyped. Head back to the homepage or
              jump straight into one of the main sections.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/"
                className="type-button inline-flex items-center gap-2 bg-[#111111] px-5 py-3 text-[#FFFFFF] transition-colors hover:bg-[#E5241D]"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Back to Home</span>
              </Link>
              <Link
                href="/contact"
                className="type-button inline-flex items-center gap-1.5 border border-[#111111]/25 px-5 py-3 text-[#111111] transition-colors hover:border-[#111111]"
              >
                <span>Get in Touch</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <p className="type-meta text-[#404045]">Explore the Site</p>
            <ul className="mt-4 divide-y divide-[#111111]/12 border-y border-[#111111]/12">
              {QUICK_ROUTES.map((route) => (
                <li key={route.href}>
                  <Link
                    href={route.href}
                    className="group flex items-center justify-between gap-4 py-4 transition-colors hover:text-[#E5241D]"
                  >
                    <div>
                      <p className="type-subheading text-[#111111] group-hover:text-[#E5241D]">
                        {route.title}
                      </p>
                      <p className="type-caption mt-0.5 text-[#404045]">
                        {route.subtitle}
                      </p>
                    </div>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-[#404045] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#E5241D]"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </main>

      <footer className="border-t border-[#111111]/12 px-5 py-6 sm:px-8 lg:px-12">
        <div className="type-caption mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 text-[#404045]">
          <span>
            © 2026 {OWNER.fullName} · {OWNER.location}
          </span>
          <div className="flex flex-wrap items-center gap-6 text-[#111111]">
            <a href={`mailto:${OWNER.contactEmail}`} className="link-underline">
              {OWNER.contactEmail}
            </a>
            <a
              href={OWNER.socials.github.href}
              target="_blank"
              rel="noreferrer"
              className="link-underline"
            >
              GitHub
            </a>
            <a
              href={OWNER.socials.instagram.href}
              target="_blank"
              rel="noreferrer"
              className="link-underline"
            >
              Instagram
            </a>
            <a
              href={OWNER.socials.tiktok.href}
              target="_blank"
              rel="noreferrer"
              className="link-underline"
            >
              TikTok
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
