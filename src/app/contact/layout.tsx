import type { Metadata } from "next";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import { BRAND_OG } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Pragvance at support@pragvance.ai. Talk about AI Workforce, a consultation, or your next AI app. PRAGVANCE LLC — Oregon.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact Pragvance",
    description: "support@pragvance.ai — AI Workforce, consultation, and custom builds.",
    url: "/contact",
    images: [BRAND_OG],
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ]}
      />
      {children}
    </>
  );
}
