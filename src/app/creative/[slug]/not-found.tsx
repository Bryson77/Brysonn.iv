import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { BmMonogram } from "@/components/BmMonogram";
import { CREATIVE_PROJECTS, OWNER } from "@/data/portfolio";
import { resolveMediaUrl } from "@/lib/media";

export default function CreativeProjectNotFound() {
  return (
    <div className="relative flex min-h-dvh flex-col justify-between overflow-hidden bg-[#0B0706] text-[#F6EFEA]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-0 right-0 h-[55vh] bg-[radial-gradient(ellipse_at_top,#E5241D_0%,rgba(229,36,29,0.42)_42%,transparent_76%)]"
      />

      <header className="relative z-10 border-b border-[#F6EFEA]/12 bg-[#0B0706]/90">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 text-[#F6EFEA] transition-opacity hover:opacity-80"
            aria-label="Bryson Mabilo Home"
          >
            <BmMonogram tone="light" className="h-6 w-auto shrink-0" />
            <span className="type-meta hidden text-[#B4A69A] sm:inline">
              @{OWNER.handle}
            </span>
          </Link>

          <Link
            href="/creative"
            className="inline-flex items-center gap-1.5 border border-[#F6EFEA]/30 px-4 py-2 font-mono text-xs text-[#F6EFEA] transition-colors hover:border-[#E5241D] hover:bg-[#E5241D] hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Creative Studio</span>
          </Link>
        </div>
      </header>

      <main
        id="main-content"
        className="relative z-10 mx-auto my-auto w-full max-w-[1440px] px-5 py-16 sm:px-8 sm:py-24 lg:px-12"
      >
        <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <img
              src={resolveMediaUrl("/assets/brand/bryson-creative-logo.png")}
              alt="BRYSON Studio"
              width={1200}
              height={514}
              className="mb-6 h-auto w-44 sm:w-52"
            />
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#E5241D]">
              404 · Archive Not Found
            </p>
            <p
              aria-hidden="true"
              className="mt-3 font-creative text-[clamp(4.5rem,10vw,8rem)] font-extrabold leading-[0.88] tracking-[-0.05em] text-[#F6EFEA]"
            >
              404
            </p>
            <h1 className="mt-4 font-creative text-2xl font-bold tracking-tight text-[#F6EFEA] sm:text-3xl">
              This piece isn&apos;t in the archive.
            </h1>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#D8CCC2]">
              The creative direction page you requested does not exist. Head
              back to the Creative Studio or explore one of the studio showcases.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/creative"
                className="inline-flex items-center gap-2 bg-[#E5241D] px-5 py-3 font-mono text-xs text-white transition-colors hover:bg-white hover:text-[#0B0706]"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Creative Studio</span>
              </Link>
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 border border-[#F6EFEA]/25 px-5 py-3 font-mono text-xs text-[#F6EFEA] transition-colors hover:border-white"
              >
                <span>Home</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#B4A69A]">
              Creative Case Studies
            </p>
            <ul className="mt-4 divide-y divide-[#F6EFEA]/12 border-y border-[#F6EFEA]/12">
              {CREATIVE_PROJECTS.map((project) => (
                <li key={project.slug}>
                  <Link
                    href={`/creative/${project.slug}`}
                    className="group flex items-center justify-between gap-4 py-5 transition-colors hover:text-[#E5241D]"
                  >
                    <div>
                      <p className="font-creative text-lg font-bold tracking-tight text-[#F6EFEA] group-hover:text-[#E5241D]">
                        {project.title}
                      </p>
                      <p className="mt-1 font-mono text-xs text-[#B4A69A]">
                        {project.category} · {project.year}
                      </p>
                    </div>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-[#B4A69A] group-hover:text-[#E5241D]"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </main>

      <footer className="relative z-10 border-t border-[#F6EFEA]/12 px-5 py-6 sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 font-mono text-xs text-[#B4A69A]">
          <span>
            © 2026 {OWNER.fullName} · @{OWNER.handle}
          </span>
          <a
            href={`mailto:${OWNER.contactEmail}`}
            className="text-[#F6EFEA] hover:text-[#E5241D]"
          >
            {OWNER.contactEmail}
          </a>
        </div>
      </footer>
    </div>
  );
}
