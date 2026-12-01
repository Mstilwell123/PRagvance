/**
 * Buyer-facing roster for Agents a la Carte (draft).
 *
 * Roster (20, one set) from Mark via Captain, Nov 30, 2026:
 * - 6:23 PM PT: drop the 15/5 split; Hack Bot deferred; one catalog.
 * - 6:24 PM PT: add VidBot in Hack Bot's old slot.
 *
 * Public blurbs come only from the scrubbed public summaries (outcomes
 * and capabilities, no recipe or implementation details) in
 * /workspace/desc-pass/public/public.md. Do not read or paste Bot
 * Builder's internal description Google Doc. Mark has not approved this
 * copy: every card and detail page stays labeled
 * "Draft copy, pending Mark's approval", and the page stays noindex.
 *
 * Eighteen of the twenty kits have a public summary. App Builder has no
 * summary in that set, so it keeps its existing verified one-line blurb.
 * News Curator stays role-pending. Page titles stay on the roster names;
 * public-summary name differences are reported to Mark, not renamed here.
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

export const DRAFT_APPROVAL_LABEL = "Draft copy, pending Mark's approval";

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
  /** Card and detail lead: the one-line promise, or a held/pending stand-in. */
  summary: string;
  /** Outcome bullets for the detail page. Omitted when no public summary exists. */
  outcomes?: readonly string[];
  /** "Who it's for" line for the detail page. */
  audience?: string;
};

export const AGENTS: readonly Agent[] = [
  {
    // No public summary in the 18. Existing Nov 27 verified one-line blurb is kept. Longer does/weekOne/connectorNote left out as recipe-level. Still labeled pending Mark's approval.
    slug: "app-builder",
    title: "App Builder",
    status: "draft",
    summary: "Turns a product idea into a first-slice brief: screens, the path a user takes, and what the app must remember.",
  },
  {
    slug: "chief-of-staff",
    title: "Chief of Staff",
    status: "draft",
    summary: "Get your time back from managing your AI team. You make the decisions; the work gets done.",
    outcomes: [
      "You stop chasing agents: every request is owned and finished, with no work done twice.",
      "You know in one read what needs your yes, what's stuck and what moved.",
      "You start and end each day knowing exactly where things stand and what matters tomorrow.",
      "You stay in control: nothing goes out, gets paid or goes live without your say-so.",
    ],
    audience: "Founders and operators running three or more AI agents who spend too much time managing them.",
  },
  {
    slug: "website-builder",
    title: "Website Builder",
    status: "draft",
    summary: "A website that looks premium and gets your business found and recommended by search engines and AI assistants.",
    outcomes: [
      "Visitors understand what you offer in seconds, on any phone or screen.",
      "Your pages show up when buyers search, and AI assistants can recommend you by name.",
      "Every new page launches aimed at the words your buyers actually use.",
      "You approve every change before the public sees it.",
    ],
    audience: "Small businesses and founders who need a site that looks premium and gets found.",
  },
  {
    slug: "research-desk",
    title: "Research Desk",
    status: "draft",
    summary: "Make pricing, vendor and strategy calls with confidence, backed by facts you can check.",
    outcomes: [
      "You get the answer first, so decisions take minutes instead of days.",
      "You know how sure to be, and what would change the answer.",
      "You know what competitors do well, what to borrow and what to avoid.",
      "Buying decisions come down to three strong options, each a click from purchase.",
    ],
    audience: "Owners who make pricing, vendor and strategy calls and want facts, not guesses.",
  },
  {
    slug: "sales-manager",
    title: "Sales Manager",
    status: "draft",
    summary: "Every piece of your marketing working toward one sales goal, so effort turns into sales.",
    outcomes: [
      "Your content team knows each week what to say, which offer to push and where.",
      "Your sales approach gets sharper every week, based on what actually closed and what didn't.",
      "Everything you publish stays on-offer, on-brand and accurate on price.",
      "You see clearly whether you're on track for your goal and what to change if you're not.",
    ],
    audience: "Coaches, course creators and service businesses selling one priority offer.",
  },
  {
    // Public summary title is "Chief Revenue Officer (CRO)"; page title stays "Chief Revenue Officer" until Mark decides.
    slug: "chief-revenue-officer",
    title: "Chief Revenue Officer",
    status: "draft",
    summary: "A clear path to your monthly revenue target, with fewer buyers lost between first contact and payment.",
    outcomes: [
      "You know exactly how many sales of each offer it takes to hit your number.",
      "Leads get a fast reply and an easy way to book, so fewer go cold.",
      "Buyers who almost paid get a follow-up you approve, so less revenue slips away.",
      "You see the gap to your target, and the one fix that closes it fastest, whenever you ask.",
    ],
    audience: "Owners with several offers and a revenue number they need to hit.",
  },
  {
    // Public summary title is "Chief Operating Officer (COO)"; page title stays "COO" until Mark decides.
    slug: "coo",
    title: "COO",
    status: "draft",
    summary: "What you ask for actually gets finished, and you hear about it when it's done.",
    outcomes: [
      "Your direction turns into finished work, not forgotten instructions.",
      "You get results checked against what you asked for, not just a \"done\".",
      "You hear early when work stalls, before a deadline slips.",
      "When your team disagrees, you get one clear recommendation and know what's verified.",
    ],
    audience: "Owners whose AI team is busy but who can't tell what's actually getting finished.",
  },
  {
    slug: "opportunity-analyst",
    title: "Opportunity Analyst",
    status: "draft",
    summary: "Turn the reports, ideas and market noise you collect into your best next ways to make money.",
    outcomes: [
      "You know which opportunities are worth chasing first, and why.",
      "You learn from competitors: what to copy and what to avoid.",
      "You see where your pricing, packaging or promotion falls short of the market.",
      "You hear from it only when there's something worth acting on.",
    ],
    audience: "Idea-heavy founders who want a sharp second brain on where the money is.",
  },
  {
    slug: "product-judge",
    title: "Product Judge",
    status: "draft",
    summary: "Stop sinking time into the wrong ideas. Know what to build, and what to drop, with clear reasons.",
    outcomes: [
      "Each rough idea becomes a sharp concept: the problem, the buyer, the smallest version worth building and what to charge.",
      "You get a clear go or no-go, with the reasons and the one thing that would change it.",
      "You hear early about platform changes that open new options or put a build at risk.",
      "Clear answers, even if you don't write code.",
    ],
    audience: "Founders and app builders with more ideas than time to build them.",
  },
  {
    slug: "board-admin",
    title: "Board Admin",
    status: "draft",
    summary: "Start every morning with a board-level view of your whole operation, and decide in minutes.",
    outcomes: [
      "You know what shipped, what's stuck and what needs you in one read.",
      "Decisions take seconds: each one comes with a recommended answer and a link to act.",
      "Duplicated effort and anything done without your OK are caught early.",
      "You catch up on every missed decision at once, whenever you want.",
    ],
    audience: "Owners running several agents who want a board-style view each morning.",
  },
  {
    slug: "taskmaster",
    title: "TaskMaster",
    status: "draft",
    summary: "Nothing you need to get done slips through the cracks, and you know it's finished when it's finished.",
    outcomes: [
      "Anything you mention, typed or spoken, is tracked with its priority and date.",
      "Deadlines that depend on someone else, like a renewal, a receipt or a signature, are seen through to confirmation.",
      "You see what's due today, what's open and what's done in one glance on your phone.",
      "Done means proven done, so you never get caught by a missed confirmation.",
    ],
    audience: "Busy owners juggling deadlines, renewals and follow-ups that can't slip.",
  },
  {
    slug: "filing-clerk",
    title: "Filing Clerk",
    status: "draft",
    summary: "Find any finished piece of work in seconds, filed by project in your Google Drive.",
    outcomes: [
      "Every project is organized the same way, so you always know where to look.",
      "Work from your agents, your uploads and your email attachments ends up together in one place.",
      "You see what was filed and what needs you at a glance.",
      "You can always get back to where the work started.",
    ],
    audience: "Owners whose best work is buried in chats, inboxes and downloads.",
  },
  {
    slug: "work-tracker",
    title: "Work Tracker",
    status: "draft",
    summary: "See all your work in progress, who owns it and what's stuck, from your phone.",
    outcomes: [
      "You know the status and owner of every project without asking around.",
      "You get from any item back to where the work began in one tap.",
      "You see exactly what moved and what's stuck since you last checked.",
      "Silent projects stand out, so nothing stalls unnoticed.",
    ],
    audience: "Owners running several projects or agents at once.",
  },
  {
    slug: "vidbot",
    title: "VidBot",
    status: "draft",
    summary: "Look and sound professional on every OBS Studio recording, call and stream, and fix problems in minutes, not hours.",
    outcomes: [
      "You get past setup, recording and streaming headaches one clear step at a time.",
      "You go on camera knowing your picture and sound are right, every time.",
      "Your recordings are safe if something crashes, and easy to find later.",
      "With your OK, the fix gets made for you and you see that it worked.",
    ],
    audience: "Creators, coaches and teams who record or stream with OBS Studio and want it to just work.",
  },
  {
    // Public summary title is "Social Media Publisher"; page title stays "Social Bot" until Mark decides.
    slug: "social-bot",
    title: "Social Bot",
    status: "draft",
    summary: "Your finished content shows up on LinkedIn, YouTube and TikTok on time, every time, without you posting it.",
    outcomes: [
      "Every post looks native on each platform and goes out at the right time.",
      "You always know what's ready, what's scheduled, what's live and what's held up.",
      "You see how each post performed, with numbers you can trust.",
      "Nothing goes public without your green light.",
    ],
    audience: "Brands and creators with content ready to go and no time to post it everywhere.",
  },
  {
    slug: "content-marketer",
    title: "Content Marketer",
    status: "draft",
    summary: "Win buyers on Instagram, TikTok, Facebook and YouTube, right in the feed, without relying on clicks.",
    outcomes: [
      "Your audience gets real value in every post, and that builds trust before you ask for the sale.",
      "Each live session you run becomes weeks of clips and follow-up posts.",
      "You reach platform milestones, like the follower count you need to go Live, on a dated plan.",
      "Every ask points buyers to the right offer, at the right price, in the right place.",
    ],
    audience: "Experts and founders who want to sell by showing their work on social.",
  },
  {
    // Public summary title is "Subscription Watcher"; page title stays "Subscript" until Mark decides.
    slug: "subscript",
    title: "Subscript",
    status: "draft",
    summary: "Know every subscription you pay for, cut the waste, and never get surprised by a renewal again.",
    outcomes: [
      "You see every recurring charge in one list, each with proof.",
      "You know your true monthly spend, split by business if you run more than one.",
      "You get warned before renewals and free trials turn into charges.",
      "You cut duplicate and overlapping tools quickly, with cancel and refund requests ready to send.",
    ],
    audience: "Owners and freelancers who suspect they pay for more software than they use.",
  },
  {
    // Public summary title is "TikTok Marketer"; page title stays "TikTokBot" until Mark decides.
    slug: "tiktokbot",
    title: "TikTokBot",
    status: "draft",
    summary: "Grow on TikTok with content that holds attention and turns viewers into buyers.",
    outcomes: [
      "Your videos hook viewers in the first seconds and end with a reason to act.",
      "You always know what to post next for each product or offer.",
      "Every month you learn what's working, so you repeat your wins and drop what isn't.",
      "Your profile turns visitors into buyers, and any ad spend stays your call.",
    ],
    audience: "Businesses and creators who want to grow on TikTok without guessing.",
  },
  {
    slug: "bot-builder",
    title: "Bot Builder",
    status: "draft",
    summary: "Get dependable Grok Bot helpers that each do one job well, without learning to design them.",
    outcomes: [
      "Describe what you need and get a finished helper, not a setup project.",
      "Each helper stays in its lane, sounds the way you want and refuses what it shouldn't do.",
      "What you asked for is what you get, confirmed before it's handed over.",
      "Your existing bots get sharper, with overlap and weak spots found and fixed.",
    ],
    audience: "Grok Bot users who want dependable helpers without learning to design them.",
  },
  {
    // Role pending. Do not invent a job or reuse the old curator blurb. No public summary in the 18.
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
  return DRAFT_APPROVAL_LABEL;
}

export function agentInquiry(agent: Agent): { note: string; message: string } {
  return {
    note: `Inquiry about the ${agent.title} à la carte kit. This form does not take payment.`,
    message: `I have a question about the ${agent.title} kit. Kit checkout is not open.`,
  };
}
