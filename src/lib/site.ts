import { PRICING } from "./pricing";
import { WHOP_CHECKOUT, WHOP_STORE } from "./billing/whop/storefront";

/** Public AI Intellectual Capital checkout on Whop. */
export const AI_INTELLECTUAL_CAPITAL_URL = WHOP_CHECKOUT.intellectualCapital;

export const AI_WORKFORCE_URL = WHOP_CHECKOUT.aiWorkforce;
export const AI_WORKFORCE_FOUNDERS_CHECKOUT_URL = WHOP_CHECKOUT.aiWorkforceFounders;
export const AI_WORKFORCE_STANDARD_CHECKOUT_URL = WHOP_CHECKOUT.aiWorkforceStandard;

export const SITE = {
  name: "Pragvance",
  legal: "PRAGVANCE LLC",
  tagline: "Practical AI. Built to advance your business.",
  url: "https://www.pragvance.ai",
  email: "support@pragvance.ai",
  location: "Oregon, USA",
  workforceUrl: AI_WORKFORCE_URL,
  swarmPrice: PRICING.aiWorkforce.short,
} as const;

/** New emblem. Header uses the mark; social cards use the full lockup. */
export const BRAND_OG = {
  url: "/brand/pragvance-og.webp",
  width: 1200,
  height: 630,
  alt: "Pragvance.ai",
} as const;

export const NAV = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/aiworkforce", label: "AI Workforce" },
  { href: "/agents-a-la-carte", label: "Agents a la Carte" },
  { href: "/agentos", label: "Agent OS" },
  { href: "/assessment", label: "AI Assessment" },
  { href: "/apps", label: "App / Saas" },
  { href: "/pricing", label: "Pricing" },
  { href: "/contact", label: "Contact" },
] as const;

/**
 * Public profiles already present in this repo. Organization JSON-LD `sameAs`
 * and the footer both read this list. Do not invent LinkedIn, Clutch,
 * Crunchbase, or X URLs.
 */
export const PUBLIC_PROFILES = [
  { name: "Whop", href: WHOP_STORE },
  // TODO: LinkedIn — add the verified company URL when Mark provides it.
  // TODO: Clutch — add the verified listing URL when Mark provides it.
  // TODO: Crunchbase — add the verified organization URL when Mark provides it.
  // TODO: X — add the verified profile URL when Mark provides it.
] as const;

export const SAME_AS = PUBLIC_PROFILES.map((profile) => profile.href);

export const AI_SPIN_UP_URL = "https://www.aispinup.io";

/** Pricing on AI Spin Up. A link only — checkout stays on that site. */
export const AI_SPIN_UP_PRICING_URL = "https://aispinup.io/#pricing-h";

/** Intro call for a custom app. Booking stays on Calendly. */
export const CUSTOM_APP_INTRO_CALL_URL = "https://calendly.com/pragvance/custom-app-intro-call";

export type HeaderNavItem = { href: string; label: string; external?: boolean };

/** Desktop header and phone menu. Home stays on the logo. Footer keeps NAV, including Contact. */
export const HEADER_NAV: readonly HeaderNavItem[] = [
  { href: "/agents-a-la-carte", label: "Agents a la Carte" },
  { href: "/apps", label: "App / Saas" },
  { href: "/ai-audit", label: "AI Audit" },
  { href: "/pricing", label: "Pricing" },
  { href: "/assessment", label: "AI Assessment" },
  { href: SITE.workforceUrl, label: "Join AI Workforce", external: true },
];

export const FAQ = [
  {
    q: "What is Pragvance?",
    a: "Pragvance helps you staff a Grok Bot department — roles, skills, tools, and routines — and ships apps & Saas when the work needs a product. Practical AI built to advance your business.",
  },
  {
    q: "What is AI Workforce?",
    a: "AI Workforce is weekly live training on Whop (Founders $50/mo, Standard $100/mo) to build a Grok Bot agent team for your business — from your first bot to roles and agents that work together. Classroom + community stay with AI Workforce; we teach, you build on your real work.",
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
  {
    q: "Can you set up AI agents for my small business?",
    a: "Yes. Done-for-You setup is $4,998, plus $500/month for support. If you prefer to build the agents yourself, AI Workforce training starts at $50/month.",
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
