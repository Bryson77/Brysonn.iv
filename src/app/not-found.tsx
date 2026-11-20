import Link from "next/link";
import { BmMonogram } from "@/components/BmMonogram";

export default function NotFound() {
  return (
    <div className="flex min-h-dvh flex-col justify-between bg-[#FAFAF7] px-5 py-8 text-[#111111] sm:px-10">
      <header className="mx-auto flex w-full max-w-[1440px] items-center justify-between">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-[#111111]"
          aria-label="Bryson Mabilo Home"
        >
          <BmMonogram className="h-5 w-auto" />
        </Link>
        <Link
          href="/"
          className="type-button bg-[#111111] px-5 py-2.5 text-[#FAFAF7] transition-colors hover:bg-[#0F4C5C]"
        >
          Home
        </Link>
      </header>

      <main
        id="main-content"
        className="mx-auto my-auto max-w-2xl py-16 text-center"
      >
        <p className="type-meta text-[#0F4C5C]">Page Not Found</p>
        <h1 className="type-display mt-4">Page not found.</h1>
        <p className="type-body mt-5 text-[#5C5C57]">
          The requested page does not exist. Choose a section below to continue
          exploring.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/"
            className="type-button border border-[#111111] px-6 py-2.5 text-[#111111] transition-colors hover:bg-[#111111] hover:text-[#FAFAF7]"
          >
            Home
          </Link>
          <Link
            href="/creative"
            className="type-button border border-[#111111]/20 px-6 py-2.5 text-[#111111] transition-colors hover:border-[#E5241D] hover:text-[#E5241D]"
          >
            Creative Studio
          </Link>
          <Link
            href="/developer"
            className="type-button border border-[#111111]/20 px-6 py-2.5 text-[#111111] transition-colors hover:border-[#0F4C5C] hover:text-[#0F4C5C]"
          >
            Developer Portfolio
          </Link>
        </div>
      </main>

      <footer className="type-meta mx-auto w-full max-w-[1440px] border-t border-[#111111]/12 pt-5 text-center text-[#5C5C57]">
        Bryson Mabilo · brysonn.iv
      </footer>
    </div>
  );
}
