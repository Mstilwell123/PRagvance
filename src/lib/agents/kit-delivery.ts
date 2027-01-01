/**
 * Private delivery copy for the Agents à la Carte kits.
 * Bot Builder fills `templateShareUrl` here, or sets AGENT_KIT_TEMPLATE_URLS_JSON
 * to a slug -> https URL map, without touching checkout or webhook code.
 */
import { agentBySlug, type Agent } from "@/lib/agents-a-la-carte";

export type KitDeliveryEntry = {
  slug: string;
  templateShareUrl: string | null;
  setupSteps: string[];
  firstRunPrompt: string;
};

export type ResolvedKitDelivery = {
  agent: Agent;
  templateShareUrl: string | null;
  setupSteps: string[];
  firstRunPrompt: string;
  ready: boolean;
};

const INSTALL_APP =
  "Install the Grok Bot desktop app and sign in. Desktop is needed for first-time setup.";
const OPEN_TEMPLATE =
  "When the Install in Grok Bot button is ready, open that template link, review the skills and plugins, then choose Add to Grok Bot.";
const ADD_COPY =
  "Choose Add Bot so Grok Bot creates your own copy. Reconnect any plugins the template lists. Templates never include passwords or API keys.";

function kit(
  slug: string,
  roleStep: string,
  firstRunPrompt: string,
  closeStep = "Paste the first-run prompt below, review the reply, and approve any action cards before the bot continues.",
): KitDeliveryEntry {
  return {
    slug,
    templateShareUrl: null,
    setupSteps: [INSTALL_APP, OPEN_TEMPLATE, ADD_COPY, roleStep, closeStep],
    firstRunPrompt,
  };
}

export const KIT_DELIVERY_MANIFEST: readonly KitDeliveryEntry[] = [
  kit(
    "app-builder",
    "Tell App Builder the product idea in one or two sentences, including who it is for.",
    "I have a product idea: a simple booking page for a local service business. Draft a first-slice brief with the screens, the path a user takes, and what the app must remember. Ask me before inventing features.",
  ),
  kit(
    "chief-of-staff",
    "List the AI agents and tools you already run so Chief of Staff knows what it can see. It should wait for your yes before anything goes out.",
    "Here are the agents I already run: [list them]. Give me a one-read status of what needs my yes, what is stuck, and what moved. Do not send, pay, or publish anything.",
  ),
  kit(
    "website-builder",
    "Share your business name, offer, and any current site URL. Approve every public change before it goes live.",
    "My business is [name] and we offer [offer]. Draft a homepage outline that says what we do in seconds, on a phone or a desktop. Do not publish anything until I approve.",
  ),
  kit(
    "research-desk",
    "Give Research Desk one decision you need to make, plus any sources you already trust.",
    "I need to choose between three vendors for [need]. Compare them with facts I can check, say how sure I should be, and name what would change the answer. Do not buy anything.",
  ),
  kit(
    "sales-manager",
    "Name the one offer you want this kit pointed at, including the current price.",
    "Our priority offer is [offer] at [price]. Draft this week's sales focus: what to say, which offer to push, and where. Flag anything that would be off-price or off-brand.",
  ),
  kit(
    "chief-revenue-officer",
    "Share your monthly revenue target and the offers you sell. Follow-ups stay drafts until you approve them.",
    "My monthly revenue target is [amount]. I sell [offers]. Show how many sales of each offer it takes to hit the number, and the one gap that is losing buyers before payment.",
  ),
  kit(
    "coo",
    "Point COO at the work you already assign. It reports finished versus asked, and waits when two agents disagree.",
    "Here is what I asked the team to finish this week: [list]. Tell me what is done, what stalled, and one recommendation if two items conflict. Do not mark anything done without evidence.",
  ),
  kit(
    "opportunity-analyst",
    "Drop in the reports, ideas, or competitor notes you already have. It should stay quiet unless something is worth acting on.",
    "Here are the ideas and notes I have collected: [paste]. Rank the best next ways to make money, say why, and name what to copy or avoid from competitors.",
  ),
  kit(
    "product-judge",
    "Bring one rough idea. Product Judge returns a go or no-go with the reason, even if you do not write code.",
    "Here is a rough idea: [idea]. Sharpen the problem, the buyer, the smallest version worth building, and a go or no-go with the one thing that would change it.",
  ),
  kit(
    "board-admin",
    "Tell Board Admin which agents and projects belong on the morning board. Decisions stay recommendations until you act.",
    "Give me a board-level read of what shipped, what is stuck, and what needs me. For each decision, include a recommended answer. Do not take the action yourself.",
  ),
  kit(
    "taskmaster",
    "Start with the deadlines, renewals, and follow-ups that cannot slip. Done means confirmed done.",
    "Track these items: [list with dates]. Show what is due today, what is open, and what is done. Do not mark anything finished without a confirmation I can check.",
  ),
  kit(
    "filing-clerk",
    "Connect the Google Drive where finished work should live, then name one project folder pattern you already use.",
    "File this finished piece under project [name] in Google Drive, using the same folder pattern as my other projects. Tell me the path and anything that still needs me.",
  ),
  kit(
    "work-tracker",
    "List the projects you want tracked and who owns each one. Quiet projects should stand out.",
    "These projects are in flight: [list with owners]. Show status, owner, what moved, and what is stuck. Flag anything that has gone quiet.",
  ),
  kit(
    "vidbot",
    "Open OBS Studio on the same computer you use to record. VidBot walks setup, picture, and sound one step at a time.",
    "I am about to record in OBS Studio. Check that my picture and sound are ready, tell me the first thing to fix if they are not, and how I will know the fix worked.",
  ),
  kit(
    "social-bot",
    "Connect the LinkedIn, YouTube, or TikTok accounts you want it to post to. Nothing goes public without your green light.",
    "I have a finished post ready: [paste or describe]. Adapt it for LinkedIn, YouTube, and TikTok, tell me the schedule you recommend, and wait for my green light before anything goes live.",
  ),
  kit(
    "content-marketer",
    "Name the platforms you actually publish on and the offer each post should point to.",
    "I sell [offer] on Instagram, TikTok, Facebook, and YouTube. Draft one feed post that gives real value first and points buyers to that offer at the right price. Do not publish it.",
  ),
  kit(
    "subscript",
    "Connect the inbox where receipts and renewal notices arrive so Subscript can find recurring charges.",
    "Scan the connected inbox for subscriptions I pay for. List each recurring charge with proof, flag renewals coming up, and draft cancel notes only for tools I confirm I do not use.",
  ),
  kit(
    "tiktokbot",
    "Share the product or offer this TikTok account sells, and whether any ad spend is allowed. Spend stays your call.",
    "I sell [offer] on TikTok. Draft the next video: a first-seconds hook, the body, and a reason to act. Tell me what to post after that. Do not spend on ads.",
  ),
  kit(
    "bot-builder",
    "Describe one job you want a new Grok Bot helper to do. Bot Builder stays in that lane and confirms the brief before handing it over.",
    "I need a Grok Bot helper that does one job: [job]. Draft the helper's role, what it should refuse, and how I will know the handoff matches what I asked for.",
  ),
  kit(
    "news-curator",
    "Share a raw recording, talking-head take, brief, or product link. MediaBot drafts review-ready clips and waits for your yes before publishing, spending credits, uploading files, or deleting recordings.",
    "I have a raw recording ready: [describe or attach]. Find the strongest 30–45 second moments, draft 9:16 vertical cuts with captions, and show me contact sheets before anything is published. Do not upload, spend credits, or delete the original footage.",
  ),
  kit(
    "dashboard-builder",
    "Tell Dashboard Builder what you want to track first. It runs a short setup interview and previews a sample four-tab layout before connecting live accounts.",
    "I want a private dashboard in my own account. Ask me a short setup interview: what I want to track first, why it matters, where the data lives (spreadsheets, CSVs, or connected work tools), and whether I prefer a visual layout or tables. Then preview a sample four-tab layout with sample data before connecting any live accounts. Use least-privilege read-only intake, never invent numbers, and do not modify source records, send messages, or publish anything without my yes.",
  ),
  kit(
    "ai-audit-bot",
    "Share your business name and website URL so AI Audit Bot can run the free AI search visibility audit.",
    "My business is [name] and the site is [url]. Run the free audit of how we show up in AI answer engines and search. Give me the three highest-impact fixes and draft the fix copy and briefs. Do not change the website until I approve.",
  ),
];

const MANIFEST_BY_SLUG = new Map(KIT_DELIVERY_MANIFEST.map((entry) => [entry.slug, entry]));

function httpsUrl(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  if (!trimmed.startsWith("https://")) return null;
  try {
    const url = new URL(trimmed);
    if (url.protocol !== "https:") return null;
    return url.toString();
  } catch {
    return null;
  }
}

function envTemplateUrls(env: NodeJS.ProcessEnv): Record<string, string> {
  const raw = env.AGENT_KIT_TEMPLATE_URLS_JSON?.trim();
  if (!raw) return {};
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};
    const out: Record<string, string> = {};
    for (const [slug, value] of Object.entries(parsed as Record<string, unknown>)) {
      const url = httpsUrl(value);
      if (url && agentBySlug(slug)) out[slug] = url;
    }
    return out;
  } catch {
    return {};
  }
}

export function resolveKitDelivery(
  slug: string,
  env: NodeJS.ProcessEnv = process.env,
): ResolvedKitDelivery | null {
  const agent = agentBySlug(slug);
  const entry = MANIFEST_BY_SLUG.get(slug);
  if (!agent || !entry) return null;
  const override = envTemplateUrls(env)[slug];
  const templateShareUrl = override ?? httpsUrl(entry.templateShareUrl);
  return {
    agent,
    templateShareUrl,
    setupSteps: entry.setupSteps,
    firstRunPrompt: entry.firstRunPrompt,
    ready: Boolean(templateShareUrl),
  };
}
