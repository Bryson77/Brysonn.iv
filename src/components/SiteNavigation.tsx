"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Download, Menu, X } from "lucide-react";
import { OWNER } from "@/data/portfolio";
import { BmMonogram } from "./BmMonogram";

interface SiteNavigationProps {
  variant: "home" | "creative" | "developer";
  isLightSurface?: boolean;
}

const NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/creative", label: "Creative" },
  { href: "/developer", label: "Developer" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

const THEME_MAP = {
  home: {
    header: "border-b border-[#111111]/12 bg-white/96 text-[#111111]",
    brandMuted: "text-[#5C5C57]",
    linkActive: "font-medium text-[#111111]",
    linkIdle: "text-[#5C5C57] hover:text-[#111111]",
    activeIndicator: "bg-[#000000]",
    resumeBtn:
      "border-[#111111] text-[#111111] hover:bg-[#111111] hover:text-white",
    menuBtn: "border-[#111111]/25 text-[#111111] hover:border-[#111111]",
    focusRing: "focus-visible:outline-[#0F4C5C]",
    drawerBg: "bg-white text-[#111111]",
    drawerBorder: "border-[#111111]/12",
    drawerDivide: "divide-[#111111]/12",
    drawerActive: "text-[#0F4C5C]",
    drawerIdle: "text-[#111111]",
  },
  creativeDark: {
    header: "border-b border-[#F6EFEA]/12 bg-[#0B0706]/95 text-[#F6EFEA]",
    brandMuted: "text-[#B4A69A]",
    linkActive: "font-medium text-[#F6EFEA]",
    linkIdle: "text-[#B4A69A] hover:text-[#F6EFEA]",
    activeIndicator: "bg-[#F6EFEA]",
    resumeBtn:
      "border-[#F6EFEA]/35 text-[#F6EFEA] hover:border-[#E5241D] hover:bg-[#E5241D] hover:text-white",
    menuBtn: "border-[#F6EFEA]/25 text-[#F6EFEA] hover:border-[#F6EFEA]",
    focusRing: "focus-visible:outline-[#E5241D]",
    drawerBg: "bg-[#0B0706] text-[#F6EFEA]",
    drawerBorder: "border-[#F6EFEA]/12",
    drawerDivide: "divide-[#F6EFEA]/12",
    drawerActive: "text-[#E5241D]",
    drawerIdle: "text-[#F6EFEA]",
  },
  creativeLight: {
    header: "border-b border-[#14100E]/12 bg-[#F6EFEA]/96 text-[#14100E]",
    brandMuted: "text-[#6B5E58]",
    linkActive: "font-medium text-[#14100E]",
    linkIdle: "text-[#6B5E58] hover:text-[#14100E]",
    activeIndicator: "bg-[#14100E]",
    resumeBtn:
      "border-[#14100E] text-[#14100E] hover:bg-[#14100E] hover:text-[#F6EFEA]",
    menuBtn: "border-[#14100E]/25 text-[#14100E] hover:border-[#14100E]",
    focusRing: "focus-visible:outline-[#E5241D]",
    drawerBg: "bg-[#F6EFEA] text-[#14100E]",
    drawerBorder: "border-[#14100E]/12",
    drawerDivide: "divide-[#14100E]/12",
    drawerActive: "text-[#E5241D]",
    drawerIdle: "text-[#14100E]",
  },
  developer: {
    header: "border-b border-white/12 bg-black/95 text-white",
    brandMuted: "text-[#8C8C8C]",
    linkActive: "font-medium text-white",
    linkIdle: "text-[#8C8C8C] hover:text-white",
    activeIndicator: "bg-white",
    resumeBtn:
      "border-white/30 text-white hover:border-[#C8A252] hover:bg-[#C8A252] hover:text-black",
    menuBtn: "border-white/25 text-white hover:border-white",
    focusRing: "focus-visible:outline-[#C8A252]",
    drawerBg: "bg-black text-white",
    drawerBorder: "border-white/12",
    drawerDivide: "divide-white/12",
    drawerActive: "text-[#C8A252]",
    drawerIdle: "text-white",
  },
} as const;

export function SiteNavigation({
  variant,
  isLightSurface = false,
}: SiteNavigationProps) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        menuBtnRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const themeKey =
    variant === "creative"
      ? isLightSurface
        ? "creativeLight"
        : "creativeDark"
      : variant;
  const theme = THEME_MAP[themeKey];
  const logoTone =
    themeKey === "creativeDark" || themeKey === "developer" ? "light" : "dark";

  return (
    <>
      <header
        className={`no-print fixed inset-x-0 top-0 z-40 transition-colors duration-200 ${theme.header}`}
      >
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <Link
            href="/"
            className={`inline-flex items-center gap-2.5 transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 ${theme.focusRing}`}
            aria-label="Bryson Mabilo Home"
          >
            <BmMonogram tone={logoTone} className="h-6 w-auto shrink-0" />
            <span className={`type-meta hidden sm:inline ${theme.brandMuted}`}>
              {OWNER.fullName}
            </span>
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-5 md:flex lg:gap-7"
          >
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`type-nav relative inline-flex items-center py-1 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 ${theme.focusRing} ${
                    active ? theme.linkActive : theme.linkIdle
                  }`}
                >
                  <span>{item.label}</span>
                  {active ? (
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-0 -bottom-0.5 h-[2px] ${theme.activeIndicator}`}
                    />
                  ) : null}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <Link
              href={OWNER.resume.route}
              className={`type-button inline-flex items-center gap-1.5 whitespace-nowrap border px-3 py-1.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 sm:px-4 sm:py-2 ${theme.focusRing} ${theme.resumeBtn}`}
            >
              <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="sm:hidden">Resume</span>
              <span className="hidden sm:inline">Download Resume</span>
            </Link>

            <button
              ref={menuBtnRef}
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="site-mobile-menu"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              className={`type-button inline-flex cursor-pointer items-center gap-1.5 border px-3 py-1.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 md:hidden ${theme.focusRing} ${theme.menuBtn}`}
            >
              {menuOpen ? (
                <>
                  <X className="h-4 w-4" aria-hidden="true" />
                  <span>Close</span>
                </>
              ) : (
                <>
                  <Menu className="h-4 w-4" aria-hidden="true" />
                  <span>Menu</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {menuOpen ? (
        <div
          id="site-mobile-menu"
          className={`no-print fixed inset-0 z-50 flex flex-col justify-between p-6 md:hidden ${theme.drawerBg}`}
        >
          <div
            className={`flex items-center justify-between border-b pb-4 ${theme.drawerBorder}`}
          >
            <BmMonogram tone={logoTone} className="h-6 w-auto" />
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                menuBtnRef.current?.focus();
              }}
              aria-label="Close navigation menu"
              className={`type-button inline-flex cursor-pointer items-center gap-1.5 border px-3 py-1.5 ${theme.menuBtn}`}
            >
              <X className="h-4 w-4" aria-hidden="true" />
              <span>Close</span>
            </button>
          </div>

          <nav aria-label="Mobile navigation" className="my-auto">
            <ul className={`divide-y ${theme.drawerDivide}`}>
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`type-page-title block py-4 ${
                      isActive(item.href)
                        ? theme.drawerActive
                        : theme.drawerIdle
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <Link
            href={OWNER.resume.route}
            className={`type-button inline-flex items-center justify-between border px-5 py-3.5 ${theme.resumeBtn}`}
          >
            <span>Download Resume</span>
            <Download className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      ) : null}
    </>
  );
}
