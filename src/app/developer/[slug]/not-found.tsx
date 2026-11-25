import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { BmMonogram } from "@/components/BmMonogram";
import { DEV_PRODUCTS, OWNER } from "@/data/portfolio";

export default function DeveloperProjectNotFound() {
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
            <span className="type-meta hidden text-[#404045] sm:inline">
              {OWNER.fullName}
            </span>
          </Link>

          <Link
            href="/developer"
            className="type-button inline-flex items-center gap-1.5 border border-[#111111] px-4 py-2 text-[#111111] transition-colors hover:bg-[#111111] hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Developer Portfolio</span>
          </Link>
        </div>
      </header>

      <main
        id="main-content"
        className="mx-auto my-auto w-full max-w-[1440px] px-5 py-16 sm:px-8 sm:py-24 lg:px-12"
      >
        <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="type-meta text-[#E5241D]">404 · Project Not Found</p>
            <p
              aria-hidden="true"
              className="mt-4 font-display text-[clamp(4.5rem,11vw,8.5rem)] leading-[0.88] tracking-[-0.03em] text-[#111111]"
            >
              404
            </p>
            <h1 className="type-section mt-6 text-[#111111]">
              That project isn&apos;t here.
            </h1>
            <p className="type-body mt-4 max-w-md text-[#404045]">
              There is no software case study at this URL. Browse the live
              platforms and engineering case studies below, or return to the
              Developer Portfolio.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/developer"
                className="type-button inline-flex items-center gap-2 bg-[#111111] px-5 py-3 text-[#FFFFFF] transition-colors hover:bg-[#E5241D]"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Developer Portfolio</span>
              </Link>
              <Link
                href="/"
                className="type-button inline-flex items-center gap-1.5 border border-[#111111]/25 px-5 py-3 text-[#111111] transition-colors hover:border-[#111111]"
              >
                <span>Home</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <p className="type-meta text-[#E5241D]">Software Case Studies</p>
            <ul className="mt-4 divide-y divide-[#111111]/12 border-y border-[#111111]/12">
              {DEV_PRODUCTS.map((product) => (
                <li key={product.slug}>
                  <Link
                    href={`/developer/${product.slug}`}
                    className="group flex items-center justify-between gap-4 py-5 transition-colors hover:text-[#E5241D]"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <p className="type-subheading text-[#111111] group-hover:text-[#E5241D]">
                          {product.name}
                        </p>
                        {product.systemLayer ? (
                          <span className="type-meta border border-[#E5241D]/25 bg-[#E5241D]/8 px-2 py-0.5 text-[#E5241D]">
                            {product.systemLayer}
                          </span>
                        ) : null}
                      </div>
                      <p className="type-caption mt-1 text-[#404045]">
                        {product.category}
                      </p>
                    </div>
                    <span className="type-meta inline-flex shrink-0 items-center gap-1.5 text-[#404045] group-hover:text-[#E5241D]">
                      <span>View Project</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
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
            © 2026 {OWNER.fullName} · Developer Portfolio
          </span>
          <a
            href={`mailto:${OWNER.contactEmail}`}
            className="link-underline text-[#111111]"
          >
            {OWNER.contactEmail}
          </a>
        </div>
      </footer>
    </div>
  );
}
