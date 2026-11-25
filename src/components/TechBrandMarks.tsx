import type { SVGProps } from "react";

export type TechId =
  | "react"
  | "nextjs"
  | "typescript"
  | "javascript"
  | "tailwindcss"
  | "expo"
  | "yoco"
  | "supabase"
  | "postgresql"
  | "mysql"
  | "sql"
  | "java"
  | "aws"
  | "cloudflare"
  | "resend"
  | "api"
  | "webhook"
  | "architecture"
  | "git"
  | "github"
  | "ai"
  | "esp32"
  | "electronics";

export function CohrynBrandMark({
  size = 28,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      role="img"
      aria-label="Cohryn"
      className={className}
    >
      <rect
        x="2"
        y="2"
        width="60"
        height="60"
        rx="14"
        fill="#000000"
        stroke="rgba(255,255,255,0.22)"
        strokeWidth="1.5"
      />
      <g fill="none" stroke="#FFFFFF" strokeLinecap="round" strokeWidth="2.6">
        <path d="M15.3 26.2H23.9M7.9 32.9H23.9M15.3 39.6H23.9" />
        <path d="M22.9 20.3H27.8L28.9 25.5" />
      </g>
      <path
        fill="#FFFFFF"
        d="M27 23.6H53.9C54.9 23.6 55.4 24.3 55.1 25.2L51.6 38.6C51.4 39.4 50.8 39.8 50 39.8H28C27.2 39.8 26.6 39.2 26.6 38.4V24C26.6 23.8 26.8 23.6 27 23.6Z"
      />
      <path
        fill="none"
        stroke="#000000"
        strokeWidth="3.4"
        strokeLinecap="round"
        d="M44.6 28.1A5.4 5.4 0 1 0 44.6 35.3"
      />
      <circle cx="30" cy="44.6" r="3.7" fill="#FFFFFF" />
      <circle cx="40.2" cy="44.6" r="3.7" fill="#FFFFFF" />
    </svg>
  );
}

export function TechBrandMark({
  id,
  className = "h-5 w-5",
  ...props
}: { id: TechId } & SVGProps<SVGSVGElement>) {
  switch (id) {
    case "react":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className} {...props}>
          <circle cx="12" cy="12" r="2.1" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="10" ry="4" stroke="currentColor" strokeWidth="1.4" />
          <ellipse cx="12" cy="12" rx="10" ry="4" stroke="currentColor" strokeWidth="1.4" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="10" ry="4" stroke="currentColor" strokeWidth="1.4" transform="rotate(120 12 12)" />
        </svg>
      );
    case "nextjs":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className} {...props}>
          <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.5" />
          <path d="M9 16V8.5L16.8 18.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M15.2 8.5V13.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "typescript":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className} {...props}>
          <rect x="2.5" y="2.5" width="19" height="19" rx="2.5" stroke="currentColor" strokeWidth="1.5" />
          <path d="M6.5 11.2H11.5M9 11.2V17.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" />
          <path d="M17.2 12.1C16.6 11.4 15.7 11.1 14.8 11.2C13.6 11.3 13 12 13 12.9C13 14.5 17.5 13.8 17.5 15.9C17.5 17 16.5 17.6 15.2 17.6C14.1 17.6 13.2 17.2 12.6 16.6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "javascript":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className} {...props}>
          <rect x="2.5" y="2.5" width="19" height="19" rx="2.5" stroke="currentColor" strokeWidth="1.5" />
          <path d="M10.5 11.2V15.8C10.5 16.9 9.8 17.6 8.7 17.6C7.9 17.6 7.3 17.2 6.9 16.6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M17.4 12.1C16.8 11.4 15.9 11.1 15 11.2C13.8 11.3 13.2 12 13.2 12.9C13.2 14.5 17.7 13.8 17.7 15.9C17.7 17 16.7 17.6 15.4 17.6C14.3 17.6 13.4 17.2 12.8 16.6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "tailwindcss":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className} {...props}>
          <path d="M7.5 10.5C8.5 7.5 10.7 6.5 13.2 7C14.8 7.3 15.8 8.4 16.9 9.5C18.2 10.8 19.6 11.2 21.5 9.8C20.5 12.8 18.3 13.8 15.8 13.3C14.2 13 13.2 11.9 12.1 10.8C10.8 9.5 9.4 9.1 7.5 10.5Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M2.5 16C3.5 13 5.7 12 8.2 12.5C9.8 12.8 10.8 13.9 11.9 15C13.2 16.3 14.6 16.7 16.5 15.3C15.5 18.3 13.3 19.3 10.8 18.8C9.2 18.5 8.2 17.4 7.1 16.3C5.8 15 4.4 14.6 2.5 16Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
        </svg>
      );
    case "expo":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className} {...props}>
          <path
            d="M4.5 18.5L11.1 5.8C11.5 5 12.5 5 12.9 5.8L19.5 18.5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M7.5 14.5H16.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case "yoco":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className} {...props}>
          <rect x="3" y="5.5" width="18" height="13" rx="2" stroke="currentColor" strokeWidth="1.5" />
          <path d="M3 10H21" stroke="currentColor" strokeWidth="1.5" />
          <path d="M7 14.5H11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "supabase":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className} {...props}>
          <path d="M13.3 21.2C12.7 21.9 11.5 21.5 11.5 20.5V13.5H4.8C3.8 13.5 3.3 12.3 4 11.6L11.7 2.8C12.3 2.1 13.5 2.5 13.5 3.5V10.5H19.2C20.2 10.5 20.7 11.7 20 12.4L13.3 21.2Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      );
    case "postgresql":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className} {...props}>
          <path d="M12 4.5C8 4.5 5.5 7 5.5 10.8C5.5 13.5 6.8 15.6 8.5 16.5V19.5C8.5 20.3 9.2 21 10 21C10.8 21 11.5 20.3 11.5 19.5V15.5C11.5 15.5 12 16 12.8 16C15.7 16 18.5 14 18.5 10.5C18.5 6.8 15.7 4.5 12 4.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          <circle cx="9.5" cy="9.5" r="1" fill="currentColor" />
          <circle cx="14.5" cy="9.5" r="1" fill="currentColor" />
        </svg>
      );
    case "mysql":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className} {...props}>
          <ellipse cx="12" cy="6.5" rx="7" ry="2.75" stroke="currentColor" strokeWidth="1.5" />
          <path d="M5 6.5V17.5C5 19.02 8.13 20.25 12 20.25C15.87 20.25 19 19.02 19 17.5V6.5" stroke="currentColor" strokeWidth="1.5" />
          <path d="M5 10.2C5 11.72 8.13 12.95 12 12.95C15.87 12.95 19 11.72 19 10.2" stroke="currentColor" strokeWidth="1.4" />
          <path d="M5 13.9C5 15.42 8.13 16.65 12 16.65C15.87 16.65 19 15.42 19 13.9" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      );
    case "java":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className} {...props}>
          <path d="M6 12H16V15.5C16 17.98 13.98 20 11.5 20H10.5C8.02 20 6 17.98 6 15.5V12Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M16 13H17.8C18.9 13 19.8 13.9 19.8 15C19.8 16.1 18.9 17 17.8 17H16" stroke="currentColor" strokeWidth="1.5" />
          <path d="M9.5 4.5C9.5 6.2 11.5 6.5 11.5 8.5M13 4.5C13 6.2 15 6.5 15 8.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case "aws":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className} {...props}>
          <path d="M4.5 15.2C8.8 18.4 14.8 18.5 19.3 15.4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M17.5 14.3L20.1 14.9L19.4 17.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M5.5 11.5L7.4 6.5L9.3 11.5M6.2 10H8.6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M10.8 6.5L12 11.5L13.3 7.5L14.6 11.5L15.8 6.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M19.5 7.2C18.9 6.6 17.7 6.5 17.3 7.3C16.9 8.3 19.7 8.4 19.5 10.2C19.3 11.4 17.8 11.7 16.9 11" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case "cloudflare":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className} {...props}>
          <path d="M6.5 17.5H18.2C19.8 17.5 21 16.3 21 14.8C21 13.4 19.9 12.2 18.5 12.1C18.1 9.2 15.6 7 12.6 7C10.1 7 8 8.5 7.1 10.7C4.8 10.9 3 12.7 3 14.9C3 16.4 4.6 17.5 6.5 17.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      );
    case "resend":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className} {...props}>
          <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
          <path d="M4 7L12 13L20 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "sql":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className} {...props}>
          <rect x="3.5" y="4.5" width="17" height="15" rx="2" stroke="currentColor" strokeWidth="1.5" />
          <path d="M3.5 9.5H20.5M9.5 9.5V19.5" stroke="currentColor" strokeWidth="1.4" />
          <path d="M12.5 13L15 14.5L12.5 16M16 16H18" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "api":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className} {...props}>
          <circle cx="5.5" cy="12" r="2.5" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="18.5" cy="12" r="2.5" stroke="currentColor" strokeWidth="1.5" />
          <path d="M8 12H16M13.5 9.5L16 12L13.5 14.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M10.5 6.5H13.5M10.5 17.5H13.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case "webhook":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className} {...props}>
          <circle cx="12" cy="5.5" r="2.25" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="6.5" cy="17.5" r="2.25" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="17.5" cy="17.5" r="2.25" stroke="currentColor" strokeWidth="1.5" />
          <path d="M10.7 7.4L7.7 15.5M13.3 7.4L16.3 15.5M8.8 17.5H15.2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "architecture":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className} {...props}>
          <rect x="8.5" y="3.5" width="7" height="4.5" rx="1" stroke="currentColor" strokeWidth="1.5" />
          <rect x="3.5" y="15.5" width="6.5" height="5" rx="1" stroke="currentColor" strokeWidth="1.5" />
          <rect x="14" y="15.5" width="6.5" height="5" rx="1" stroke="currentColor" strokeWidth="1.5" />
          <path d="M12 8V11.5M6.75 15.5V11.5H17.25V15.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "git":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className} {...props}>
          <circle cx="7" cy="6" r="2.2" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="7" cy="18" r="2.2" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="17" cy="9" r="2.2" stroke="currentColor" strokeWidth="1.5" />
          <path d="M7 8.2V15.8M7 11.8C7 9.8 11.2 9 14.8 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "github":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className} {...props}>
          <path
            d="M9 19C4.7 20.4 4.7 16.5 3 16M15 21V17.5C15 16.5 15.1 16.1 14.5 15.5C17.3 15.2 20 14.1 20 9.5C20 8.2 19.5 7 18.7 6.1C19 5.3 18.9 4.3 18.5 3.5C18.5 3.5 17.5 3.2 15.2 4.7C13.1 4.1 10.9 4.1 8.8 4.7C6.5 3.2 5.5 3.5 5.5 3.5C5.1 4.3 5 5.3 5.3 6.1C4.5 7 4 8.2 4 9.5C4 14.1 6.7 15.2 9.5 15.5C8.9 16.1 9 16.7 9 17.5V21"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "ai":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className} {...props}>
          <rect x="6" y="6" width="12" height="12" rx="2" stroke="currentColor" strokeWidth="1.5" />
          <path d="M9.5 9.5H14.5V14.5H9.5V9.5Z" stroke="currentColor" strokeWidth="1.3" />
          <path d="M9 3V6M15 3V6M9 18V21M15 18V21M3 9H6M3 15H6M18 9H21M18 15H21" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case "esp32":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className} {...props}>
          <rect x="6.5" y="7" width="11" height="11" rx="1.8" stroke="currentColor" strokeWidth="1.5" />
          <path d="M9.5 4.2C11 3 13 3 14.5 4.2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M9.8 11.5C11 10.4 13 10.4 14.2 11.5M10.9 13.4C11.5 12.8 12.5 12.8 13.1 13.4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          <circle cx="12" cy="15.2" r="0.8" fill="currentColor" />
          <path d="M4 10H6.5M4 12.5H6.5M4 15H6.5M17.5 10H20M17.5 12.5H20M17.5 15H20M10 18V20.5M14 18V20.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case "electronics":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className} {...props}>
          <circle cx="4.5" cy="12" r="1.8" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="19.5" cy="12" r="1.8" stroke="currentColor" strokeWidth="1.5" />
          <path d="M6.3 12H8.2L9.4 9L11.2 15L13 9L14.8 15L16 12H17.7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M9 18.5H15" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          <circle cx="7.5" cy="18.5" r="1" fill="currentColor" />
          <circle cx="16.5" cy="18.5" r="1" fill="currentColor" />
        </svg>
      );
  }
}
