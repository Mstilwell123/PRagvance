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
 * copy. Mark approved publishing on Dec 5, 2026: the hub and detail
 * pages are indexable, and the draft banner is not shown.
 *
 * Eighteen of the twenty kits have a public summary. App Builder has no
 * summary in that set, so it keeps its existing verified one-line blurb.
 * MediaBot uses the Dec 25, 2026 storefront copy pack. Page titles stay on
 * the roster names; public-summary name differences are reported to Mark,
 * not renamed here.
 *
 * Removed (do not include): Hack Bot, AI Video Producer, Business Skills,
 * AppNanny. Old slugs redirect; see RETIRED_SLUG_REDIRECTS.
 *
 * Dec 1, 2026 sales-page pass (Mark, call relay): each page sells the
 * outcome and who it is for, shows the draft label once, and ends with the
 * three-rung ladder worded per tier (see TIERS). Softened per the Nov 30
 * review: cross-agent promises for Chief of Staff, COO, Board Admin and Work
 * Tracker; VidBot's "fix gets made for you" and "minutes, not hours"; CRO's
 * booking-tool assumption. Subscript carries an inbox-connect note.
 *
 * Do not invent features, prices, metrics, testimonials, or numbers.
 */

import { SITE } from "@/lib/site";

export const ALACARTE_PATH = "/agents-a-la-carte";
export const ALACARTE_CANONICAL = `https://www.pragvance.ai${ALACARTE_PATH}`;
export const ALACARTE_NAV_LABEL = "Agents a la Carte";
export const ALACARTE_HEADLINE = "Build your business with AI agents, $99 a piece";
export const ALACARTE_MAP_INTRO = "These AI agents have skills baked in from months of hands-on builds.";
export const ALACARTE_MAP_NOTE =
  "Every agent has its own page and description. For help laying out what an agent does without giving too much away, contact Bot Builder.";
export const ALACARTE_INDEXABLE = true;
export const ALACARTE_OG_IMAGE = "/brand/pragvance-og.webp";

export const DRAFT_APPROVAL_LABEL = "Draft copy, pending Mark's approval";

export const KIT_PRICE = {
  amount: "$99",
  basis: "one-time",
  credit:
    "The $99 is a one-time kit price. It also becomes a 30-day credit you can apply once, toward AI Workforce by Pragvance on Whop or toward Done-for-You.",
} as const;

export const SKOOL_PRICE = {
  short: "from $50/mo",
  href: SITE.workforceUrl,
} as const;

export const SETUP_CALL_PRICE = {
  amount: "$199",
  basis: "one-time",
  note: "A live setup call is $199 one-time.",
} as const;

export type AgentStatus = "verified" | "draft" | "role-pending";

/**
 * Sales-page pattern (Mark, Dec 1, 2026 call relay): every agent page sells
 * the outcome and who it is for, then shows the same three-rung offer ladder
 * with wording fitted to the agent's tier. No prompts, skill names, internal
 * tooling, connector lists or step-by-step recipes on any public page.
 */
export type AgentTier = "specialist" | "growth" | "coordination" | "builder" | "pending";

export const SKOOL_NAME = "AI Workforce by Pragvance";
export const DFY_NAME = "Done-for-You Complete Setup";

export type TierCopy = {
  label: string;
  /** One line under the tier heading on the hub. */
  blurb: string;
  /** Per-rung lead-in. "{title}" is replaced with the agent name. */
  kit: string;
  skool: string;
  dfy: string;
};

export const TIER_ORDER: readonly AgentTier[] = [
  "specialist",
  "growth",
  "coordination",
  "builder",
  "pending",
];

export const TIERS: Record<AgentTier, TierCopy> = {
  specialist: {
    label: "Single-task specialists",
    blurb: "Each one takes one job off your plate.",
    kit: "Hand {title} one job and get it off your plate.",
    skool: "Get more out of {title}, and see what to add next, with other owners in the classroom and community.",
    dfy: "Rather not set it up yourself? We build your AI department for you.",
  },
  growth: {
    label: "Sales and marketing specialists",
    blurb: "Each one works one part of winning buyers: content, posting, sales focus or revenue.",
    kit: "Put {title} to work on your marketing and sales.",
    skool: "Sharpen how you sell with AI alongside other owners in the classroom and community.",
    dfy: "Want your marketing and sales agents set up together? We build your AI department for you.",
  },
  coordination: {
    label: "Coordination agents",
    blurb: "For owners already running several AI agents: keep the team organized and your decisions in one place.",
    kit: "Add {title} to the agents you already run.",
    skool: "Learn to run an AI team with other owners in the classroom and community.",
    dfy: "Prefer the whole team built around it? We build your AI department for you.",
  },
  builder: {
    label: "Builders",
    blurb: "For owners who want something made: a product brief, a website or a new Grok Bot helper.",
    kit: "Start building with {title}.",
    skool: "Build alongside other owners in the classroom and community.",
    dfy: "Rather have it built for you? We build your AI department for you.",
  },
  pending: {
    label: "Role to be decided",
    blurb: "This kit's job has not been chosen yet.",
    kit: "",
    skool: "The membership is open now, whatever kit you start with.",
    dfy: "Done-for-You is open now, whatever kit you start with.",
  },
};

export function tierLine(template: string, title: string): string {
  return template.split("{title}").join(title);
}

export type Agent = {
  slug: string;
  title: string;
  status: AgentStatus;
  /** Card and detail lead: the one-line promise, or a held/pending stand-in. */
  summary: string;
  /** Shorter card line when `summary` does not fit in two lines. Detail pages keep `summary`. */
  cardBlurb?: string;
  /** Longer storefront description shown on the kit detail page. */
  cardDescription?: string;
  /** Outcome bullets for the detail page. Omitted when no public summary exists. */
  outcomes?: readonly string[];
  /** Detail-page heading for outcomes. Defaults to "What you get". */
  outcomesHeading?: string;
  /** Outcome bullets with a bold lead-in. When set, the detail page uses these. */
  outcomeDetails?: readonly { readonly title: string; readonly body: string }[];
  /**
   * Optional categorized feature cards for the detail page.
   * When set, the page renders a 2×2 grid instead of the flat outcome list.
   */
  featureCategories?: readonly {
    readonly title: string;
    readonly items: readonly { readonly title: string; readonly body: string }[];
  }[];
  /** "Who it's for" line for the detail page. */
  audience?: string;
  /** Ladder and hub grouping. */
  tier: AgentTier;
  /**
   * Mind-map parent slug. Set this one field to move an agent onto a branch.
   * Omit it for the root, and for agents Mark has not assigned yet — those
   * stay in the neutral More agents group.
   */
  parent?: string;
  /** Short buyer note (a softening caveat or a setup requirement). */
  note?: string;
  /** Offer-ladder eyebrow. Defaults to the shared "full AI department" line. */
  offerPathLabel?: string;
  /** Detail-page hero link to the offer ladder. Defaults to the shared "full AI department" line. */
  offerPathCta?: string;
  /**
   * Optional face photo: a 512×512 transparent PNG served from
   * /agents/faces/<slug>.png. Omit to keep the drawn illustration.
   */
  photo?: string;
};

/** Sibling order for the branches Mark has named. Later branches follow roster order. */
const NAMED_BRANCH_ORDER = ["coo", "bot-builder", "opportunity-analyst"];

export function mindMapRoot(): Agent | undefined {
  return AGENTS.find((agent) => agent.parent == null && AGENTS.some((child) => child.parent === agent.slug));
}

export function agentsOnBranch(parentSlug: string): Agent[] {
  return AGENTS.filter((agent) => agent.parent === parentSlug)
    .slice()
    .sort((a, b) => {
      const ai = NAMED_BRANCH_ORDER.indexOf(a.slug);
      const bi = NAMED_BRANCH_ORDER.indexOf(b.slug);
      const ar = ai === -1 ? NAMED_BRANCH_ORDER.length : ai;
      const br = bi === -1 ? NAMED_BRANCH_ORDER.length : bi;
      if (ar !== br) return ar - br;
      return AGENTS.indexOf(a) - AGENTS.indexOf(b);
    });
}

/** Agents with no parent and no children. Shown under the root, not on a branch. */
export function unassignedAgents(): Agent[] {
  return AGENTS.filter((agent) => agent.parent == null && !AGENTS.some((child) => child.parent === agent.slug));
}

const AGENT_ROSTER: readonly Agent[] = [
  {
    // No public summary in the 18. Existing Nov 27 verified one-line blurb is kept. Longer does/weekOne/connectorNote left out as recipe-level. Still labeled pending Mark's approval.
    slug: "app-builder",
    title: "App Builder",
    status: "draft",
    tier: "builder",
    summary: "Turns a product idea into a first-slice brief: screens, the path a user takes, and what the app must remember.",
    cardBlurb: "Turns a product idea into a first-slice brief.",
  },
  {
    slug: "chief-of-staff",
    title: "Chief of Staff",
    status: "draft",
    tier: "coordination",
    summary: "Get your time back from managing your AI team. You make the decisions; it keeps the work moving.",
    cardBlurb: "Get your time back from managing your AI team.",
    outcomes: [
      "You chase agents less: each request gets an owner, and duplicate work is easier to spot.",
      "You know in one read what needs your yes, what's stuck and what moved.",
      "You start and end each day knowing where things stand and what matters tomorrow.",
      "You stay in control: nothing goes out, gets paid or goes live without your say-so.",
    ],
    audience: "Founders and operators running three or more AI agents who spend too much time managing them.",
    note: "How much it can see depends on the agents and tools you already run.",
  },
  {
    slug: "website-builder",
    title: "Website Builder",
    status: "draft",
    tier: "builder",
    summary: "A website that looks premium and gets your business found and recommended by search engines and AI assistants.",
    cardBlurb: "A premium website that gets your business found.",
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
    tier: "specialist",
    summary: "Make pricing, vendor and strategy calls with confidence, backed by facts you can check.",
    cardBlurb: "Make pricing and vendor calls with facts you can check.",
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
    tier: "growth",
    summary: "Every piece of your marketing working toward one sales goal, so effort turns into sales.",
    cardBlurb: "Point your marketing at one sales goal.",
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
    tier: "growth",
    summary: "A clear path to your monthly revenue target, with fewer buyers lost between first contact and payment.",
    cardBlurb: "A clear path to your monthly revenue target.",
    outcomes: [
      "You know exactly how many sales of each offer it takes to hit your number.",
      "Leads get a fast reply and a clear next step, such as booking a call if you use a booking tool, so fewer go cold.",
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
    tier: "coordination",
    parent: "chief-of-staff",
    summary: "Know whether what you ask for gets finished, and hear about it when it's done.",
    cardBlurb: "Know whether what you ask for gets finished.",
    outcomes: [
      "Your direction is tracked as work, so instructions are less likely to get lost.",
      "You see results compared with what you asked for, not just a \"done\".",
      "You hear when work stalls, so you can act before a deadline slips.",
      "When your team disagrees, you get one recommendation and can see what has and hasn't been verified.",
    ],
    audience: "Owners whose AI team is busy but who can't tell what's actually getting finished.",
    note: "How much it can see depends on the agents and tools you already run.",
  },
  {
    slug: "opportunity-analyst",
    title: "Opportunity Analyst",
    status: "draft",
    tier: "specialist",
    parent: "chief-of-staff",
    summary: "Turn the reports, ideas and market noise you collect into your best next ways to make money.",
    cardBlurb: "Turn reports and ideas into your best next ways to make money.",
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
    tier: "specialist",
    summary: "Stop sinking time into the wrong ideas. Know what to build, and what to drop, with clear reasons.",
    cardBlurb: "Know what to build, and what to drop, with clear reasons.",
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
    tier: "coordination",
    summary: "Start every morning with a board-level view of your operation, and decide faster.",
    cardBlurb: "A board-level view, so you can decide faster.",
    outcomes: [
      "You see what shipped, what's stuck and what needs you in one read.",
      "Decisions go faster: each one comes with a recommended answer and a link to act.",
      "Duplicated effort and anything done without your OK are flagged so you can step in.",
      "You catch up on every missed decision at once, whenever you want.",
    ],
    audience: "Owners running several agents who want a board-style view each morning.",
    note: "How much it can see depends on the agents and tools you already run.",
  },
  {
    slug: "taskmaster",
    title: "TaskMaster",
    status: "draft",
    tier: "specialist",
    summary: "Nothing you need to get done slips through the cracks, and you know it's finished when it's finished.",
    cardBlurb: "Nothing you need done slips through the cracks.",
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
    tier: "specialist",
    summary: "Find any finished piece of work in seconds, filed by project in your Google Drive.",
    cardBlurb: "Find finished work in seconds, filed in Google Drive.",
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
    tier: "coordination",
    summary: "See your work in progress, who owns it and what's stuck, from your phone.",
    cardBlurb: "See your work, who owns it, and what's stuck.",
    outcomes: [
      "You see the status and owner of each tracked project, with less asking around.",
      "You get from any item back to where the work began in one tap.",
      "You see what moved and what's stuck since you last checked.",
      "Projects that go quiet stand out, so stalls are easier to catch.",
    ],
    audience: "Owners running several projects or agents at once.",
    note: "How much it can see depends on the agents and tools you already run.",
  },
  {
    slug: "vidbot",
    title: "VidBot",
    status: "draft",
    tier: "specialist",
    summary: "Look and sound professional on every OBS Studio recording, call and stream, and sort out problems faster.",
    cardBlurb: "Look and sound professional on every OBS Studio recording.",
    outcomes: [
      "You get past setup, recording and streaming headaches one clear step at a time.",
      "You go on camera knowing your picture and sound are right, every time.",
      "Your recordings are safe if something crashes, and easy to find later.",
      "When something breaks, you get a clear fix to try and a way to confirm it worked.",
    ],
    audience: "Creators, coaches and teams who record or stream with OBS Studio and want it to just work.",
  },
  {
    // Public summary title is "Social Media Publisher"; page title stays "Social Bot" until Mark decides.
    slug: "social-bot",
    title: "Social Bot",
    status: "draft",
    tier: "growth",
    summary: "Your finished content shows up on LinkedIn, YouTube and TikTok on time, every time, without you posting it.",
    cardBlurb: "Your finished content shows up on time, without you posting it.",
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
    tier: "growth",
    summary: "Win buyers on Instagram, TikTok, Facebook and YouTube, right in the feed, without relying on clicks.",
    cardBlurb: "Win buyers in the feed, without relying on clicks.",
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
    tier: "specialist",
    summary: "Know every subscription you pay for, cut the waste, and never get surprised by a renewal again.",
    cardBlurb: "Know every subscription you pay for, and cut the waste.",
    outcomes: [
      "You see every recurring charge in one list, each with proof.",
      "You know your true monthly spend, split by business if you run more than one.",
      "You get warned before renewals and free trials turn into charges.",
      "You cut duplicate and overlapping tools quickly, with cancel and refund requests ready to send.",
    ],
    audience: "Owners and freelancers who suspect they pay for more software than they use.",
    note: "Setup note: you connect the email inbox where your receipts and renewal notices arrive, so it can find your subscriptions.",
  },
  {
    // Public summary title is "TikTok Marketer"; page title stays "TikTokBot" until Mark decides.
    slug: "tiktokbot",
    title: "TikTokBot",
    status: "draft",
    tier: "growth",
    summary: "Grow on TikTok with content that holds attention and turns viewers into buyers.",
    cardBlurb: "Grow on TikTok and turn viewers into buyers.",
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
    tier: "builder",
    parent: "chief-of-staff",
    summary: "Get dependable Grok Bot helpers that each do one job well, without learning to design them.",
    cardBlurb: "Get dependable Grok Bot helpers that each do one job well.",
    outcomes: [
      "Describe what you need and get a finished helper, not a setup project.",
      "Each helper stays in its lane, sounds the way you want and refuses what it shouldn't do.",
      "What you asked for is what you get, confirmed before it's handed over.",
      "Your existing bots get sharper, with overlap and weak spots found and fixed.",
    ],
    audience: "Grok Bot users who want dependable helpers without learning to design them.",
  },
  {
    slug: "news-curator",
    title: "MediaBot",
    status: "draft",
    tier: "growth",
    summary:
      "Your all-in-one AI video studio — from live OBS recording to motion-polished vertical shorts.",
    cardBlurb:
      "Your all-in-one AI video studio — from live OBS recording to motion-polished vertical shorts.",
    cardDescription:
      "MediaBot turns raw screen recordings, talking-head takes, briefs, or product links into publish-ready YouTube Shorts, Reels, TikToks, and landing-page videos. It coaches you live through OBS Studio setup and mic checks, keeps private info off screen, finds the best 30–45 second moments, formats 9:16 vertical cuts, and finishes every clip with animated hooks, motion titles, transitions, charts, and scene-by-scene captions — showing visual contact sheets so you can approve every cut in seconds. Start with MediaBot solo on day one, and let it direct your specialist video bots as you scale.",
    outcomesHeading: "What MediaBot Does",
    featureCategories: [
      {
        title: "Studio & Recording",
        items: [
          {
            title: "Live OBS Studio coaching",
            body: "Step-by-step setup for scenes, sources, and 1080p framing.",
          },
          {
            title: "Fast mic & camera pre-flight",
            body: "10-second audio check (RNNoise, Compressor, Limiter) before every take.",
          },
          {
            title: "Crash-proof recordings",
            body: "Saves .mkv files in one date-sorted folder and remuxes to MP4 without touching originals.",
          },
        ],
      },
      {
        title: "Clipping & Vertical Formatting",
        items: [
          {
            title: "Timestamped highlights",
            body: "Watches raw footage and flags the strongest 30–45 second moments.",
          },
          {
            title: "Phone-ready 9:16 cuts",
            body: "Guides vertical framing, crop, and transcript trimming (including Opus Clip Pro).",
          },
          {
            title: "Multi-platform output",
            body: "Formats clips for YouTube Shorts, Instagram Reels, TikTok, and landing-page embeds.",
          },
        ],
      },
      {
        title: "Motion Graphics & Captions",
        items: [
          {
            title: "Animated hooks & titles",
            body: "Adds motion titles, lower thirds, transitions, and animated charts via HyperFrames.",
          },
          {
            title: "Scene-by-scene captions",
            body: "Clean, readable captions you can tweak line by line.",
          },
          {
            title: "Visual contact sheets",
            body: "Shows frame previews so you can review and approve cuts in seconds.",
          },
        ],
      },
      {
        title: "Privacy, Safety & Scaling",
        items: [
          {
            title: "Screen-privacy guardrails",
            body: "Catches API keys, emails, passwords, and client info before recording or captioning.",
          },
          {
            title: "Non-destructive versions",
            body: "Works on project copies and saves every revision as a new file.",
          },
          {
            title: "Bring your own stack & scale",
            body: "Runs the full pipeline solo on day one, plugs into the stack you bring — like HeyGen, Higgsfield, Opus Clip, HyperFrames, Figma, or Google Drive — and directs specialist video bots as you grow.",
          },
        ],
      },
    ],
    outcomeDetails: [
      {
        title: "Live OBS Studio coaching & crash-proof recording",
        body: "Walks you one step at a time through scenes, sources, 1080p camera framing, and a 10-second mic check (RNNoise, Compressor, Limiter), saving crash-proof .mkv takes in one date-sorted folder and remuxing to MP4 on demand — never deleting raw footage.",
      },
      {
        title: "Screen privacy guardrails",
        body: "Checks before you hit record and before every handoff so API keys, passwords, emails, phone numbers, client names, or private dashboards never appear on screen or in captions.",
      },
      {
        title: "Raw footage to best vertical clips",
        body: "Reviews recordings with timestamped highlights, identifies the strongest 30–45 second hooks, and guides 9:16 vertical framing and transcript trimming (including Opus Clip Pro workflows) so screen demos stay crisp on a phone.",
      },
      {
        title: "Motion graphics, animated titles & editable captions",
        body: "Finishes clips with HyperFrames motion graphics — animated hooks, lower thirds, transitions, animated charts, and scene-by-scene captions — plus contact sheets and key-frame previews so you can iterate visually without touching a timeline.",
      },
      {
        title: "Non-destructive versions & optional studio stack",
        body: "Works on project copies and saves every revision as a new file. Supports your brand kit (logo, colors, fonts) and optional connectors for Google Drive, Figma, HyperFrames, and HeyGen presenter videos.",
      },
      {
        title: "Built to start solo and scale",
        body: "Handles the entire video pipeline on its own on day one, and directs specialist bots (scripting, footage watching, clipping, motion graphics, captions) when you grow into a full AI media department.",
      },
    ],
    outcomes: [
      "Live OBS Studio coaching & crash-proof recording: Walks you one step at a time through scenes, sources, 1080p camera framing, and a 10-second mic check (RNNoise, Compressor, Limiter), saving crash-proof .mkv takes in one date-sorted folder and remuxing to MP4 on demand — never deleting raw footage.",
      "Screen privacy guardrails: Checks before you hit record and before every handoff so API keys, passwords, emails, phone numbers, client names, or private dashboards never appear on screen or in captions.",
      "Raw footage to best vertical clips: Reviews recordings with timestamped highlights, identifies the strongest 30–45 second hooks, and guides 9:16 vertical framing and transcript trimming (including Opus Clip Pro workflows) so screen demos stay crisp on a phone.",
      "Motion graphics, animated titles & editable captions: Finishes clips with HyperFrames motion graphics — animated hooks, lower thirds, transitions, animated charts, and scene-by-scene captions — plus contact sheets and key-frame previews so you can iterate visually without touching a timeline.",
      "Non-destructive versions & optional studio stack: Works on project copies and saves every revision as a new file. Supports your brand kit (logo, colors, fonts) and optional connectors for Google Drive, Figma, HyperFrames, and HeyGen presenter videos.",
      "Built to start solo and scale: Handles the entire video pipeline on its own on day one, and directs specialist bots (scripting, footage watching, clipping, motion graphics, captions) when you grow into a full AI media department.",
    ],
    note: "Drafts and review-ready MP4s only — MediaBot never publishes, spends credits, uploads files, or deletes recordings without your explicit yes.",
    offerPathLabel: "Your path from one kit to a full AI media department",
    offerPathCta: "See your path from one kit to a full AI media department",
  },
];

/** Face photo for every kit. Files are 512×512 transparent PNGs. */
export const AGENTS: readonly Agent[] = AGENT_ROSTER.map((agent) => ({
  ...agent,
  photo: `/agents/faces/${agent.slug}.png`,
}));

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

export function agentSeoDescription(agent: Agent): string {
  return agent.cardDescription ?? agent.summary;
}

export function agentInquiry(agent: Agent): { note: string; message: string } {
  return {
    note: `Inquiry about the ${agent.title} à la carte kit. This form does not take payment.`,
    message: `I have a question about the ${agent.title} kit.`,
  };
}
