/**
 * Buyer-facing roster for Agents a la Carte (draft).
 *
 * Roster (20, one set) from Mark via Captain, Nov 30, 2026:
 * - 6:23 PM PT: drop the 15/5 split; Hack Bot deferred; one catalog.
 * - 6:24 PM PT: add VidBot in Hack Bot's old slot.
 *
 * App Builder: Nov 27 audit marked its description complete and verified
 * for internal use, but did not quote the approved public card wording.
 * The card uses a short status line until that wording is pasted. It is
 * not labeled "Draft copy".
 *
 * Seventeen roles are being rewritten by Bot Builder and are labeled
 * Draft copy. VidBot is "an OBS Studio how-to helper" only (Draft copy;
 * invent nothing more). News Curator is a "role to be decided" draft
 * placeholder.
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
  /** Short text from the audit or a neutral placeholder. */
  summary: string;
};

export const AGENTS: readonly Agent[] = [
  {
    slug: "app-builder",
    title: "App Builder",
    status: "verified",
    // Audit: only description marked complete and verified for internal use.
    // The audit did not quote the approved card wording.
    summary:
      "The Nov 27 audit marks this description complete and verified for internal use. Approved public card wording has not been pasted here yet.",
  },
  {
    slug: "chief-of-staff",
    title: "Chief of Staff",
    status: "draft",
    summary:
      "Public role name from the Nov 27 audit: Chief of Staff. Being rewritten by Bot Builder. A complete public description has not been approved yet.",
  },
  {
    slug: "website-builder",
    title: "Website Builder",
    status: "draft",
    summary:
      "Public role name from the Nov 27 audit: Website Builder. Being rewritten by Bot Builder. A complete public description has not been approved yet.",
  },
  {
    slug: "research-desk",
    title: "Research Desk",
    status: "draft",
    summary:
      "Public role name from the Nov 27 audit: Research Desk. Being rewritten by Bot Builder. A complete public description has not been approved yet.",
  },
  {
    slug: "sales-manager",
    title: "Sales Manager",
    status: "draft",
    summary:
      "Public role name from the Nov 27 audit: Sales Manager. Being rewritten by Bot Builder. A complete public description has not been approved yet.",
  },
  {
    slug: "chief-revenue-officer",
    title: "Chief Revenue Officer",
    status: "draft",
    summary:
      "Public role name from the Nov 27 audit: Chief Revenue Officer. Being rewritten by Bot Builder. A complete public description has not been approved yet.",
  },
  {
    slug: "coo",
    title: "COO",
    status: "draft",
    summary:
      "Public role name from the Nov 27 audit: COO. Being rewritten by Bot Builder. A complete public description has not been approved yet.",
  },
  {
    slug: "opportunity-analyst",
    title: "Opportunity Analyst",
    status: "draft",
    summary:
      "Public role name from the Nov 27 audit: Opportunity Analyst. Being rewritten by Bot Builder. A complete public description has not been approved yet.",
  },
  {
    slug: "product-judge",
    title: "Product Judge",
    status: "draft",
    summary:
      "Public role name from the Nov 27 audit: Product Judge. Being rewritten by Bot Builder. A complete public description has not been approved yet.",
  },
  {
    slug: "board-admin",
    title: "Board Admin",
    status: "draft",
    summary:
      "The Nov 27 audit says the live bot is a stub, and a Library profile describes a morning-brief product. Being rewritten by Bot Builder. A complete public description has not been approved yet.",
  },
  {
    slug: "taskmaster",
    title: "TaskMaster",
    status: "draft",
    summary:
      "The Nov 27 audit says the live bot is a stub, and a Library profile mentions lists, calendar, and confirmation watches. Being rewritten by Bot Builder. A complete public description has not been approved yet.",
  },
  {
    slug: "filing-clerk",
    title: "Filing Clerk",
    status: "draft",
    summary:
      "Public role name from the Nov 27 audit: Filing Clerk. Being rewritten by Bot Builder. A complete public description has not been approved yet.",
  },
  {
    slug: "work-tracker",
    title: "Work Tracker",
    status: "draft",
    summary:
      "Public role name from the Nov 27 audit: Work Tracker. Being rewritten by Bot Builder. A complete public description has not been approved yet.",
  },
  {
    slug: "vidbot",
    title: "VidBot",
    status: "draft",
    // 6:24 PM PT: added in Hack Bot's slot. Only verified description:
    // "an OBS Studio how-to helper". Invent nothing more.
    summary: "An OBS Studio how-to helper.",
  },
  {
    slug: "social-bot",
    title: "Social Bot",
    status: "draft",
    summary:
      "Public role name from the Nov 27 audit: Social Bot. Being rewritten by Bot Builder. A complete public description has not been approved yet.",
  },
  {
    slug: "content-marketer",
    title: "Content Marketer",
    status: "draft",
    summary:
      "Public role name from the Nov 27 audit: Content Marketer. Being rewritten by Bot Builder. A complete public description has not been approved yet.",
  },
  {
    slug: "subscript",
    title: "Subscript",
    status: "draft",
    summary:
      "Public role name from the Nov 27 audit: Subscript. Being rewritten by Bot Builder. A complete public description has not been approved yet.",
  },
  {
    slug: "tiktokbot",
    title: "TikTokBot",
    status: "draft",
    summary:
      "Public role name from the Nov 27 audit: TikTokBot. Being rewritten by Bot Builder. A complete public description has not been approved yet.",
  },
  {
    slug: "bot-builder",
    title: "Bot Builder",
    status: "draft",
    summary:
      "Public role name from the Nov 30 roster: Bot Builder. Being rewritten by Bot Builder. A complete public description has not been approved yet.",
  },
  {
    slug: "news-curator",
    title: "News Curator",
    status: "role-pending",
    // Do not invent a role. Mark still needs to choose it.
    summary:
      "Role to be decided. The Nov 27 audit left this unconfirmed and asked Mark to choose the role. A complete public description has not been approved yet.",
  },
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

