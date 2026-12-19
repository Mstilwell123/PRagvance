import type { Metadata } from "next";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import GiftEducationPage from "@/components/gift/GiftEducationPage";
import { checkoutProvider } from "@/lib/billing/provider";
import { checkoutEnabled } from "@/lib/checkout/products";
import { isGiftCheckoutUiEnabled, isGiftInstallmentUiEnabled } from "@/lib/checkout/gift-public";
import { BRAND_OG } from "@/lib/site";

const DESC =
  "Gift an education to yourself, a friend, or family. Real portfolio projects and a year of AI Workforce membership from Pragvance.";

export const metadata: Metadata = {
  title: { absolute: "Gift Education | Pragvance.ai" },
  description: DESC,
  alternates: { canonical: "/gift" },
  openGraph: {
    title: "Gift Education | Pragvance.ai",
    description: DESC,
    url: "/gift",
    images: [BRAND_OG],
  },
};

export default function GiftPage() {
  const rail = checkoutProvider();
  const checkoutOn = isGiftCheckoutUiEnabled() || (rail === "whop" && checkoutEnabled());
  const installmentsOn = rail === "whop" ? true : isGiftInstallmentUiEnabled();
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Gift Education", path: "/gift" },
        ]}
      />
      <GiftEducationPage checkoutOn={checkoutOn} installmentsOn={installmentsOn} rail={rail} />
    </>
  );
}
