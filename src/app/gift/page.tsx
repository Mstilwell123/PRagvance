import type { Metadata } from "next";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import GiftEducationPage from "@/components/gift/GiftEducationPage";
import { pageSocial } from "@/lib/site";

const TITLE = "Gift Education | Pragvance.ai";
const DESC =
  "Gift an education to yourself, a friend, or family. Real portfolio projects and a year of AI Workforce membership from Pragvance.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: "/gift" },
  ...pageSocial(TITLE, DESC, "/gift"),
};

export default function GiftPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Gift Education", path: "/gift" },
        ]}
      />
      <GiftEducationPage />
    </>
  );
}
