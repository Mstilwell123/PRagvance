import type { Metadata } from "next";
import { Fraunces, Geist, Geist_Mono, Source_Sans_3 } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import AttributionCapture from "@/components/AttributionCapture";
import { BRAND_OG, SITE } from "@/lib/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const fraunces = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

const sourceSans = Source_Sans_3({
  variable: "--font-home-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Pragvance — Practical AI for Business | AI Workforce & Grok Bot Department",
    template: "%s | Pragvance",
  },
  description:
    "Staff a Grok Bot department — roles, skills, tools, routines. Join AI Workforce (from $50/mo). Practical AI built to advance your business.",
  keywords: [
    "Practical AI",
    "Grok Bot",
    "AI Workforce",
    "AI Assessment",
    "AI apps",
    "Pragvance",
  ],
  authors: [{ name: SITE.name }],
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE.url,
    siteName: SITE.name,
    title: "Pragvance — Practical AI for Business",
    description: SITE.tagline,
    images: [BRAND_OG],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pragvance — Practical AI for Business",
    description: SITE.tagline,
    images: [BRAND_OG.url],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${fraunces.variable} ${sourceSans.variable} antialiased`}
      >
        <JsonLd />
        <AttributionCapture />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
