/**
 * Buyer-facing roster for Agents a la Carte (draft).
 *
 * Roster (20, one set) from Mark via Captain, Nov 30, 2026:
 * - 6:23 PM PT: drop the 15/5 split; Hack Bot deferred; one catalog.
 * - 6:24 PM PT: add VidBot in Hack Bot's old slot.
 *
 * App Builder keeps its existing Nov 27 blurb, labeled Description
 * verified. No new App Builder copy was written.
 *
 * The 17 Bot Builder rewrites keep their existing Nov 27 blurbs, labeled
 * Draft copy. Coming Soon / waitlist framing was dropped from the four
 * that used to be marked cut, so they read like the other draft rewrites.
 * Bot Builder is new in this roster: the old "Agent Architect & Quality
 * Reviewer" job text was not transferred. VidBot is "an OBS Studio how-to
 * helper" only (Draft copy; invent nothing more). News Curator is a
 * "role to be decided" placeholder; the old Available curator blurb is
 * held back so a role is not treated as decided.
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
  /** Card blurb. Existing Nov 27 wording is held; not a new rewrite. */
  summary: string;
  /** Optional longer copy from the Nov 27 draft, held as Draft copy. */
  does?: string;
  weekOne?: string;
  connectorNote?: string;
};

export const AGENTS: readonly Agent[] = [
  {
    // Existing Nov 27 blurb, held as the verified description.
    slug: "app-builder",
    title: "App Builder",
    status: "verified",
    summary: "Turns a product idea into a first-slice brief: screens, the path a user takes, and what the app must remember.",
    does: "App Builder writes the brief a build can start from. It asks what the app is for, who uses it, and what the first session must accomplish. You get the screens, a click path, and the data the first slice has to store. It does not ship a store listing or invent usage numbers.",
    weekOne: "A one-page app brief and a click path for the first screen, drafted from your answers and any notes you paste.",
    connectorNote: "No hosting account, app-store account, or design-tool login is required to produce the brief. Those accounts are optional later, and only if you choose to publish.",
  },
  {
    slug: "chief-of-staff",
    title: "Chief of Staff",
    status: "draft",
    summary: "Turns notes you already have into a Monday brief: decisions, waiting items, and the next owner.",
    does: "Chief of Staff keeps one week of the business in view. You give it a calendar paste, an email export, or a notes file. It returns a brief that separates decisions only you can make, items that can wait, and the next step with a named owner. It does not send email or book meetings.",
    weekOne: "A one-page Monday brief built from a CSV, PDF, or paste you supply, plus the blank brief you can reuse the next week.",
    connectorNote: "A calendar or inbox connection is optional and is not required on day one. The first brief runs from a paste or an export. The kit is installed in your Grok Bot desktop app.",
  },
  {
    slug: "website-builder",
    title: "Website Builder",
    status: "draft",
    summary: "Drafts the pages, headlines, and facts a business site has to state, from copy you already have.",
    does: "Website Builder reads your current site text, a PDF, or a paste of what you sell, and proposes a sitemap with a homepage outline. Each page gets a headline and the facts it must include. It does not publish the site or register a domain.",
    weekOne: "A sitemap and a homepage outline written only from the copy, PDF, or paste you provide.",
    connectorNote: "A domain, host, or website-builder login is not required for the outline. Connecting one later is optional.",
  },
  {
    slug: "research-desk",
    title: "Research Desk",
    status: "draft",
    summary: "Reads sources you provide and returns a brief that says what the material supports and what it does not.",
    does: "Deep Dive Research works from documents and notes you supply. The brief cites those sources, separates what they say from what is still open, and marks any claim that still needs a primary source. It does not fill gaps with statistics you did not provide.",
    weekOne: "One sourced brief on a question you choose, with each point tied back to a file or passage you provided.",
    connectorNote: "No research-database subscription is required. If a source sits behind a login you do not have, the brief says that source was not available.",
  },
  {
    slug: "sales-manager",
    title: "Sales Manager",
    status: "draft",
    summary: "Turns a pipeline export into a weekly standup: what moved, what stalled, and the next question on each open deal.",
    does: "Sales Manager reads a CSV or a pasted list of open deals. It groups them by what your notes say happened, names the stalled ones, and writes the next question to ask. It does not email prospects or edit a CRM.",
    weekOne: "A pipeline standup from a CSV or pasted deal list, covering the open rows you included and no deals you left out.",
    connectorNote: "A CRM login is optional and is not used on day one. Export the rows or paste them. The kit does not ask for CRM credentials to produce the first standup.",
  },
  {
    slug: "chief-revenue-officer",
    title: "Chief Revenue Officer",
    status: "draft",
    summary: "Writes a one-page revenue note from your pipeline and a plain description of how you sell today.",
    does: "The Chief Revenue Officer (CRO) reads the offers, follow-ups, and pipeline rows you provide. The note says where deals are stuck, which offer you are actually leading with, and what to stop doing this week. It does not forecast a revenue number you did not supply.",
    weekOne: "A one-page revenue note built from your pipeline export and a short written description of how you sell.",
    connectorNote: "CRM, billing, and ad accounts are optional. Day one uses the export and the description you paste. No ad account is required.",
  },
  {
    slug: "coo",
    title: "COO",
    status: "draft",
    summary: "Maps who does what in a typical week and which handoff should be written down first.",
    does: "The Chief Operating Officer turns a process doc, an SOP, or your written description of a normal week into an operating map. It names the handoffs, any missing owner, and the first routine worth running on a schedule. It does not assign work to your staff.",
    weekOne: "A one-page operating map of one workflow, with the steps and owners you provided and a marked gap where an owner is missing.",
    connectorNote: "Project-tool and inbox connections are optional. A document, PDF, or paste is enough for the first map.",
  },
  {
    slug: "opportunity-analyst",
    title: "Opportunity Analyst",
    status: "draft",
    summary: "Compares opportunities you are considering against criteria you write down, without an invented market size.",
    does: "Opportunity Analyst lines up the options you name and scores them only on criteria you supply, such as fit, effort, and what would make you walk away. Missing facts stay missing. It does not estimate a market or a win rate.",
    weekOne: "A side-by-side note on up to three opportunities, using only the criteria and facts you wrote down.",
    connectorNote: "No market-data subscription is required. Outside sources are included only if you paste them. The kit does not log into a data vendor on day one.",
  },
  {
    slug: "product-judge",
    title: "Product Judge",
    status: "draft",
    summary: "Pressure-tests one decision: the choice, the assumptions, the downside, and the question you still cannot answer.",
    does: "Strategy & Judgment Advisor writes a decision memo from your notes. It states the choice in your words, lists the assumptions, names the downside, and ends on the next question rather than a forecast. It does not tell you the decision is safe.",
    weekOne: "A decision memo on one real choice, with assumptions and downsides taken from the notes you paste.",
    connectorNote: "No strategy tool or data-warehouse account is required. The memo is built from your notes. Any outside report has to be pasted in.",
  },
  {
    slug: "board-admin",
    title: "Board Admin",
    status: "draft",
    summary: "Turns a board pack or a set of notes into an agenda, a decision log, and a follow-up list.",
    does: "Board & Governance Admin reads the pack or notes you provide and drafts an agenda in the order the material supports, a log of decisions that were actually recorded, and follow-ups with the owner and date when you supplied them. It does not invent motions or votes.",
    weekOne: "A draft agenda and a decision log from your last board pack (PDF or paste), or from notes if you do not have a pack yet.",
    connectorNote: "A board-portal login is optional. Upload the PDF or paste the notes. The kit does not ask for portal credentials on day one.",
  },
  {
    slug: "taskmaster",
    title: "TaskMaster",
    status: "draft",
    summary: "Converts a messy task list into a seven-day plan: due, blocked, and the next action.",
    does: "Task & Execution Manager takes a pasted list or a CSV and sorts it into this week. Each item is marked due, blocked, or later. Blocked items name what they are waiting on when you wrote that down. It does not message your team.",
    weekOne: "A seven-day plan from your pasted list or CSV, using only the tasks and dates you included.",
    connectorNote: "A task-app login is optional. Export or paste the list. Day one does not connect to a task app.",
  },
  {
    slug: "filing-clerk",
    title: "Filing Clerk",
    status: "draft",
    summary: "Proposes a folder map for documents you already have, and an index with plain file names.",
    does: "Knowledge & Filing Organizer reads a file list or the documents you upload and proposes where each one belongs. The index uses plain names and leaves a question on anything it cannot classify from the text you provided. It does not delete files.",
    weekOne: "A folder map and a renamed index of the files you list or upload. Nothing is moved in a live drive unless you later choose to connect one.",
    connectorNote: "A cloud-drive login is optional. A file list, a zip, or PDFs you upload are enough. The kit says so before any drive connection is offered.",
  },
  {
    slug: "work-tracker",
    title: "Work Tracker",
    status: "draft",
    summary: "Writes a process map for one workflow, and marks steps that were never written down.",
    does: "Operations Knowledge Mapper drafts the map from an SOP, a transcript, or answers you paste. Steps you stated are marked as stated. Steps that are only implied are marked as gaps so you can confirm them. It does not claim the map is complete.",
    weekOne: "A process map for one workflow, with stated steps and open gaps kept separate.",
    connectorNote: "No operations-tool account is required. A document or a paste is the day-one input. Connecting a wiki later is optional.",
  },
  {
    // 6:24 PM PT: added in Hack Bot's slot. Only verified description:
    // "an OBS Studio how-to helper". Invent nothing more. Do not reuse Hack Bot copy.
    slug: "vidbot",
    title: "VidBot",
    status: "draft",
    summary: "An OBS Studio how-to helper.",
  },
  {
    slug: "social-bot",
    title: "Social Bot",
    status: "draft",
    summary: "Will draft a week of posts from your offer and examples you approve. It will not post for you.",
    does: "Social Media Manager will draft a seven-day set of posts from the offer you describe and examples you approve. You edit them and you post them. The kit will not log into a social account or publish on its own.",
    weekOne: "a seven-day draft calendar and captions you can edit. and Pragvance.ai will email you when self-serve setup opens.",
    connectorNote: "Social accounts are optional and are not required to draft posts. The kit will not ask for posting passwords. Publishing stays with you.",
  },
  {
    slug: "content-marketer",
    title: "Content Marketer",
    status: "draft",
    summary: "Will turn one offer into a content plan and a first article outline.",
    does: "Content Marketer will name the reader, the questions that reader asks, and an outline for one article based on the offer you describe. It will not invent customer quotes or performance numbers.",
    weekOne: "a one-page content plan and one article outline from your offer description.",
    connectorNote: "A blog host, email tool, or analytics login is not required for the plan. Those accounts would stay optional.",
  },
  {
    slug: "subscript",
    title: "Subscript",
    status: "draft",
    summary: "Will read a charge export you provide and flag duplicates, tools you marked unused, and renewals listed in the file.",
    does: "Subscription & Bill Auditor will read a CSV or PDF of recurring charges you exported. It lists duplicates, items you marked unused, and renewal dates that appear in the file. It will not guess what you do not use, and it will not see a bank directly.",
    weekOne: "an audit worksheet from the CSV or PDF you provide.",
    connectorNote: "No bank or card login is part of this kit. You would export the statement yourself.",
  },
  {
    slug: "tiktokbot",
    title: "TikTokBot",
    status: "draft",
    summary: "Will turn one idea into a short-form script with a hook, beats, and an on-screen line.",
    does: "Short-Form Video Marketer will write one script from a topic you provide: a hook, the beats, and the line that appears on screen. It will not film, edit, or publish the video.",
    weekOne: "one script and a shot list from a topic you write down.",
    connectorNote: "A video tool or social account is not required to receive the script. Publishing accounts stay optional and are not requested.",
  },
  {
    // Replaces slot-20 "Agent Architect & Quality Reviewer". That job text is not
    // transferred. Public description is on hold for the Bot Builder rewrite.
    slug: "bot-builder",
    title: "Bot Builder",
    status: "draft",
    summary: "Public description is on hold for the Bot Builder rewrite.",
  },
  {
    // Role to be decided. The prior "News & Media Curator" blurb is held back so
    // this page does not treat a role as decided.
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

