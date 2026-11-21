import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });
const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
});

export const metadata: Metadata = {
  title: "Rua'a Alshadfan — UI/UX & Visual Designer",
  description:
    "Portfolio of Rua'a Alshadfan, a UI/UX & Visual Designer in Amman, Jordan. Interfaces, responsive web, brand identity, social & ad creatives, and AI-assisted visuals.",
  keywords: [
    "Rua'a Alshadfan",
    "UI/UX Designer",
    "Visual Designer",
    "Amman",
    "Jordan",
    "Figma",
    "Portfolio",
  ],
  authors: [{ name: "Rua'a Alshadfan" }],
  openGraph: {
    title: "Rua'a Alshadfan — UI/UX & Visual Designer",
    description:
      "Interfaces that feel effortless. Visuals people remember. Based in Amman, Jordan.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0b0b0c",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${geist.variable} ${geistMono.variable} ${instrument.variable}`}
    >
      <body className="grain font-sans antialiased">{children}</body>
    </html>
  );
}
