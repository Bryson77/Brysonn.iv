import type { Metadata, Viewport } from "next";
import { DM_Serif_Display, Geist, Geist_Mono, Syne } from "next/font/google";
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

export const metadata: Metadata = {
  title: {
    default: "Bryson Mabilo — Founder & Software Developer",
    template: "%s — Bryson Mabilo",
  },
  description:
    "Personal portfolio of Bryson Mabilo — founder of Cohryn and Estavo, creator of Saktus, and full-stack software developer based in South Africa, with a separate creative studio under @brysonn.iv.",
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
