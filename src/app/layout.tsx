import type { Metadata, Viewport } from "next";
import { DM_Serif_Display, Geist, Geist_Mono, Syne } from "next/font/google";
import { DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL } from "@/lib/seo";
import "./globals.css";

const dmSerif = DM_Serif_Display({
  subsets: ["latin"],
  weight: "400",
  style: "normal",
  variable: "--font-dm-serif",
});

const geist = Geist({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-geist",
});

const syne = Syne({
  subsets: ["latin"],
  weight: ["400", "500", "700", "800"],
  variable: "--font-syne",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-geist-mono",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#000000",
};

const googleVerification = process.env.GOOGLE_SITE_VERIFICATION?.trim();
const bingVerification = process.env.BING_SITE_VERIFICATION?.trim();

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Bryson Mabilo | Founder & Computer Science Student",
    template: "%s | Bryson Mabilo",
  },
  description:
    "Bryson Mabilo is a computer science student and founder focused on agentic-driven development across Cohryn (powering Hooked by Mel), Estavo, Saktus, and Neudanii, with a separate creative studio under @brysonn.iv.",
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Bryson Mabilo | Founder & Computer Science Student",
    description:
      "Bryson Mabilo is a computer science student and founder focused on agentic-driven development across Cohryn (powering Hooked by Mel), Estavo, Saktus, and Neudanii, with a separate creative studio under @brysonn.iv.",
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: "en_ZA",
    type: "website",
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Bryson Mabilo | Founder & Computer Science Student",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bryson Mabilo | Founder & Computer Science Student",
    description:
      "Computer science student and founder focused on agentic-driven development across Cohryn, Hooked by Mel, Estavo, Saktus, and Neudanii, plus a creative studio under @brysonn.iv.",
    images: [DEFAULT_OG_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  ...(googleVerification || bingVerification
    ? {
        verification: {
          ...(googleVerification ? { google: googleVerification } : {}),
          ...(bingVerification
            ? { other: { "msvalidate.01": bingVerification } }
            : {}),
        },
      }
    : {}),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${dmSerif.variable} ${geist.variable} ${syne.variable} ${geistMono.variable}`}
    >
      <body className="min-h-dvh antialiased selection:bg-[#0F4C5C] selection:text-white">
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
