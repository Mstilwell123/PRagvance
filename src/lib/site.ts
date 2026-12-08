import type { Metadata } from "next";
import { PRICING } from "./pricing";

/** Public AI Intellectual Capital landing page. Final domain is set (Nov 22, 2026). */
export const AI_INTELLECTUAL_CAPITAL_URL = "https://aiintellectualcapital.com";

export const SITE = {
  name: "Pragvance",
  legal: "PRAGVANCE LLC",
  tagline: "Practical AI. Built to advance your business.",
  /** Live host. The apex 308s to www. */
  url: "https://www.pragvance.ai",
  /** 1200×630 social card. Composed from the brand lockup in /public/brand. */
  ogImage: "/og.png",
  /** Wordmark that exists in the repo. /logo-lockup.png does not. */
  logo: "/brand/pragvance-banner-1280.webp",
  email: "support@pragvance.ai",
  location: "Oregon, USA",
  skoolUrl: "https://www.skool.com/aiworkforce",
  swarmPrice: PRICING.aiWorkforce.short,
} as const;

const ogImage = {
  url: SITE.ogImage,
  width: 1200,
  height: 630,
  alt: `${SITE.name} — ${SITE.tagline}`,
} as const;

/** Open Graph and Twitter cards whose title matches the document title. */
export function pageSocial(
  title: string,
  description: string,
  url: string,
): Pick<Metadata, "openGraph" | "twitter"> {
  return {
    openGraph: {
      title,
      description,
      url,
      type: "website",
      siteName: SITE.name,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage.url],
    },
  };
}

export const NAV = [
  { href: "/", label: "Home" },
  { href: "/aiworkforce", label: "AI Workforce" },
  { href: "/agents-a-la-carte", label: "Agents a la Carte" },
  { href: "/assessment", label: "AI Assessment" },
  { href: "/apps", label: "App / Saas" },
  { href: "/pricing", label: "Pricing" },
  { href: "/contact", label: "Contact" },
] as const;

export const AI_SPIN_UP_URL = "https://www.aispinup.io";

/** Pricing on AI Spin Up. A link only — checkout stays on that site. */
export const AI_SPIN_UP_PRICING_URL = "https://aispinup.io/#pricing-h";

/** Intro call for a custom app. Booking stays on Calendly. */
export const CUSTOM_APP_INTRO_CALL_URL = "https://calendly.com/pragvance/custom-app-intro-call";

const headerPages = NAV.filter(
  (item) => item.href !== "/" && item.href !== "/assessment" && item.href !== "/aiworkforce",
);
const assessment = NAV.find((item) => item.href === "/assessment");
const contactAt = headerPages.findIndex((item) => item.href === "/contact");

export type HeaderNavItem = { href: string; label: string; external?: boolean };

/** Desktop header and phone menu. Home stays on the logo. Footer keeps NAV. */
export const HEADER_NAV: readonly HeaderNavItem[] = [
  { href: AI_SPIN_UP_URL, label: "AI Spin Up", external: true },
  ...headerPages.slice(0, contactAt),
  ...(assessment ? [assessment] : []),
  ...headerPages.slice(contactAt),
  { href: SITE.skoolUrl, label: "Join AI Workforce", external: true },
];

export const FAQ = [
  {
    q: "What is Pragvance?",
    a: "Pragvance helps you staff a Grok Bot department — roles, skills, tools, and routines — and ships apps & Saas when the work needs a product. Practical AI built to advance your business.",
  },
  {
    q: "What is AI Workforce?",
    a: "AI Workforce is weekly live training on Skool ($99/mo) to build a Grok Bot agent team for your business — from your first bot to roles and agents that work together. Classroom + community stay on Skool; we teach, you build on your real work.",
  },
  {
    q: "What is the AI Assessment?",
    a: "A free 28-question diagnostic (0–84) that bands how your company uses AI — from chat toys to an operating layer — and points to AI Workforce, a consultation, or a custom build. It replaces the old Reality Check.",
  },
  {
    q: "Do you build custom AI apps?",
    a: "Yes. We turn a locked PRD into a shipped app — web or store — with an AI Guide in the loop so founders aren’t blocked waiting on a traditional PM. Portfolio products like MinutesIntel.ai live on their own domains.",
  },
  {
    q: "How do I contact Pragvance?",
    a: "Email support@pragvance.ai. PRAGVANCE LLC is an Oregon company.",
  },
] as const;

export const DESKS = [
  {
    name: "Inbox Triage",
    blurb: "Sort, label, and draft replies so priority mail hits the right desk first.",
  },
  {
    name: "Content Brief",
    blurb: "Turn a topic into a structured brief your writers or bots can ship from.",
  },
  {
    name: "Reel Scripts",
    blurb: "Outline short-form scripts with hooks, beats, and CTA options.",
  },
  {
    name: "Meeting Notes",
    blurb: "Capture decisions, owners, and next steps from a call transcript.",
  },
  {
    name: "Lead Qualifier",
    blurb: "Score inbound interest and route warm leads with a clear handoff note.",
  },
  {
    name: "Ops Checklist",
    blurb: "Run a recurring ops routine with status, blockers, and follow-ups.",
  },
] as const;
