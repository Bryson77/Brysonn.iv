import type { SVGProps } from "react";

/** Bespoke geometric BM monogram for Bryson Mabilo. */
export function BmMonogram({
  className = "h-5 w-auto",
  title = "BM",
  ...props
}: SVGProps<SVGSVGElement> & { title?: string }) {
  return (
    <svg
      viewBox="0 0 44 28"
      fill="none"
      role="img"
      aria-label={title}
      className={className}
      {...props}
    >
      {/* Architectural B stem & twin bowls */}
      <path
        d="M3 4H12.5C15.5 4 17.5 5.6 17.5 8.2C17.5 10.2 16.2 11.6 14.3 12.2C16.7 12.7 18.2 14.4 18.2 16.9C18.2 20.1 15.8 22 12.2 22H3V4Z"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinejoin="miter"
      />
      <path d="M3 12.6H13.4" stroke="currentColor" strokeWidth="2.1" />
      {/* Interlocking M peaks */}
      <path
        d="M23 22V4L31.5 15.2L40 4V22"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
    </svg>
  );
}
