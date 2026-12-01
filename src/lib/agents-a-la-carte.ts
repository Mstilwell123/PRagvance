/**
 * Buyer-facing roster for Agents a la Carte (draft).
 *
 * Roster (20, one set) from Mark via Captain, Nov 30, 2026:
 * - 6:23 PM PT: drop the 15/5 split; Hack Bot deferred; one catalog.
 * - 6:24 PM PT: add VidBot in Hack Bot's old slot.
 *
 * Public blurbs: only scrubbed outcome/capability summaries may appear.
 * Captain will send those later. Until then, cards use a neutral Draft
 * placeholder. Do not read or paste Bot Builder's internal 18-description
 * Google Doc. VidBot keeps the one verified line Mark provided: an OBS
 * Studio how-to helper (Draft copy). News Curator stays role-pending.
 * App Builder's internal description was marked verified in the Nov 27
 * audit, but that wording is not used here until a scrubbed public
 * summary is provided.
 *
 * Removed (do not include): Hack Bot, AI Video Producer, Business Skills,
 * AppNanny. Old slugs redirect; see RETIRED_SLUG_REDIRECTS.
 *
 * Do not invent features, prices, metrics, testimonials, or numbers.
 */

import { SITE } from "@/lib/site";

export const ALACARTE_PATH = "/agents-a-la-carte";
export const ALACARTE_CANONICAL = `https://www.pragvance.ai${ALACARTE_PATH}`;
export const ALACARTE_NAV_LABEL = "Agents a la Carte";
export const ALACARTE_HEADLINE = "Build your business with AI agents, $99 a piece";
export const ALACARTE_INDEXABLE = false;
export const ALACARTE_OG_IMAGE =
  "https://www.pragvance.ai/brand/pragvance-banner-1280.webp";

export const KIT_PRICE = {
  amount: "$99",
  basis: "one-time",
  credit:
    "The $99 is a one-time kit price. It also becomes a 30-day credit you can apply once, toward AI Workforce on Skool or toward Done-for-You.",
} as const;

export const SKOOL_PRICE = {
  short: "$99/mo",
  href: SITE.skoolUrl,
} as const;

export const SETUP_CALL_PRICE = {
  range: "$199–$249",
  note: "Optional live setup call. A single price has not been set yet. Checkout for this call is not open on this page.",
} as const;

export type AgentStatus = "verified" | "draft" | "role-pending";

export type Agent = {
  slug: string;
  title: string;
  status: AgentStatus;
  /** Public card blurb. Neutral Draft placeholder until a scrubbed summary arrives. */
  summary: string;
};

export const AGENTS: readonly Agent[] = [
  {
    // Internal description was marked verified in the Nov 27 audit. Public card waits for a scrubbed summary.
    slug: "app-builder",
    title: "App Builder",
    status: "draft",
    summary: "A public summary has not been posted yet. It will be added after a scrubbed outcomes-and-capabilities description is provided.",
  },
  {
    slug: "chief-of-staff",
    title: "Chief of Staff",
    status: "draft",
    summary: "A public summary has not been posted yet. It will be added after a scrubbed outcomes-and-capabilities description is provided.",
  },
  {
    slug: "website-builder",
    title: "Website Builder",
    status: "draft",
    summary: "A public summary has not been posted yet. It will be added after a scrubbed outcomes-and-capabilities description is provided.",
  },
  {
    slug: "research-desk",
    title: "Research Desk",
    status: "draft",
    summary: "A public summary has not been posted yet. It will be added after a scrubbed outcomes-and-capabilities description is provided.",
  },
  {
    slug: "sales-manager",
    title: "Sales Manager",
    status: "draft",
    summary: "A public summary has not been posted yet. It will be added after a scrubbed outcomes-and-capabilities description is provided.",
  },
  {
    slug: "chief-revenue-officer",
    title: "Chief Revenue Officer",
    status: "draft",
    summary: "A public summary has not been posted yet. It will be added after a scrubbed outcomes-and-capabilities description is provided.",
  },
  {
    slug: "coo",
    title: "COO",
    status: "draft",
    summary: "A public summary has not been posted yet. It will be added after a scrubbed outcomes-and-capabilities description is provided.",
  },
  {
    slug: "opportunity-analyst",
    title: "Opportunity Analyst",
    status: "draft",
    summary: "A public summary has not been posted yet. It will be added after a scrubbed outcomes-and-capabilities description is provided.",
  },
  {
    slug: "product-judge",
    title: "Product Judge",
    status: "draft",
    summary: "A public summary has not been posted yet. It will be added after a scrubbed outcomes-and-capabilities description is provided.",
  },
  {
    slug: "board-admin",
    title: "Board Admin",
    status: "draft",
    summary: "A public summary has not been posted yet. It will be added after a scrubbed outcomes-and-capabilities description is provided.",
  },
  {
    slug: "taskmaster",
    title: "TaskMaster",
    status: "draft",
    summary: "A public summary has not been posted yet. It will be added after a scrubbed outcomes-and-capabilities description is provided.",
  },
  {
    slug: "filing-clerk",
    title: "Filing Clerk",
    status: "draft",
    summary: "A public summary has not been posted yet. It will be added after a scrubbed outcomes-and-capabilities description is provided.",
  },
  {
    slug: "work-tracker",
    title: "Work Tracker",
    status: "draft",
    summary: "A public summary has not been posted yet. It will be added after a scrubbed outcomes-and-capabilities description is provided.",
  },
  {
    // Only verified public line, from Mark via Captain (6:24 PM PT). Draft copy. Invent nothing more.
    slug: "vidbot",
    title: "VidBot",
    status: "draft",
    summary: "An OBS Studio how-to helper.",
  },
  {
    slug: "social-bot",
    title: "Social Bot",
    status: "draft",
    summary: "A public summary has not been posted yet. It will be added after a scrubbed outcomes-and-capabilities description is provided.",
  },
  {
    slug: "content-marketer",
    title: "Content Marketer",
    status: "draft",
    summary: "A public summary has not been posted yet. It will be added after a scrubbed outcomes-and-capabilities description is provided.",
  },
  {
    slug: "subscript",
    title: "Subscript",
    status: "draft",
    summary: "A public summary has not been posted yet. It will be added after a scrubbed outcomes-and-capabilities description is provided.",
  },
  {
    slug: "tiktokbot",
    title: "TikTokBot",
    status: "draft",
    summary: "A public summary has not been posted yet. It will be added after a scrubbed outcomes-and-capabilities description is provided.",
  },
  {
    slug: "bot-builder",
    title: "Bot Builder",
    status: "draft",
    summary: "A public summary has not been posted yet. It will be added after a scrubbed outcomes-and-capabilities description is provided.",
  },
  {
    // Role pending. Do not invent a job or reuse the old curator blurb.
    slug: "news-curator",
    title: "News Curator",
    status: "role-pending",
    summary: "Role to be decided. The Nov 27 audit left this unconfirmed and asked Mark to choose the role.",
  }

];

/** Old Nov 27 slugs and retired names. Permanent redirects to the current roster. */
export const RETIRED_SLUG_REDIRECTS: readonly { from: string; to: string }[] = [
  { from: "deep-dive-research", to: "research-desk" },
  { from: "chief-operating-officer", to: "coo" },
  { from: "strategy-advisor", to: "product-judge" },
  { from: "task-manager", to: "taskmaster" },
  { from: "filing-organizer", to: "filing-clerk" },
  { from: "operations-mapper", to: "work-tracker" },
  { from: "hack-bot", to: "vidbot" },
  { from: "social-media-manager", to: "social-bot" },
  { from: "subscription-auditor", to: "subscript" },
  { from: "short-form-video-marketer", to: "tiktokbot" },
  { from: "agent-architect", to: "bot-builder" },
];

export function agentBySlug(slug: string | null | undefined): Agent | undefined {
  if (!slug) return undefined;
  return AGENTS.find((agent) => agent.slug === slug);
}

export function agentPath(slug: string): string {
  return `${ALACARTE_PATH}/${slug}`;
}

export function agentCanonical(slug: string): string {
  return `https://www.pragvance.ai${agentPath(slug)}`;
}

export function statusLabel(status: AgentStatus): string {
  if (status === "verified") return "Description verified";
  if (status === "role-pending") return "Role to be decided";
  return "Draft copy";
}

export function agentInquiry(agent: Agent): { note: string; message: string } {
  return {
    note: `Inquiry about the ${agent.title} à la carte kit. This form does not take payment.`,
    message: `I have a question about the ${agent.title} kit. Kit checkout is not open.`,
  };
}

