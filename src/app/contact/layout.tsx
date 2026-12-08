import type { Metadata } from "next";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import { pageSocial, SITE } from "@/lib/site";

const title = "Contact";
const description =
  "Contact Pragvance at support@pragvance.ai. Talk about AI Workforce, a consultation, or your next AI app. PRAGVANCE LLC — Oregon.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/contact" },
  ...pageSocial(`${title} | ${SITE.name}`, description, "/contact"),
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
