import { WHOP_CHECKOUT } from "./billing/whop/storefront";

// Single source of truth for Pragvance prices (Pricing PRD v1.2, Oct 23 2026). USD.
export const PRICING = {
  aiWorkforce: { amount: "$50", basis: "/month", short: "from $50/mo", founders: "$50", standard: "$100" },
  doneForYou: {
    setup: "$4,998",
    setupBasis: "2 × $2,499",
    installment: "$2,499",
    support: "$500",
    supportBasis: "/month support",
  },
  consultation: { amount: "$199", basis: "/ session", duration: "60 minutes" },
  custom: { label: "Custom quote" },
  assessment: { label: "Free" },
} as const;

/** One page per priced product. Start Here links use these paths. */
export const PRODUCT_PAGES = {
  aiWorkforce: "/aiworkforce",
  doneForYou: "/done-for-you",
  consultation: "/consultation",
  customApp: "/custom-app",
} as const;

export const PRODUCTS = [
  { name: "MinutesIntel.ai", href: "https://www.minutesintel.ai/" },
  { name: "App N Saas Builder", href: "https://www.appnsaasbuilder.com/" },
  { name: "My Briefing", href: "https://mybriefing.us/", checkout: WHOP_CHECKOUT.myBriefing },
] as const;
