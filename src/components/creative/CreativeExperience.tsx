"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Link2, Maximize2, X } from "lucide-react";
import { Flip, gsap, ScrollTrigger, SplitText, useGSAP } from "@/lib/gsap";
import {
  CREATIVE_PHOTOGRAPHY,
  CREATIVE_POSTERS,
  CREATIVE_WEB_WORKS,
  OWNER,
} from "@/data/portfolio";
import { resolveMediaUrl } from "@/lib/media";
import type { ContactCategoryId } from "@/data/contact";
import { AssetFrame } from "@/components/AssetFrame";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteNavigation } from "@/components/SiteNavigation";

type CreativeDivision =
  | "All"
  | "Web Design"
  | "Graphic & Poster Design"
  | "DJing, Modelling & Photography";

const DIVISIONS: CreativeDivision[] = [
  "All",
  "Web Design",
  "Graphic & Poster Design",
  "DJing, Modelling & Photography",
];

interface LightboxItem {
  id: string;
  kind:
    | "Web Design"
    | "Graphic & Poster Design"
    | "DJing, Modelling & Photography";
  title: string;
  subtitle: string;
  src: string;
  width: number;
  height: number;
  externalUrl?: string;
}

export function CreativeExperience() {
  const [activeDivision, setActiveDivision] = useState<CreativeDivision>("All");
  const [isLightSurface, setIsLightSurface] = useState(false);
  const [lightboxId, setLightboxId] = useState<string | null>(null);
  const [localTime, setLocalTime] = useState<string>("UTC+2");
  const [selectedWebView, setSelectedWebView] = useState<
    Record<string, "primary" | "secondary">
  >({});
  const [bookingCategory, setBookingCategory] =
    useState<ContactCategoryId>("dj-booking");

  const handleBookingSelect = (category: ContactCategoryId) => {
    setBookingCategory(category);
    document
      .getElementById("creative-contact")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  const rootRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const statementRef = useRef<HTMLParagraphElement>(null);
  const paperTriggerRef = useRef<HTMLElement>(null);

  const allLightboxItems: LightboxItem[] = [
    ...CREATIVE_WEB_WORKS.map((w) => {
      const useSecondary =
        selectedWebView[w.id] === "secondary" && w.secondaryDesktopSlot;
      const activeSlot = useSecondary || w.desktopSlot;
      return {
        id: w.id,
        kind: "Web Design" as const,
        title: w.name,
        subtitle: `${w.domain} · ${w.discipline}`,
        src: activeSlot.src || "",
        width: activeSlot.width,
        height: activeSlot.height,
        externalUrl: w.liveUrl,
      };
    }),
    ...CREATIVE_POSTERS.map((p) => ({
      id: p.id,
      kind: "Graphic & Poster Design" as const,
      title: p.title,
      subtitle: p.isAws ? "Tech & Community" : `${p.client} · ${p.year}`,
      src: p.src,
      width: p.width,
      height: p.height,
    })),
    ...CREATIVE_PHOTOGRAPHY.map((ph) => ({
      id: ph.id,
      kind: "DJing, Modelling & Photography" as const,
      title: ph.label || ph.title,
      subtitle: ph.label ? ph.label : `@${OWNER.handle}`,
      src: ph.src,
      width: ph.width,
      height: ph.height,
    })),
  ];

  const lightboxIndex = lightboxId
    ? allLightboxItems.findIndex((item) => item.id === lightboxId)
    : -1;
  const lightboxItem =
    lightboxIndex >= 0 ? allLightboxItems[lightboxIndex] : null;

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-ZA", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
          timeZone: OWNER.timezone,
        }).format(new Date());
        setLocalTime(`${formatted} SAST`);
      } catch {
        setLocalTime("UTC+2");
      }
    };
    updateClock();
    const timer = window.setInterval(updateClock, 30000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!lightboxId) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxId(null);
      } else if (e.key === "ArrowRight" && allLightboxItems.length > 0) {
        const nextIdx = (lightboxIndex + 1) % allLightboxItems.length;
        setLightboxId(allLightboxItems[nextIdx].id);
      } else if (e.key === "ArrowLeft" && allLightboxItems.length > 0) {
        const prevIdx =
          (lightboxIndex - 1 + allLightboxItems.length) %
          allLightboxItems.length;
        setLightboxId(allLightboxItems[prevIdx].id);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxId, lightboxIndex, allLightboxItems]);

  useGSAP(
    () => {
      if (!rootRef.current) return;

      const mm = gsap.matchMedia();

      if (paperTriggerRef.current) {
        ScrollTrigger.create({
          trigger: paperTriggerRef.current,
          start: "top 64px",
          end: "bottom 64px",
          onEnter: () => setIsLightSurface(true),
          onLeave: () => setIsLightSurface(false),
          onEnterBack: () => setIsLightSurface(true),
          onLeaveBack: () => setIsLightSurface(false),
        });
      }

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        let splitInstance: SplitText | null = null;
        let cancelled = false;

        gsap.utils.toArray<HTMLElement>(".cr-work-frame").forEach((frame) => {
          gsap.fromTo(
            frame,
            { opacity: 0.2, y: 18 },
            {
              opacity: 1,
              y: 0,
              duration: 0.7,
              ease: "power3.out",
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: frame,
                start: "top 88%",
                once: true,
              },
            }
          );
        });

        const initSplit = () => {
          if (cancelled || !statementRef.current) return;
          splitInstance = SplitText.create(statementRef.current, {
            type: "words",
          });
          gsap.fromTo(
            splitInstance.words,
            { opacity: 0.72, color: "#9E2A22" },
            {
              opacity: 1,
              color: "#14100E",
              stagger: 0.035,
              duration: 0.55,
              ease: "power2.out",
              scrollTrigger: {
                trigger: statementRef.current,
                start: "top 82%",
                once: true,
              },
            }
          );
        };

        if (typeof document !== "undefined" && document.fonts?.ready) {
          document.fonts.ready.then(initSplit);
        } else {
          initSplit();
        }

        return () => {
          cancelled = true;
          splitInstance?.revert();
        };
      });

      return () => mm.revert();
    },
    { scope: rootRef }
  );

  const handleDivisionChange = (division: CreativeDivision) => {
    if (division === activeDivision) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced || !contentRef.current) {
      setActiveDivision(division);
      return;
    }

    const targets = contentRef.current.querySelectorAll<HTMLElement>(
      "[data-cr-division]"
    );
    const state = Flip.getState(targets);
    setActiveDivision(division);

    window.requestAnimationFrame(() => {
      Flip.from(state, {
        duration: 0.5,
        ease: "power2.inOut",
        scale: true,
        absolute: false,
        onComplete: () => ScrollTrigger.refresh(),
      });
    });
  };

  const showWeb =
    activeDivision === "All" || activeDivision === "Web Design";
  const showDesign =
    activeDivision === "All" || activeDivision === "Graphic & Poster Design";
  const showPhoto =
    activeDivision === "All" ||
    activeDivision === "DJing, Modelling & Photography";

  return (
    <div
      ref={rootRef}
      className="min-h-dvh overflow-x-clip bg-[#0B0706] text-[#F6EFEA]"
    >
      <SiteNavigation variant="creative" isLightSurface={isLightSurface} />

      <main id="main-content">
        {/* HERO: EXPRESSIVE VERMILION HORIZON + DEEP OBSIDIAN */}
        <section className="relative flex min-h-[88dvh] flex-col justify-between overflow-hidden bg-[#0B0706] px-5 pb-12 pt-28 sm:px-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-0 right-0 h-[72vh] bg-[radial-gradient(ellipse_at_top,#E5241D_0%,rgba(229,36,29,0.52)_42%,transparent_76%)]"
          />

          <div className="relative z-10 mx-auto my-auto w-full max-w-[1440px] pt-8">
            <a
              href={OWNER.socials.instagram.href}
              target="_blank"
              rel="noreferrer"
              className="link-underline font-mono text-xs uppercase tracking-[0.2em] text-[#F6EFEA]/85"
            >
              Instagram: {OWNER.socials.instagram.handle}
            </a>
            <h1 className="sr-only">Bryson Studio</h1>
            <img
              src={resolveMediaUrl("/assets/brand/bryson-creative-logo.png")}
              alt="BRYSON Studio"
              width={1200}
              height={514}
              className="mt-6 h-auto w-full max-w-[460px] sm:max-w-[600px]"
            />
            <p className="mt-6 font-creative text-lg font-medium tracking-tight text-[#F6EFEA]/90 sm:text-2xl">
              Web Design, Posters, DJing, Modelling &amp; Photography
            </p>
          </div>

          <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col justify-between gap-6 border-t border-[#F6EFEA]/15 pt-7 sm:flex-row sm:items-end">
            <p className="max-w-xl text-base leading-relaxed text-[#F6EFEA] sm:text-lg">
              An independent creative studio covering web design, graphic
              posters, Amapiano DJing, fashion modelling, and event photography.
              Open for bookings and collaborations.
            </p>
            <div className="font-mono text-xs text-[#F6EFEA]/85 sm:text-right">
              <p>
                {localTime} · {OWNER.location}
              </p>
              <p className="mt-1 inline-flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-[#E5241D]"
                />
                <a
                  href={OWNER.socials.instagram.href}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:underline"
                >
                  Instagram: {OWNER.socials.instagram.handle}
                </a>
              </p>
            </div>
          </div>
        </section>

        {/* CREATIVE NAVIGATION & PORTFOLIO */}
        <section className="px-5 py-24 sm:px-10 sm:py-32">
          <div className="mx-auto max-w-[1440px]">
            <div className="flex flex-col gap-6 border-b border-[#F6EFEA]/12 pb-10">
              <div>
                <h2 className="font-creative text-[clamp(2.4rem,6vw,5.25rem)] font-bold leading-[0.92] tracking-[-0.045em] text-[#E5241D]">
                  Creative Work
                </h2>
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#B4A69A]">
                  Websites, posters, DJ sets, fashion modelling, and photography
                  under @{OWNER.handle}. Available for bookings and creative
                  collaborations.
                </p>
              </div>

              <div
                className="flex flex-wrap gap-2.5"
                role="tablist"
                aria-label="Creative studio disciplines"
              >
                {DIVISIONS.map((division) => {
                  const active = activeDivision === division;
                  return (
                    <button
                      key={division}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => handleDivisionChange(division)}
                      className={`cursor-pointer rounded-full px-4 py-2 font-mono text-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5241D] ${
                        active
                          ? "bg-[#E5241D] text-white"
                          : "border border-[#F6EFEA]/20 text-[#F6EFEA]/85 hover:border-[#F6EFEA]/55 hover:text-white"
                      }`}
                    >
                      {division}
                    </button>
                  );
                })}
              </div>
            </div>

            <div ref={contentRef} className="mt-20 space-y-32">
              {/* WEB DESIGN & BUILDS (Desktop Only, Direct Copy) */}
              {showWeb ? (
                <section
                  data-cr-division="web"
                  aria-label="Web Design and Builds"
                  className="space-y-16"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#F6EFEA]/12 pb-5">
                    <div>
                      <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#E5241D]">
                        Web Design
                      </p>
                      <h3 className="mt-2 font-creative text-3xl font-bold tracking-tight sm:text-4xl">
                        Web Design &amp; Builds
                      </h3>
                    </div>
                    <span className="font-mono text-xs text-[#B4A69A]">
                      {CREATIVE_WEB_WORKS.length} Websites
                    </span>
                  </div>

                  <div className="space-y-24 sm:space-y-28">
                    {CREATIVE_WEB_WORKS.map((site, idx) => {
                      const view = selectedWebView[site.id] || "primary";
                      const activeDesktopSlot =
                        view === "secondary" && site.secondaryDesktopSlot
                          ? site.secondaryDesktopSlot
                          : site.desktopSlot;

                      return (
                        <article
                          key={site.id}
                          className={`cr-work-frame grid grid-cols-1 items-start gap-10 lg:grid-cols-12 ${
                            idx > 0 ? "border-t border-[#F6EFEA]/12 pt-20" : ""
                          }`}
                        >
                          <div className="flex flex-col justify-between gap-6 lg:col-span-4">
                            <div>
                              <div className="flex items-center gap-3">
                                <img
                                  src={resolveMediaUrl(site.logoPath)}
                                  alt={`${site.name} logo`}
                                  width={28}
                                  height={28}
                                  className="h-7 w-7 border border-[#F6EFEA]/15 bg-[#0B0706] object-contain p-0.5"
                                />
                                <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#B4A69A]">
                                  {site.discipline}
                                </span>
                              </div>
                              <h4 className="mt-5 font-creative text-3xl font-bold tracking-tight text-[#F6EFEA] sm:text-4xl">
                                {site.name}
                              </h4>
                              <p className="mt-1 font-mono text-xs text-[#E5241D]">
                                {site.domain}
                              </p>
                              <p className="mt-5 max-w-md text-sm leading-[1.7] text-[#D8CCC2]">
                                {site.summary}
                              </p>
                            </div>

                            {site.secondaryDesktopSlot ? (
                              <div className="flex flex-wrap gap-2 pt-2">
                                <button
                                  type="button"
                                  onClick={() =>
                                    setSelectedWebView((prev) => ({
                                      ...prev,
                                      [site.id]: "primary",
                                    }))
                                  }
                                  className={`cursor-pointer px-3 py-1 font-mono text-[11px] transition-colors ${
                                    view === "primary"
                                      ? "bg-[#F6EFEA] text-[#0B0706]"
                                      : "border border-[#F6EFEA]/20 text-[#B4A69A] hover:text-white"
                                  }`}
                                >
                                  {site.desktopSlot.label}
                                </button>
                                <button
                                  type="button"
                                  onClick={() =>
                                    setSelectedWebView((prev) => ({
                                      ...prev,
                                      [site.id]: "secondary",
                                    }))
                                  }
                                  className={`cursor-pointer px-3 py-1 font-mono text-[11px] transition-colors ${
                                    view === "secondary"
                                      ? "bg-[#F6EFEA] text-[#0B0706]"
                                      : "border border-[#F6EFEA]/20 text-[#B4A69A] hover:text-white"
                                  }`}
                                >
                                  {site.secondaryDesktopSlot.label}
                                </button>
                              </div>
                            ) : null}

                            {site.linkedPlatform ? (
                              <div className="border border-[#F6EFEA]/15 bg-[#F6EFEA]/[0.04] px-4 py-3">
                                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#E5241D]">
                                  <span className="inline-flex items-center gap-1.5">
                                    <Link2
                                      className="h-3 w-3"
                                      aria-hidden="true"
                                    />
                                    <span>
                                      {site.linkedPlatform.relation}:{" "}
                                      {site.linkedPlatform.name}
                                    </span>
                                  </span>
                                </p>
                                <div className="mt-2 flex flex-wrap items-center gap-4 text-xs">
                                  <Link
                                    href={site.linkedPlatform.href}
                                    className="font-medium text-[#F6EFEA] underline underline-offset-4 transition-colors hover:text-[#E5241D]"
                                  >
                                    {site.linkedPlatform.name} Case Study
                                  </Link>
                                  {site.linkedPlatform.liveUrl ? (
                                    <a
                                      href={site.linkedPlatform.liveUrl}
                                      target="_blank"
                                      rel="noreferrer"
                                      className="inline-flex items-center gap-1 font-mono text-[#B4A69A] transition-colors hover:text-white"
                                    >
                                      <span>
                                        {site.linkedPlatform.liveLabel ||
                                          site.linkedPlatform.liveUrl}
                                      </span>
                                      <ArrowUpRight
                                        className="h-3 w-3"
                                        aria-hidden="true"
                                      />
                                    </a>
                                  ) : null}
                                </div>
                              </div>
                            ) : null}

                            <div className="flex flex-wrap items-center gap-3 pt-2">
                              <a
                                href={site.liveUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1.5 bg-[#E5241D] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-white hover:text-[#0B0706]"
                              >
                                <span>Visit {site.domain}</span>
                                <ArrowUpRight
                                  className="h-3.5 w-3.5"
                                  aria-hidden="true"
                                />
                              </a>
                              <button
                                type="button"
                                onClick={() => setLightboxId(site.id)}
                                className="inline-flex cursor-pointer items-center gap-1.5 border border-[#F6EFEA]/25 px-3.5 py-2 font-mono text-xs text-[#F6EFEA] transition-colors hover:border-white"
                              >
                                <Maximize2
                                  className="h-3.5 w-3.5"
                                  aria-hidden="true"
                                />
                                <span>Inspect</span>
                              </button>
                            </div>
                          </div>

                          <div className="lg:col-span-8">
                            <button
                              type="button"
                              onClick={() => setLightboxId(site.id)}
                              aria-label={`Inspect ${site.name} desktop view`}
                              className="block w-full cursor-pointer border border-[#F6EFEA]/12 text-left transition-colors hover:border-[#E5241D]/60"
                            >
                              <AssetFrame
                                slot={activeDesktopSlot}
                                surface="creative"
                                aspectClassName={
                                  activeDesktopSlot.width /
                                    activeDesktopSlot.height >=
                                  2.16
                                    ? "aspect-[1866/843]"
                                    : activeDesktopSlot.width /
                                          activeDesktopSlot.height >
                                        1.8
                                      ? "aspect-[1919/909]"
                                      : "aspect-[16/10]"
                                }
                                imageClassName="object-cover object-top"
                                sizes="(max-width: 1024px) 92vw, 60vw"
                              />
                            </button>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                </section>
              ) : null}

              {/* GRAPHIC & POSTER DIRECTION */}
              {showDesign ? (
                <section
                  data-cr-division="design"
                  aria-label="Graphic and Poster Design"
                  className="space-y-14"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#F6EFEA]/12 pb-5">
                    <div>
                      <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#E5241D]">
                        Graphic Design &amp; Posters
                      </p>
                      <h3 className="mt-2 font-creative text-3xl font-bold tracking-tight sm:text-4xl">
                        Graphic &amp; Poster Direction
                      </h3>
                      <p className="mt-2 max-w-xl text-sm text-[#B4A69A]">
                        Event posters, music booking graphics and tech
                        community flyers.
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-4">
                      <Link
                        href="/creative/visual-storytelling-campaigns"
                        className="inline-flex items-center gap-1 font-mono text-xs text-[#F6EFEA] underline underline-offset-4 transition-colors hover:text-[#E5241D]"
                      >
                        <span>Campaign Case Study</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                      <span className="font-mono text-xs text-[#B4A69A]">
                        {CREATIVE_POSTERS.length} Original Posters
                      </span>
                    </div>
                  </div>

                  <div className="columns-1 gap-x-10 sm:columns-2 lg:columns-3">
                    {CREATIVE_POSTERS.map((poster) => (
                      <article
                        key={poster.id}
                        className="group mb-16 break-inside-avoid"
                      >
                        <button
                          type="button"
                          onClick={() => setLightboxId(poster.id)}
                          aria-label={`Inspect ${poster.title} full screen`}
                          className="block w-full cursor-pointer overflow-hidden bg-[#120D0B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5241D]"
                        >
                          <img
                            src={resolveMediaUrl(poster.src)}
                            alt={`${poster.title} for ${poster.client}`}
                            width={poster.width}
                            height={poster.height}
                            loading="lazy"
                            className="block h-auto w-full transition-transform duration-500 group-hover:scale-[1.015]"
                          />
                        </button>

                        <div className="mt-4 flex items-start justify-between gap-4">
                          <div className="min-w-0">
                            <h4 className="font-creative text-base font-bold tracking-tight text-[#F6EFEA]">
                              {poster.title}
                            </h4>
                            <p className="mt-1 font-mono text-xs text-[#B4A69A]">
                              {poster.isAws
                                ? "Tech & Community"
                                : `${poster.client} · ${poster.category}`}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => setLightboxId(poster.id)}
                            aria-label={`Open ${poster.title} lightbox`}
                            className="mt-1 shrink-0 cursor-pointer text-[#E5241D] transition-colors hover:text-white"
                          >
                            <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </article>
                    ))}
                  </div>
                </section>
              ) : null}

              {/* DJING, MODELLING & PHOTOGRAPHY */}
              {showPhoto ? (
                <section
                  data-cr-division="photography"
                  aria-label="DJing, Modelling and Photography"
                  className="space-y-16"
                >
                  <div className="flex flex-wrap items-end justify-between gap-6 border-b border-[#F6EFEA]/12 pb-6">
                    <div>
                      <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#E5241D]">
                        DJing, Modelling &amp; Photography
                      </p>
                      <h3 className="mt-2 font-creative text-3xl font-bold tracking-tight sm:text-4xl">
                        DJing, Modelling &amp; Photography
                      </h3>
                      <p className="mt-2 max-w-xl text-sm text-[#B4A69A]">
                        I&apos;m an Amapiano DJ, fashion model, and
                        photographer, available for bookings, brand lookbooks,
                        editorial shoots, and live event coverage.
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-2 border border-[#E5241D]/45 bg-[#E5241D]/12 px-3.5 py-1.5 font-mono text-xs uppercase tracking-[0.14em] text-[#F6EFEA]">
                      <span
                        aria-hidden="true"
                        className="h-2 w-2 rounded-full bg-[#E5241D]"
                      />
                      <span>Open for Bookings</span>
                    </span>
                  </div>

                  {/* Available For Booking Strip */}
                  <div className="grid grid-cols-1 divide-y divide-[#F6EFEA]/12 border-y border-[#F6EFEA]/12 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                    <div className="flex flex-col justify-between gap-4 py-6 sm:pr-6">
                      <div>
                        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#E5241D]">
                          01 / Amapiano DJ
                        </p>
                        <p className="mt-2 text-sm leading-relaxed text-[#D8CCC2]">
                          Live Amapiano sets for clubs, lounges, campus events
                          and private bookings.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleBookingSelect("dj-booking")}
                        className="inline-flex w-fit cursor-pointer items-center gap-1.5 font-mono text-xs text-[#F6EFEA] underline underline-offset-4 transition-colors hover:text-[#E5241D]"
                      >
                        <span>Book a DJ Set</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>

                    <div className="flex flex-col justify-between gap-4 py-6 sm:px-6">
                      <div>
                        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#E5241D]">
                          02 / Fashion Model
                        </p>
                        <p className="mt-2 text-sm leading-relaxed text-[#D8CCC2]">
                          Available for clothing brand lookbooks, streetwear
                          campaigns and editorial shoots.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleBookingSelect("modelling-shoot")}
                        className="inline-flex w-fit cursor-pointer items-center gap-1.5 font-mono text-xs text-[#F6EFEA] underline underline-offset-4 transition-colors hover:text-[#E5241D]"
                      >
                        <span>Book a Shoot</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>

                    <div className="flex flex-col justify-between gap-4 py-6 sm:pl-6">
                      <div>
                        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#E5241D]">
                          03 / Photography &amp; Production
                        </p>
                        <p className="mt-2 text-sm leading-relaxed text-[#D8CCC2]">
                          Event photography, behind-the-scenes production
                          coverage and visual content.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          handleBookingSelect("photography-production")
                        }
                        className="inline-flex w-fit cursor-pointer items-center gap-1.5 font-mono text-xs text-[#F6EFEA] underline underline-offset-4 transition-colors hover:text-[#E5241D]"
                      >
                        <span>Enquire for Coverage</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
                    {CREATIVE_PHOTOGRAPHY.map((photo) => (
                      <article
                        key={photo.id}
                        data-photo-item
                        className="cr-work-frame group flex flex-col"
                      >
                        <button
                          type="button"
                          onClick={() => setLightboxId(photo.id)}
                          aria-label={`Inspect ${photo.title} full screen`}
                          className="relative aspect-[3/4] w-full cursor-pointer overflow-hidden bg-[#120D0B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5241D]"
                        >
                          <img
                            src={resolveMediaUrl(photo.src)}
                            alt={photo.alt}
                            width={photo.width}
                            height={photo.height}
                            loading="lazy"
                            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                          />
                        </button>
                        {photo.label ? (
                          <p className="mt-3 font-mono text-xs text-[#F6EFEA]">
                            {photo.label}
                          </p>
                        ) : null}
                      </article>
                    ))}
                  </div>

                  {/* Bookings, Reels & Clips */}
                  <div className="grid grid-cols-1 items-center gap-8 border-t border-[#F6EFEA]/12 pt-14 lg:grid-cols-12">
                    <div className="lg:col-span-7">
                      <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#E5241D]">
                        Open for Bookings · Reels &amp; Clips
                      </p>
                      <h4 className="mt-3 font-creative text-2xl font-bold tracking-tight sm:text-3xl">
                        Book Me for Sets, Shoots &amp; Live Coverage
                      </h4>
                      <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#B4A69A]">
                        Watch recent DJ clips, fashion shoots, and event reels
                        on @{OWNER.handle}, or get in touch directly to book a
                        set, shoot, or event coverage.
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
                      <button
                        type="button"
                        onClick={() => handleBookingSelect("dj-booking")}
                        className="inline-flex cursor-pointer items-center gap-1.5 bg-[#E5241D] px-4 py-2.5 font-mono text-xs text-white transition-colors hover:bg-white hover:text-[#0B0706]"
                      >
                        <span>Book via Email</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <a
                        href={OWNER.socials.instagram.href}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 border border-[#F6EFEA]/25 px-4 py-2.5 font-mono text-xs text-[#F6EFEA] transition-colors hover:border-[#E5241D] hover:text-white"
                      >
                        <span>
                          Instagram: {OWNER.socials.instagram.handle}
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                      <a
                        href={OWNER.socials.tiktok.href}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 border border-[#F6EFEA]/25 px-4 py-2.5 font-mono text-xs text-[#F6EFEA] transition-colors hover:border-[#E5241D] hover:text-white"
                      >
                        <span>TikTok: {OWNER.socials.tiktok.handle}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </section>
              ) : null}
            </div>
          </div>
        </section>

        {/* WARM ALABASTER POLARITY BAND */}
        <section
          ref={paperTriggerRef}
          className="bg-[#F6EFEA] px-5 py-32 text-[#14100E] sm:px-10 sm:py-40"
        >
          <div className="mx-auto max-w-[1440px]">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#6B5E58]">
              Creative Practice
            </p>
            <p
              ref={statementRef}
              className="mt-6 max-w-5xl font-creative text-[clamp(2rem,4.6vw,4.2rem)] font-semibold leading-[1.06] tracking-[-0.035em]"
            >
              From custom websites and event posters to Amapiano sets and
              fashion shoots, everything here is made with intent.
            </p>

            <div className="mt-16 grid grid-cols-1 gap-10 border-t border-[#14100E]/12 pt-12 sm:grid-cols-3">
              <div>
                <h3 className="font-creative text-lg font-bold tracking-tight">
                  Web Design &amp; Builds
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#6B5E58]">
                  Custom storefronts, brand sites, and web apps including Hooked
                  by Mel, Neudanii, Saktus, and Estavo.
                </p>
                <Link
                  href="/creative/visual-identity-systems"
                  className="mt-4 inline-flex items-center gap-1 font-mono text-xs text-[#14100E] underline underline-offset-4 transition-colors hover:text-[#E5241D]"
                >
                  <span>View Web Direction</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
              <div>
                <h3 className="font-creative text-lg font-bold tracking-tight">
                  Graphic &amp; Poster Direction
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#6B5E58]">
                  Event posters, music booking graphics and Tech &amp; Community
                  flyers.
                </p>
                <Link
                  href="/creative/editorial-print-posters"
                  className="mt-4 inline-flex items-center gap-1 font-mono text-xs text-[#14100E] underline underline-offset-4 transition-colors hover:text-[#E5241D]"
                >
                  <span>View Poster Direction</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
              <div>
                <h3 className="font-creative text-lg font-bold tracking-tight">
                  DJing, Modelling &amp; Photography
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#6B5E58]">
                  Amapiano DJ sets, fashion lookbooks, and event photography.
                  Open for bookings and collaborations.
                </p>
                <Link
                  href="/creative/motion-digital-direction"
                  className="mt-4 inline-flex items-center gap-1 font-mono text-xs text-[#14100E] underline underline-offset-4 transition-colors hover:text-[#E5241D]"
                >
                  <span>View Culture &amp; Photography</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* CREATIVE ENQUIRIES FOOTER */}
        <SiteFooter
          variant="creative"
          scope="creative"
          id="creative-contact"
          eyebrow="Open for Bookings"
          heading="Book a Set, Shoot or Design Project"
          description={[
            "Available for DJ sets, fashion modelling, event photography, posters, and web design. Send a message straight to bryson@brysonmabilo.site.",
          ]}
          selectedCategory={bookingCategory}
          onCategoryChange={setBookingCategory}
        />
      </main>

      {/* FULL-SCREEN LIGHTBOX MODAL */}
      {lightboxItem ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${lightboxItem.title} full screen viewer`}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#0B0706]/95 p-5 text-[#F6EFEA] sm:p-10"
        >
          <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4">
            <div className="min-w-0 font-mono text-xs">
              <span className="text-[#E5241D]">{lightboxItem.kind}</span>
              <span className="mx-2 text-[#B4A69A]">/</span>
              <span className="font-semibold text-white">
                {lightboxItem.title}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setLightboxId(null)}
              aria-label="Close full screen viewer"
              className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full border border-[#F6EFEA]/25 px-4 py-1.5 text-xs text-[#F6EFEA] hover:bg-white hover:text-[#0B0706]"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Close</span>
            </button>
          </div>

          <div className="mx-auto my-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center overflow-hidden py-6">
            <img
              src={resolveMediaUrl(lightboxItem.src)}
              alt={lightboxItem.title}
              width={lightboxItem.width}
              height={lightboxItem.height}
              className="max-h-[72dvh] max-w-full border border-[#F6EFEA]/15 object-contain"
            />
            <p className="mt-4 text-center text-sm text-[#B4A69A]">
              {lightboxItem.subtitle}
            </p>
          </div>

          <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 border-t border-[#F6EFEA]/12 pt-4">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  const prevIdx =
                    (lightboxIndex - 1 + allLightboxItems.length) %
                    allLightboxItems.length;
                  setLightboxId(allLightboxItems[prevIdx].id);
                }}
                className="inline-flex cursor-pointer items-center gap-1.5 border border-[#F6EFEA]/20 px-3.5 py-2 font-mono text-xs hover:border-white"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Previous</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  const nextIdx =
                    (lightboxIndex + 1) % allLightboxItems.length;
                  setLightboxId(allLightboxItems[nextIdx].id);
                }}
                className="inline-flex cursor-pointer items-center gap-1.5 border border-[#F6EFEA]/20 px-3.5 py-2 font-mono text-xs hover:border-white"
              >
                <span>Next</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <span className="font-mono text-xs text-[#B4A69A]">
                {lightboxIndex + 1} of {allLightboxItems.length}
              </span>
            </div>

            {lightboxItem.externalUrl ? (
              <a
                href={lightboxItem.externalUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 bg-[#E5241D] px-5 py-2 text-xs font-medium text-white hover:bg-white hover:text-[#0B0706]"
              >
                <span>Visit Live Site</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ) : null}
          </div>
        </div>
      ) : null}
    </div>
  );
}
