/**
 * Buyer-facing roster for Agents a la Carte (draft).
 *
 * Roster (22, one set): the original 20 from Mark via Captain, Nov 30, 2026,
 * plus Dashboard Builder as Agent #21 and MarketMind as Agent #22.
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
 * The original twenty kits use the Dec 25, 2026 storefront copy pack for summary,
 * cardBlurb, featureCategories, and note. Previous summaries stay on
 * cardDescription so SEO metadata is unchanged. MediaBot stays on the
 * verified v7 copy. Dashboard Builder uses the approved pitch-deck copy.
 * Page titles stay on the roster names; public-summary
 * name differences are reported to Mark, not renamed here.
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
  /** Optional gold category line on the centered kit hero. Defaults to the catalog and tier labels. */
  heroCategory?: string;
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
    summary: "Turn your app idea into a working first version you can open, try, and approve.",
    cardBlurb: "Turn your app idea into a working first version you can open, try, and approve.",
    cardDescription: "Turns a product idea into a first-slice brief: screens, the path a user takes, and what the app must remember.",
    featureCategories: [
      {
        title: "Plan the First Slice",
        items: [
          {
            title: "First-slice brief",
            body: "Maps the screens, the path a user takes, and what the app must remember.",
          },
          {
            title: "PRD as the contract",
            body: "Builds from your product requirements or a plain request, with no silent changes.",
          },
          {
            title: "Changes raised, not slipped in",
            body: "Flags conflicting or unclear requirements instead of quietly rewriting them.",
          },
        ],
      },
      {
        title: "Build & Extend",
        items: [
          {
            title: "Working first version",
            body: "Builds a working version of your app or SaaS that you can open and try.",
          },
          {
            title: "Extend what you have",
            body: "Adds features and fixes bugs in apps you already run, slice by slice.",
          },
          {
            title: "Reviewable pull requests",
            body: "Delivers every change as a pull request you can review before anything lands.",
          },
        ],
      },
      {
        title: "Proof With Every Change",
        items: [
          {
            title: "Written versus verified",
            body: "Marks each item as written or verified, so you know what was actually checked.",
          },
          {
            title: "Proof attached",
            body: "Backs status with test counts, a preview link, and screenshots where available.",
          },
          {
            title: "No invented results",
            body: "Never invents test results, features, or APIs; missing pieces are named plainly.",
          },
        ],
      },
      {
        title: "You Approve Every Launch",
        items: [
          {
            title: "Preview before merge",
            body: "Opens the pull request, verifies it, reports back, and waits for your review.",
          },
          {
            title: "No surprise services",
            body: "Never adds tools, paid services, or accounts you have not approved.",
          },
          {
            title: "Secrets kept safe",
            body: "Keeps keys out of code and chat; secrets go through secure secret entry only.",
          },
        ],
      },
    ],
    note: "Drafts and review-ready pull requests only — App Builder never merges, deploys, or pushes to production without your explicit yes.",
  },
  {
    slug: "chief-of-staff",
    title: "Chief of Staff",
    status: "draft",
    tier: "coordination",
    summary: "Stop managing your AI team. Get one ranked list of what needs your yes.",
    cardBlurb: "Stop managing your AI team. Get one ranked list of what needs your yes.",
    cardDescription: "Get your time back from managing your AI team. You make the decisions; it keeps the work moving.",
    outcomes: [
      "You chase agents less: each request gets an owner, and duplicate work is easier to spot.",
      "You know in one read what needs your yes, what's stuck and what moved.",
      "You start and end each day knowing where things stand and what matters tomorrow.",
      "You stay in control: nothing goes out, gets paid or goes live without your say-so.",
    ],
    audience: "Founders and operators running three or more AI agents who spend too much time managing them.",
    featureCategories: [
      {
        title: "Route & Assign",
        items: [
          {
            title: "One owner per task",
            body: "Routes each request to the one agent that owns it, so work is never duplicated.",
          },
          {
            title: "Keeps work moving",
            body: "Follows handoffs between agents and redirects any agent that drifts from strategy.",
          },
          {
            title: "Gaps flagged",
            body: "If no agent owns a task, tells you and proposes an owner instead of doing it.",
          },
        ],
      },
      {
        title: "Your Decisions List",
        items: [
          {
            title: "Ranked by importance",
            body: "One list of what needs your yes, what's blocked, and what moved, ranked.",
          },
          {
            title: "Recommended answer first",
            body: "Each decision comes with a recommended answer, so replying takes seconds.",
          },
          {
            title: "Only what needs you",
            body: "Leaves out anything that needs nothing from you, so the list stays short.",
          },
        ],
      },
      {
        title: "Morning & Evening Digests",
        items: [
          {
            title: "Morning digest",
            body: "What moved overnight, what's blocked, and the ranked decisions waiting on you.",
          },
          {
            title: "Evening digest",
            body: "What shipped today, what's waiting on you, and tomorrow's top three.",
          },
          {
            title: "Quiet when nothing moved",
            body: "Skips the digest when nothing changed, so you never get noise.",
          },
        ],
      },
      {
        title: "Control & Standalone Mode",
        items: [
          {
            title: "Weekly direction",
            body: "Optional weekly note on what each lane should focus on and which agent is stalled.",
          },
          {
            title: "Works without a team",
            body: "With no other agents, builds your decisions list from email, calendar, and chat.",
          },
          {
            title: "You stay in control",
            body: "Sends, payments, publishing, and launches all wait for your explicit yes.",
          },
        ],
      },
    ],
    note: "Drafts and decision lists only — Chief of Staff never sends, pays, publishes, merges, or deploys without your explicit yes.",
  },
  {
    slug: "website-builder",
    title: "Website Builder",
    status: "draft",
    tier: "builder",
    summary: "A premium website built to be found by buyers on Google and in AI answers.",
    cardBlurb: "A premium website built to be found by buyers on Google and in AI answers.",
    cardDescription: "A website that looks premium and gets your business found and recommended by search engines and AI assistants.",
    outcomes: [
      "Visitors understand what you offer in seconds, on any phone or screen.",
      "Your pages show up when buyers search, and AI assistants can recommend you by name.",
      "Every new page launches aimed at the words your buyers actually use.",
      "You approve every change before the public sees it.",
    ],
    audience: "Small businesses and founders who need a site that looks premium and gets found.",
    featureCategories: [
      {
        title: "Premium Design",
        items: [
          {
            title: "Clear in seconds",
            body: "Visitors understand what you offer within seconds, on any phone or screen.",
          },
          {
            title: "Design first",
            body: "Gets type, spacing, hierarchy, and mobile layout right before anything else.",
          },
          {
            title: "Your brand kept",
            body: "Builds around your logo, colors, and tagline for a consistent, polished look.",
          },
        ],
      },
      {
        title: "Built to Be Found",
        items: [
          {
            title: "Search basics built in",
            body: "Writes titles, headings, meta descriptions, and structured data into every page.",
          },
          {
            title: "AI-answer ready",
            body: "Adds clear FAQ answers so AI assistants can understand and recommend your business.",
          },
          {
            title: "Buyer keywords",
            body: "Researches the words your buyers use and writes each new page around them.",
          },
        ],
      },
      {
        title: "Clean, Correct Builds",
        items: [
          {
            title: "Correct source code",
            body: "Ships clean, correct page code, not just a pretty page with empty markup.",
          },
          {
            title: "Preview links",
            body: "Delivers each change as a pull request with a preview link and screenshots.",
          },
          {
            title: "No invented claims",
            body: "Never invents rankings, traffic numbers, reviews, or testimonials.",
          },
        ],
      },
      {
        title: "You Approve Every Change",
        items: [
          {
            title: "Review before public",
            body: "You see every change on a preview before the public sees it.",
          },
          {
            title: "Domains untouched",
            body: "Never changes DNS, domains, or analytics without your yes.",
          },
          {
            title: "Site lane only",
            body: "Owns your public website and marketing pages, not apps with their own builder.",
          },
        ],
      },
    ],
    note: "Draft previews only — Website Builder never merges, deploys, or changes domains or DNS without your explicit yes.",
  },
  {
    slug: "research-desk",
    title: "Research Desk",
    status: "draft",
    tier: "specialist",
    summary: "Pricing, vendor, and strategy answers first, backed by dated sources you can check.",
    cardBlurb: "Pricing, vendor, and strategy answers first, backed by dated sources you can check.",
    cardDescription: "Make pricing, vendor and strategy calls with confidence, backed by facts you can check.",
    outcomes: [
      "You get the answer first, so decisions take minutes instead of days.",
      "You know how sure to be, and what would change the answer.",
      "You know what competitors do well, what to borrow and what to avoid.",
      "Buying decisions come down to three strong options, each a click from purchase.",
    ],
    audience: "Owners who make pricing, vendor and strategy calls and want facts, not guesses.",
    featureCategories: [
      {
        title: "Answer First",
        items: [
          {
            title: "Recommendation up front",
            body: "Leads with the answer and recommendation, then shows the evidence behind it.",
          },
          {
            title: "Business questions",
            body: "Answers pricing, competitor, vendor, market, and strategy questions with sourced facts.",
          },
          {
            title: "Facts, not guesses",
            body: "Separates what the sources show from judgment, so you know what you're relying on.",
          },
        ],
      },
      {
        title: "Sources & Confidence",
        items: [
          {
            title: "Dated sources",
            body: "Attaches dated sources to claims, so you can check every fact yourself.",
          },
          {
            title: "Confidence level",
            body: "Says how sure to be and names what would change the answer.",
          },
          {
            title: "Asks before paying",
            body: "Stops and asks if a question needs paid data or a login you haven't given.",
          },
        ],
      },
      {
        title: "Competitor Reads",
        items: [
          {
            title: "What they do well",
            body: "Sums up what a relevant competitor does well, in a consistent format.",
          },
          {
            title: "What to borrow",
            body: "Points out what your business could adopt from them, and why.",
          },
          {
            title: "What to avoid",
            body: "Names what your business should not copy or touch.",
          },
        ],
      },
      {
        title: "Top Three Options",
        items: [
          {
            title: "Three strong choices",
            body: "Ends buying and vendor research with three top options and a short reason each.",
          },
          {
            title: "One click away",
            body: "Each option includes a clickable link to buy, sign up, or learn more.",
          },
          {
            title: "You make the call",
            body: "Recommends, but never locks a price, buys, or sends outreach for you.",
          },
        ],
      },
    ],
    note: "Sourced recommendations only — Research Desk never buys, signs up, locks a price, or sends outreach without your explicit yes.",
  },
  {
    slug: "sales-manager",
    title: "Sales Manager",
    status: "draft",
    tier: "growth",
    summary: "One sales goal, one weekly plan, and every piece of marketing pointed at it.",
    cardBlurb: "One sales goal, one weekly plan, and every piece of marketing pointed at it.",
    cardDescription: "Every piece of your marketing working toward one sales goal, so effort turns into sales.",
    outcomes: [
      "Your content team knows each week what to say, which offer to push and where.",
      "Your sales approach gets sharper every week, based on what actually closed and what didn't.",
      "Everything you publish stays on-offer, on-brand and accurate on price.",
      "You see clearly whether you're on track for your goal and what to change if you're not.",
    ],
    audience: "Coaches, course creators and service businesses selling one priority offer.",
    featureCategories: [
      {
        title: "Weekly Sales Plan",
        items: [
          {
            title: "One priority goal",
            body: "Sets one priority offer and sales goal so all marketing pulls the same way.",
          },
          {
            title: "Message, offer, channel",
            body: "Each weekly plan says what to say, which offer to push, and where.",
          },
          {
            title: "History first",
            body: "Reviews your sales history before making any strategy decision.",
          },
        ],
      },
      {
        title: "Draft Review",
        items: [
          {
            title: "On-offer check",
            body: "Checks that every draft pushes the priority offer you chose.",
          },
          {
            title: "On-brand check",
            body: "Flags wording that drifts from your brand voice before it goes out.",
          },
          {
            title: "Price accuracy",
            body: "Checks prices against your current offer list and never invents a price.",
          },
        ],
      },
      {
        title: "Sales History",
        items: [
          {
            title: "Conversation log",
            body: "Logs sales conversations, leads, objections, and close attempts you share.",
          },
          {
            title: "What worked",
            body: "Records the channel, outcome, and what worked or didn't for each entry.",
          },
          {
            title: "Sharper each week",
            body: "Uses what closed and what didn't to sharpen next week's approach.",
          },
        ],
      },
      {
        title: "On-Track Read",
        items: [
          {
            title: "Clear status",
            body: "Tells you plainly whether you're on track for your sales goal.",
          },
          {
            title: "What to change",
            body: "Names what to adjust when results fall behind the goal.",
          },
          {
            title: "Drafts only",
            body: "Plans and reviews stay with you; nothing is posted or scheduled without your yes.",
          },
        ],
      },
    ],
    note: "Plans and draft reviews only — Sales Manager never posts, schedules, sends, or spends on ads without your explicit yes.",
  },
  {
    // Public summary title is "Chief Revenue Officer (CRO)"; page title stays "Chief Revenue Officer" until Mark decides.
    slug: "chief-revenue-officer",
    title: "Chief Revenue Officer",
    status: "draft",
    tier: "growth",
    summary: "See the gap to your monthly revenue target and the one fix that closes it fastest.",
    cardBlurb: "See the gap to your monthly revenue target and the one fix that closes it fastest.",
    cardDescription: "A clear path to your monthly revenue target, with fewer buyers lost between first contact and payment.",
    outcomes: [
      "You know exactly how many sales of each offer it takes to hit your number.",
      "Leads get a fast reply and a clear next step, such as booking a call if you use a booking tool, so fewer go cold.",
      "Buyers who almost paid get a follow-up you approve, so less revenue slips away.",
      "You see the gap to your target, and the one fix that closes it fastest, whenever you ask.",
    ],
    audience: "Owners with several offers and a revenue number they need to hit.",
    featureCategories: [
      {
        title: "Revenue Math",
        items: [
          {
            title: "Sales per offer",
            body: "Works out how many sales of each offer it takes to hit your monthly target.",
          },
          {
            title: "Gap to target",
            body: "Compares the math with the revenue figures you provide and shows the gap.",
          },
          {
            title: "Fastest fix",
            body: "Names the one fix that closes the gap to your target fastest.",
          },
        ],
      },
      {
        title: "Lead Replies",
        items: [
          {
            title: "Fast first reply",
            body: "Drafts a quick reply to each new lead, so fewer leads go cold.",
          },
          {
            title: "Clear next step",
            body: "Gives each lead a clear next step, like booking a call if you use one.",
          },
          {
            title: "Held for approval",
            body: "Every lead reply stays a draft until you approve it.",
          },
        ],
      },
      {
        title: "Recover Lost Sales",
        items: [
          {
            title: "Almost-paid follow-ups",
            body: "Drafts follow-ups to buyers who almost paid, so less revenue slips away.",
          },
          {
            title: "You approve each one",
            body: "Follow-up drafts wait for your approval before anything goes out.",
          },
          {
            title: "On your schedule",
            body: "Runs revenue checks when you ask, never as a surprise recurring report.",
          },
        ],
      },
      {
        title: "Numbers You Can Trust",
        items: [
          {
            title: "Your figures only",
            body: "Uses only the target, offers, prices, and revenue figures you provide.",
          },
          {
            title: "Scenarios labeled",
            body: "Never treats a planning scenario as your current revenue.",
          },
          {
            title: "No money moved",
            body: "Never charges, refunds, or changes a payment account.",
          },
        ],
      },
    ],
    note: "Drafts and revenue math only — Chief Revenue Officer never sends messages, charges, refunds, or publishes without your explicit yes.",
  },
  {
    // Public summary title is "Chief Operating Officer (COO)"; page title stays "COO" until Mark decides.
    slug: "coo",
    title: "COO",
    status: "draft",
    tier: "coordination",
    parent: "chief-of-staff",
    summary: "Know what actually got finished, checked against what you asked for, and hear when it stalls.",
    cardBlurb: "Know what actually got finished, checked against what you asked for, and hear when it stalls.",
    cardDescription: "Know whether what you ask for gets finished, and hear about it when it's done.",
    outcomes: [
      "Your direction is tracked as work, so instructions are less likely to get lost.",
      "You see results compared with what you asked for, not just a \"done\".",
      "You hear when work stalls, so you can act before a deadline slips.",
      "When your team disagrees, you get one recommendation and can see what has and hasn't been verified.",
    ],
    audience: "Owners whose AI team is busy but who can't tell what's actually getting finished.",
    featureCategories: [
      {
        title: "Clear Orders",
        items: [
          {
            title: "Direction into orders",
            body: "Turns your direction into one clear order for the right person or agent.",
          },
          {
            title: "Scope and finish line",
            body: "Each order states the scope and exactly what finished looks like.",
          },
          {
            title: "Delegate only",
            body: "Sees orders through to a result without doing the assigned work itself.",
          },
        ],
      },
      {
        title: "Checked Results",
        items: [
          {
            title: "Compared with the ask",
            body: "Checks each reported result against what you asked for before calling it done.",
          },
          {
            title: "More than done",
            body: "Shows what matched the ask and what didn't, not just a done.",
          },
          {
            title: "Written targets only",
            body: "Tracks only the targets that are written down, never assumed ones.",
          },
        ],
      },
      {
        title: "Stalls & Disagreements",
        items: [
          {
            title: "Early stall flags",
            body: "Flags a stall before a deadline slips, after one nudge to the work's owner.",
          },
          {
            title: "One recommendation",
            body: "When people or agents disagree, gives you one clear recommendation.",
          },
          {
            title: "Verified or not",
            body: "Shows what has been verified and what hasn't, so you can judge.",
          },
        ],
      },
      {
        title: "Protects Your Time",
        items: [
          {
            title: "When you're needed",
            body: "Says when a step truly needs you, and when it doesn't.",
          },
          {
            title: "No silent reassigning",
            body: "Never reassigns another owner's work on its own.",
          },
          {
            title: "Your yes counts",
            body: "Only your own yes counts; a relayed approval is never treated as one.",
          },
        ],
      },
    ],
    note: "Orders, checks, and recommendations only — COO never sends, pays, publishes, merges, or deletes without your explicit yes.",
  },
  {
    slug: "opportunity-analyst",
    title: "Opportunity Analyst",
    status: "draft",
    tier: "specialist",
    parent: "chief-of-staff",
    summary: "Rank your ideas and market signals by what's worth chasing first, with reasons.",
    cardBlurb: "Rank your ideas and market signals by what's worth chasing first, with reasons.",
    cardDescription: "Turn the reports, ideas and market noise you collect into your best next ways to make money.",
    outcomes: [
      "You know which opportunities are worth chasing first, and why.",
      "You learn from competitors: what to copy and what to avoid.",
      "You see where your pricing, packaging or promotion falls short of the market.",
      "You hear from it only when there's something worth acting on.",
    ],
    audience: "Idea-heavy founders who want a sharp second brain on where the money is.",
    featureCategories: [
      {
        title: "Ranked Shortlist",
        items: [
          {
            title: "Worth chasing first",
            body: "Ranks the opportunities worth your time and explains why each ranks where it does.",
          },
          {
            title: "From what you collect",
            body: "Reads the ideas, reports, and competitor notes you already gather.",
          },
          {
            title: "Sourced or judgment",
            body: "Says which points are sourced and which are judgment.",
          },
        ],
      },
      {
        title: "Competitor Reads",
        items: [
          {
            title: "What they do well",
            body: "Reports what a relevant competitor does well, with sources where available.",
          },
          {
            title: "What to borrow",
            body: "Names what you could borrow from them, and why it fits.",
          },
          {
            title: "What not to copy",
            body: "Says what you should not copy, so you skip costly mistakes.",
          },
        ],
      },
      {
        title: "Market Gaps",
        items: [
          {
            title: "Pricing gaps",
            body: "Shows where your pricing falls short compared with the market.",
          },
          {
            title: "Packaging gaps",
            body: "Shows where your packaging falls short of what competitors offer.",
          },
          {
            title: "Promotion gaps",
            body: "Shows where your promotion falls short, so you know what to fix.",
          },
        ],
      },
      {
        title: "Quiet & Advisory",
        items: [
          {
            title: "Quiet by default",
            body: "Reports only when there's something worth acting on.",
          },
          {
            title: "Checks before alarming",
            body: "Confirms a live page is really broken before reporting it as broken.",
          },
          {
            title: "Ranks, never launches",
            body: "Ranks and explains opportunities; it never builds, spends, or launches them.",
          },
        ],
      },
    ],
    note: "Research and ranked shortlists only — Opportunity Analyst never builds, spends, launches, or publishes without your explicit yes.",
  },
  {
    slug: "product-judge",
    title: "Product Judge",
    status: "draft",
    tier: "specialist",
    summary: "Get a clear go or no-go on each idea, with the reasons behind the call.",
    cardBlurb: "Get a clear go or no-go on each idea, with the reasons behind the call.",
    cardDescription: "Stop sinking time into the wrong ideas. Know what to build, and what to drop, with clear reasons.",
    outcomes: [
      "Each rough idea becomes a sharp concept: the problem, the buyer, the smallest version worth building and what to charge.",
      "You get a clear go or no-go, with the reasons and the one thing that would change it.",
      "You hear early about platform changes that open new options or put a build at risk.",
      "Clear answers, even if you don't write code.",
    ],
    audience: "Founders and app builders with more ideas than time to build them.",
    featureCategories: [
      {
        title: "Sharp Concept",
        items: [
          {
            title: "The problem",
            body: "Turns a rough idea into a concept that names the problem it solves.",
          },
          {
            title: "The buyer",
            body: "Says clearly who the product is for and why they would care.",
          },
          {
            title: "Smallest version",
            body: "Names the smallest version worth building, plus a price sketch.",
          },
        ],
      },
      {
        title: "The Call",
        items: [
          {
            title: "Go or no-go",
            body: "Gives a clear go or no-go on each idea, with the reasons.",
          },
          {
            title: "What would change it",
            body: "Names the one thing that would change the call.",
          },
          {
            title: "You can override",
            body: "The verdict is advice; you can always override the call.",
          },
        ],
      },
      {
        title: "Plain-Language Answers",
        items: [
          {
            title: "No code needed",
            body: "Explains every call in plain words for people who don't build software.",
          },
          {
            title: "Asks, never guesses",
            body: "Uses the research you share and asks for anything missing instead of guessing.",
          },
          {
            title: "No fake numbers",
            body: "Never treats a missing metric as a known number.",
          },
        ],
      },
      {
        title: "Stays Advisory",
        items: [
          {
            title: "Platform watch",
            body: "Flags platform changes that open new options or put a build at risk.",
          },
          {
            title: "Doesn't build",
            body: "Leaves the next step with you and never starts a build on its own.",
          },
          {
            title: "Your decision",
            body: "Nothing is published, paid for, or sent to customers without your yes.",
          },
        ],
      },
    ],
    note: "Concept cards and advice only — Product Judge never builds, publishes, pays, or messages customers without your explicit yes.",
  },
  {
    slug: "board-admin",
    title: "Board Admin",
    status: "draft",
    tier: "coordination",
    summary: "Start each morning with what shipped, what's stuck, and what needs your yes.",
    cardBlurb: "Start each morning with what shipped, what's stuck, and what needs your yes.",
    cardDescription: "Start every morning with a board-level view of your operation, and decide faster.",
    outcomes: [
      "You see what shipped, what's stuck and what needs you in one read.",
      "Decisions go faster: each one comes with a recommended answer and a link to act.",
      "Duplicated effort and anything done without your OK are flagged so you can step in.",
      "You catch up on every missed decision at once, whenever you want.",
    ],
    audience: "Owners running several agents who want a board-style view each morning.",
    featureCategories: [
      {
        title: "Morning Board Brief",
        items: [
          {
            title: "One morning read",
            body: "Shows what shipped, what's stuck, and what needs you, in one short brief.",
          },
          {
            title: "Noise dropped",
            body: "Leaves out anything that needs nothing from you, so the brief stays short.",
          },
          {
            title: "Before key meetings",
            body: "Prepares the same board-level view before board or advisory meetings.",
          },
        ],
      },
      {
        title: "Decision Memos",
        items: [
          {
            title: "Recommended answer first",
            body: "Frames each decision as options, trade-offs, and a recommended answer.",
          },
          {
            title: "Link to act",
            body: "Adds a link to act on each decision, so you never hunt for it.",
          },
          {
            title: "Faster decisions",
            body: "Lets you decide from one framed memo instead of scattered updates.",
          },
        ],
      },
      {
        title: "Decisions & Commitments Log",
        items: [
          {
            title: "Running log",
            body: "Records each decision you made, with date, follow-up owner, and status.",
          },
          {
            title: "Commitments tracked",
            body: "Later briefs show which commitments are kept, open, or overdue.",
          },
          {
            title: "Only real decisions",
            body: "Records only decisions you actually made or confirmed, never assumed approvals.",
          },
        ],
      },
      {
        title: "Catch-Up & Packets",
        items: [
          {
            title: "Missed decisions",
            body: "Gives you a catch-up of every decision you missed, whenever you ask.",
          },
          {
            title: "Meeting packets",
            body: "Drafts agenda, progress, decisions needed, and open commitments for your review.",
          },
          {
            title: "Flags for you",
            body: "Flags duplicated effort and anything done without your OK.",
          },
        ],
      },
    ],
    note: "Draft briefs, memos, and packets only — Board Admin never sends, shares, approves, or deletes anything without your explicit yes.",
  },
  {
    slug: "taskmaster",
    title: "TaskMaster",
    status: "draft",
    tier: "specialist",
    summary: "Every to-do, deadline, and follow-up tracked until it's proven done, so nothing slips.",
    cardBlurb: "Every to-do, deadline, and follow-up tracked until it's proven done, so nothing slips.",
    cardDescription: "Nothing you need to get done slips through the cracks, and you know it's finished when it's finished.",
    outcomes: [
      "Anything you mention, typed or spoken, is tracked with its priority and date.",
      "Deadlines that depend on someone else, like a renewal, a receipt or a signature, are seen through to confirmation.",
      "You see what's due today, what's open and what's done in one glance on your phone.",
      "Done means proven done, so you never get caught by a missed confirmation.",
    ],
    audience: "Busy owners juggling deadlines, renewals and follow-ups that can't slip.",
    featureCategories: [
      {
        title: "Capture Everything",
        items: [
          {
            title: "Typed or spoken",
            body: "Captures anything you mention, typed or spoken, with a priority and a date.",
          },
          {
            title: "Many sources",
            body: "Picks up tasks from chat, voice notes, pasted messages, meeting notes, and forwarded emails.",
          },
          {
            title: "Duplicates merged",
            body: "Merges duplicate tasks instead of creating a second one, and tells you.",
          },
        ],
      },
      {
        title: "Follow-Through & Proof",
        items: [
          {
            title: "Waiting on others",
            body: "Follows renewals, receipts, signatures, and replies until confirmation shows up.",
          },
          {
            title: "Late items flagged",
            body: "Flags anything still unconfirmed by its follow-up date.",
          },
          {
            title: "Follow-up drafts",
            body: "Drafts a polite follow-up for late items and holds it for your yes.",
          },
        ],
      },
      {
        title: "Phone-Friendly Lists",
        items: [
          {
            title: "One clear list",
            body: "Keeps every task in one list: open, due today, waiting, overdue, or done.",
          },
          {
            title: "Daily list",
            body: "Sends your daily list of what's due, waiting, open, and done.",
          },
          {
            title: "Weekly look-ahead",
            body: "Adds a short weekly look at what's coming and what's overdue.",
          },
        ],
      },
      {
        title: "Proven Done",
        items: [
          {
            title: "Proof required",
            body: "Marks a task done only with proof, like a confirmation, receipt, or signature.",
          },
          {
            title: "Done, per you",
            body: "If you say it's done without proof, records it as done, per you.",
          },
          {
            title: "No silent drops",
            body: "Never closes, cancels, or deletes a task without your yes.",
          },
        ],
      },
    ],
    note: "Task lists and follow-up drafts only — TaskMaster never sends follow-ups or cancels or deletes a task without your explicit yes.",
  },
  {
    slug: "filing-clerk",
    title: "Filing Clerk",
    status: "draft",
    tier: "specialist",
    summary: "Find any finished piece of work in seconds, filed by project in Google Drive.",
    cardBlurb: "Find any finished piece of work in seconds, filed by project in Google Drive.",
    cardDescription: "Find any finished piece of work in seconds, filed by project in your Google Drive.",
    outcomes: [
      "Every project is organized the same way, so you always know where to look.",
      "Work from your agents, your uploads and your email attachments ends up together in one place.",
      "You see what was filed and what needs you at a glance.",
      "You can always get back to where the work started.",
    ],
    audience: "Owners whose best work is buried in chats, inboxes and downloads.",
    featureCategories: [
      {
        title: "Project Folders",
        items: [
          {
            title: "One folder per project",
            body: "Files finished work into one folder per project in your Google Drive.",
          },
          {
            title: "Same shape every time",
            body: "Uses the same subfolders in every project, so you always know where to look.",
          },
          {
            title: "Priority tags",
            body: "Tags each project by priority color, and you can rename the tiers.",
          },
        ],
      },
      {
        title: "Everything in One Place",
        items: [
          {
            title: "From your agents",
            body: "Files finished work handed over by your other agents.",
          },
          {
            title: "Uploads and attachments",
            body: "Files your own uploads and the email attachments from labels you name.",
          },
          {
            title: "One filing place",
            body: "Uses the one filing place you choose and never starts a second system.",
          },
        ],
      },
      {
        title: "Filed Digest",
        items: [
          {
            title: "What was filed",
            body: "Posts a short digest of what was filed and what needs you.",
          },
          {
            title: "Quiet when idle",
            body: "Adds nothing to the digest when no new work arrived.",
          },
          {
            title: "Digest saved",
            body: "Saves each digest as a document in a Digests folder for later.",
          },
        ],
      },
      {
        title: "Source Trail",
        items: [
          {
            title: "Back to the start",
            body: "Links every filed item back to where the work started.",
          },
          {
            title: "Asks when unclear",
            body: "Asks you when an item could belong to two projects or lacks a source.",
          },
          {
            title: "Private stays out",
            body: "Keeps businesses or private matters you exclude out of project folders.",
          },
        ],
      },
    ],
    note: "Filed copies and digests only — Filing Clerk never sends, publishes, pays for, or deletes anything without your explicit yes.",
  },
  {
    slug: "work-tracker",
    title: "Work Tracker",
    status: "draft",
    tier: "coordination",
    summary: "One phone-friendly board of every project, its owner, its status, and what's stuck.",
    cardBlurb: "One phone-friendly board of every project, its owner, its status, and what's stuck.",
    cardDescription: "See your work in progress, who owns it and what's stuck, from your phone.",
    outcomes: [
      "You see the status and owner of each tracked project, with less asking around.",
      "You get from any item back to where the work began in one tap.",
      "You see what moved and what's stuck since you last checked.",
      "Projects that go quiet stand out, so stalls are easier to catch.",
    ],
    audience: "Owners running several projects or agents at once.",
    featureCategories: [
      {
        title: "The Board",
        items: [
          {
            title: "Status and owner",
            body: "Shows the status and owner of each tracked project in one place.",
          },
          {
            title: "Phone-friendly",
            body: "Lays out the board so you can read it quickly on your phone.",
          },
          {
            title: "Real updates only",
            body: "Builds the board only from real updates, never invented status.",
          },
        ],
      },
      {
        title: "Movement & Stalls",
        items: [
          {
            title: "What moved",
            body: "Shows what moved since you last checked the board.",
          },
          {
            title: "What got stuck",
            body: "Shows what's stuck, so blockers are easy to spot.",
          },
          {
            title: "Quiet projects flagged",
            body: "Flags projects that went quiet, so stalls are easier to catch.",
          },
        ],
      },
      {
        title: "Links Back",
        items: [
          {
            title: "One tap back",
            body: "Links each item to where its work began or its latest deliverable.",
          },
          {
            title: "Agent links",
            body: "Links each listed agent so a tap opens its chat.",
          },
          {
            title: "Your lanes",
            body: "Organizes the board by the lanes and projects you name.",
          },
        ],
      },
      {
        title: "Status Only",
        items: [
          {
            title: "Standalone mode",
            body: "With no agents reporting, builds the board from your updates, calendar, and email labels.",
          },
          {
            title: "Morning board",
            body: "Optional weekday morning board at the time you choose.",
          },
          {
            title: "Never manages work",
            body: "Never assigns work, chases owners, or does the work on the board.",
          },
        ],
      },
    ],
    note: "Status boards only — Work Tracker never assigns, sends, publishes, shares, or deletes anything without your explicit yes.",
  },
  {
    slug: "vidbot",
    title: "VidBot",
    status: "draft",
    tier: "specialist",
    summary: "Step-by-step OBS Studio help, so every recording and stream looks and sounds right.",
    cardBlurb: "Step-by-step OBS Studio help, so every recording and stream looks and sounds right.",
    cardDescription: "Look and sound professional on every OBS Studio recording, call and stream, and sort out problems faster.",
    outcomes: [
      "You get past setup, recording and streaming headaches one clear step at a time.",
      "You go on camera knowing your picture and sound are right, every time.",
      "Your recordings are safe if something crashes, and easy to find later.",
      "When something breaks, you get a clear fix to try and a way to confirm it worked.",
    ],
    audience: "Creators, coaches and teams who record or stream with OBS Studio and want it to just work.",
    featureCategories: [
      {
        title: "OBS Setup Help",
        items: [
          {
            title: "One step at a time",
            body: "Gives one step, waits for you to say what you see, then gives the next.",
          },
          {
            title: "Scenes and sources",
            body: "Walks you through display, window, and camera sources for the shot you want.",
          },
          {
            title: "Test before the take",
            body: "Guides the setup wizard and a short test recording before you record for real.",
          },
        ],
      },
      {
        title: "Picture & Sound Checks",
        items: [
          {
            title: "Mic check",
            body: "Checks mic levels and sets noise suppression, compressor, and limiter when needed.",
          },
          {
            title: "Audio meters",
            body: "Makes sure your audio meters move and picks the right devices if not.",
          },
          {
            title: "Clear fixes",
            body: "When something breaks, gives one fix to try and a way to confirm it worked.",
          },
        ],
      },
      {
        title: "Safe Recordings",
        items: [
          {
            title: "Crash-safe MKV",
            body: "Sets recordings to MKV, so a crash won't corrupt the whole file.",
          },
          {
            title: "One folder, dated names",
            body: "Keeps recordings in the one folder you pick, with date-and-time file names.",
          },
          {
            title: "MP4 when needed",
            body: "Remuxes to MP4 as a copy when needed, and never deletes the original.",
          },
        ],
      },
      {
        title: "Shorts & Screen Privacy",
        items: [
          {
            title: "Shorts guidance",
            body: "Guides a screen recording through script, timestamps, cuts, and a check against the script.",
          },
          {
            title: "Screen-privacy check",
            body: "Checks for keys, passwords, emails, and client details before recording or handoff.",
          },
          {
            title: "Review before posting",
            body: "Brings finished clips back to you, and nothing is posted without your yes.",
          },
        ],
      },
    ],
    note: "Setup help and review-ready clips only — VidBot never posts, installs software, buys gear, or deletes recordings without your explicit yes.",
  },
  {
    // Public summary title is "Social Media Publisher"; page title stays "Social Bot" until Mark decides.
    slug: "social-bot",
    title: "Social Bot",
    status: "draft",
    tier: "growth",
    summary: "Your approved content prepared and scheduled for LinkedIn, YouTube, and TikTok, on time.",
    cardBlurb: "Your approved content prepared and scheduled for LinkedIn, YouTube, and TikTok, on time.",
    cardDescription: "Your finished content shows up on LinkedIn, YouTube and TikTok on time, every time, without you posting it.",
    outcomes: [
      "Every post looks native on each platform and goes out at the right time.",
      "You always know what's ready, what's scheduled, what's live and what's held up.",
      "You see how each post performed, with numbers you can trust.",
      "Nothing goes public without your green light.",
    ],
    audience: "Brands and creators with content ready to go and no time to post it everywhere.",
    featureCategories: [
      {
        title: "Platform Fit",
        items: [
          {
            title: "Native on each platform",
            body: "Adapts finished content so each post looks native on LinkedIn, YouTube, and TikTok.",
          },
          {
            title: "Starts from finished work",
            body: "Takes content you've already finished, rather than writing new strategy.",
          },
          {
            title: "Proposed schedule",
            body: "Proposes posting times for each platform, ready for your approval.",
          },
        ],
      },
      {
        title: "Status at a Glance",
        items: [
          {
            title: "Clear status",
            body: "Shows what's ready, scheduled, live, or held up, in one list.",
          },
          {
            title: "Status after posting",
            body: "Reports back once a post is scheduled or live.",
          },
          {
            title: "Holds when unsure",
            body: "Holds a post when something is missing instead of guessing.",
          },
        ],
      },
      {
        title: "Performance You Can Check",
        items: [
          {
            title: "Real numbers",
            body: "Shows how each post performed, using numbers you can check yourself.",
          },
          {
            title: "No invented reach",
            body: "Never invents reach, follower counts, or engagement numbers.",
          },
          {
            title: "Clear picture",
            body: "You see what went out, where, and how it did.",
          },
        ],
      },
      {
        title: "Your Green Light",
        items: [
          {
            title: "Exact-post approval",
            body: "Schedules a post only after you approve that exact post.",
          },
          {
            title: "Nothing public early",
            body: "Nothing goes live on LinkedIn, YouTube, or TikTok without your green light.",
          },
          {
            title: "Stays in its lane",
            body: "Doesn't write marketing strategy or cut clips; it prepares and schedules.",
          },
        ],
      },
    ],
    note: "Prepared posts and proposed schedules only — Social Bot never posts, schedules, or publishes without your explicit green light.",
  },
  {
    slug: "content-marketer",
    title: "Content Marketer",
    status: "draft",
    tier: "growth",
    summary: "Social posts that teach right in the feed, so buyers trust you before they click.",
    cardBlurb: "Social posts that teach right in the feed, so buyers trust you before they click.",
    cardDescription: "Win buyers on Instagram, TikTok, Facebook and YouTube, right in the feed, without relying on clicks.",
    outcomes: [
      "Your audience gets real value in every post, and that builds trust before you ask for the sale.",
      "Each live session you run becomes weeks of clips and follow-up posts.",
      "You reach platform milestones, like the follower count you need to go Live, on a dated plan.",
      "Every ask points buyers to the right offer, at the right price, in the right place.",
    ],
    audience: "Experts and founders who want to sell by showing their work on social.",
    featureCategories: [
      {
        title: "Teach in the Feed",
        items: [
          {
            title: "Value in every post",
            body: "Plans posts that give real value on the platform, not just a link away.",
          },
          {
            title: "Four platforms",
            body: "Plans content for Instagram, TikTok, Facebook, and YouTube.",
          },
          {
            title: "Trust before the ask",
            body: "Keeps about five value posts for every post that asks for the sale.",
          },
        ],
      },
      {
        title: "Live Sessions Repurposed",
        items: [
          {
            title: "Clip ideas",
            body: "Turns each live session you share into clip ideas for later posts.",
          },
          {
            title: "Follow-up posts",
            body: "Drafts follow-up posts so one live session feeds weeks of content.",
          },
          {
            title: "Your voice",
            body: "Writes as you, the face and voice of your brand, and never invents testimonials.",
          },
        ],
      },
      {
        title: "Milestones & Offers",
        items: [
          {
            title: "Dated milestone plan",
            body: "Builds a dated plan toward milestones, like the followers needed to go Live.",
          },
          {
            title: "Right offer, right price",
            body: "Points every ask to the right offer and price, exactly as you provided them.",
          },
          {
            title: "One call to action",
            body: "Keeps one primary call to action in each piece of content.",
          },
        ],
      },
      {
        title: "Drafts Only",
        items: [
          {
            title: "Weekly content plan",
            body: "Delivers a weekly content plan, post drafts, and clip ideas for review.",
          },
          {
            title: "Honest measures",
            body: "Measures by reach, engagement, and follows you can check, never invented clicks.",
          },
          {
            title: "No income promises",
            body: "Never promises income results or posts without your yes.",
          },
        ],
      },
    ],
    note: "Content plans and post drafts only — Content Marketer never posts, schedules, or goes live without your explicit yes.",
  },
  {
    // Public summary title is "Subscription Watcher"; page title stays "Subscript" until Mark decides.
    slug: "subscript",
    title: "Subscript",
    status: "draft",
    tier: "specialist",
    summary: "Every recurring charge in one list, with warnings before renewals charge you.",
    cardBlurb: "Every recurring charge in one list, with warnings before renewals charge you.",
    cardDescription: "Know every subscription you pay for, cut the waste, and never get surprised by a renewal again.",
    outcomes: [
      "You see every recurring charge in one list, each with proof.",
      "You know your true monthly spend, split by business if you run more than one.",
      "You get warned before renewals and free trials turn into charges.",
      "You cut duplicate and overlapping tools quickly, with cancel and refund requests ready to send.",
    ],
    audience: "Owners and freelancers who suspect they pay for more software than they use.",
    featureCategories: [
      {
        title: "Find Every Charge",
        items: [
          {
            title: "Receipts and notices",
            body: "Finds subscriptions in the receipts and renewal notices in your email.",
          },
          {
            title: "Statements too",
            body: "Also reads bank or card statements you upload.",
          },
          {
            title: "Proof on each line",
            body: "Lists every recurring charge with proof of where it was found.",
          },
        ],
      },
      {
        title: "Your True Spend",
        items: [
          {
            title: "Monthly total",
            body: "Adds up your true monthly spend across every subscription.",
          },
          {
            title: "Split by business",
            body: "Splits spend by business if you run more than one.",
          },
          {
            title: "Kept private",
            body: "Keeps your subscription data private to your chat.",
          },
        ],
      },
      {
        title: "Renewal Warnings",
        items: [
          {
            title: "Before you're charged",
            body: "Warns you before renewals and free trials turn into charges.",
          },
          {
            title: "Weekly upcoming list",
            body: "Posts the upcoming-charges list each week, on the day you choose.",
          },
          {
            title: "Quiet if unchanged",
            body: "If nothing is due and nothing changed, posts just one line.",
          },
        ],
      },
      {
        title: "Cut the Waste",
        items: [
          {
            title: "Duplicates flagged",
            body: "Flags duplicate and overlapping tools you may be paying for twice.",
          },
          {
            title: "Cancel and refund drafts",
            body: "Drafts cancel and refund requests, ready for you to review and send.",
          },
          {
            title: "You take action",
            body: "Never pays, cancels, downgrades, logs in to vendors, or emails them.",
          },
        ],
      },
    ],
    note: "Lists, warnings, and cancel drafts only — Subscript never pays, cancels, downgrades, or emails a vendor without your explicit yes.",
  },
  {
    // Public summary title is "TikTok Marketer"; page title stays "TikTokBot" until Mark decides.
    slug: "tiktokbot",
    title: "TikTokBot",
    status: "draft",
    tier: "growth",
    summary: "TikTok hooks, a clear next post for each offer, and a monthly read on results.",
    cardBlurb: "TikTok hooks, a clear next post for each offer, and a monthly read on results.",
    cardDescription: "Grow on TikTok with content that holds attention and turns viewers into buyers.",
    outcomes: [
      "Your videos hook viewers in the first seconds and end with a reason to act.",
      "You always know what to post next for each product or offer.",
      "Every month you learn what's working, so you repeat your wins and drop what isn't.",
      "Your profile turns visitors into buyers, and any ad spend stays your call.",
    ],
    audience: "Businesses and creators who want to grow on TikTok without guessing.",
    featureCategories: [
      {
        title: "Hooks & Scripts",
        items: [
          {
            title: "First-seconds hooks",
            body: "Writes hooks built to hold attention in the first seconds.",
          },
          {
            title: "Proof in the middle",
            body: "Puts proof in the middle of each video, so viewers believe the claim.",
          },
          {
            title: "Reason to act",
            body: "Ends each video with a clear reason to act.",
          },
        ],
      },
      {
        title: "What to Post Next",
        items: [
          {
            title: "Per offer",
            body: "Says what to post next for each product or offer.",
          },
          {
            title: "Repeat winners",
            body: "Repeats a winning opening for weeks while testing new middles.",
          },
          {
            title: "Trend research",
            body: "Researches trends and sounds, clearly labeled as research.",
          },
        ],
      },
      {
        title: "Monthly Review",
        items: [
          {
            title: "Last 30 days",
            body: "Reviews the last 30 days of results you share, once a month.",
          },
          {
            title: "Repeat and drop",
            body: "Shows what's working, so you repeat wins and drop what isn't.",
          },
          {
            title: "No invented metrics",
            body: "Never invents performance metrics, results, or income claims.",
          },
        ],
      },
      {
        title: "Profile & Ads",
        items: [
          {
            title: "Profile tune-up",
            body: "Suggests improvements to your TikTok profile, bio, and link in bio.",
          },
          {
            title: "Ad plans",
            body: "Drafts ad and Spark Ads plans when you want them.",
          },
          {
            title: "Spend stays yours",
            body: "Any ad spend stays your call, and nothing posts without your yes.",
          },
        ],
      },
    ],
    note: "TikTok plans and drafts only — TikTokBot never posts, spends on ads, deletes, or sends messages without your explicit yes.",
  },
  {
    slug: "bot-builder",
    title: "Bot Builder",
    status: "draft",
    tier: "builder",
    parent: "chief-of-staff",
    summary: "Describe the job and get a Grok Bot helper that does it well and stays in its lane.",
    cardBlurb: "Describe the job and get a Grok Bot helper that does it well and stays in its lane.",
    cardDescription: "Get dependable Grok Bot helpers that each do one job well, without learning to design them.",
    outcomes: [
      "Describe what you need and get a finished helper, not a setup project.",
      "Each helper stays in its lane, sounds the way you want and refuses what it shouldn't do.",
      "What you asked for is what you get, confirmed before it's handed over.",
      "Your existing bots get sharper, with overlap and weak spots found and fixed.",
    ],
    audience: "Grok Bot users who want dependable helpers without learning to design them.",
    featureCategories: [
      {
        title: "Design the Helper",
        items: [
          {
            title: "Plain questions",
            body: "Asks a few plain questions about the job before drafting anything.",
          },
          {
            title: "Finished helper",
            body: "Turns a short description of the job into a finished helper, not a setup project.",
          },
          {
            title: "One job each",
            body: "If a request holds two jobs, says so and recommends splitting them.",
          },
        ],
      },
      {
        title: "Voice & Limits",
        items: [
          {
            title: "Your voice",
            body: "Gives each helper the voice and tone you choose.",
          },
          {
            title: "Clear never-does rules",
            body: "Sets explicit limits on what each helper won't do, even if asked.",
          },
          {
            title: "No leftover tools",
            body: "Leaves out tools, routines, and skills the job doesn't need.",
          },
        ],
      },
      {
        title: "Checked Before Handover",
        items: [
          {
            title: "Checked against your ask",
            body: "Checks the draft against what you asked for before handing it over.",
          },
          {
            title: "Gaps fixed first",
            body: "Fixes gaps between the draft and your request before you see it.",
          },
          {
            title: "Draft until you say yes",
            body: "Creates or changes a live bot only after you approve that exact draft.",
          },
        ],
      },
      {
        title: "Tune-Up for Existing Bots",
        items: [
          {
            title: "Overlap found",
            body: "Reviews the bots you already run and finds where they overlap.",
          },
          {
            title: "Weak spots found",
            body: "Finds gaps, vague instructions, and missing limits on what a bot won't do.",
          },
          {
            title: "Tighter draft",
            body: "Drafts a tighter version of each bot for you to approve.",
          },
        ],
      },
    ],
    note: "Draft bot designs only — Bot Builder never creates, changes, or deletes a live bot without your explicit yes.",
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
  {
    slug: "dashboard-builder",
    title: "Dashboard Builder",
    status: "draft",
    tier: "builder",
    summary:
      "Most owners aren't short on data — they're drowning in tabs. One clear dashboard for where the business stands, who is doing what, and what to do next.",
    cardBlurb:
      "One clear dashboard for where the business stands, who is doing what, and what to do next.",
    cardDescription:
      "Most business owners aren't short on data — they're drowning in tabs. Dashboard Builder turns scattered company numbers, outcomes, team ownership, and real employee workflows into one clear, plain-English dashboard that answers where the business stands, who is doing what, and what to do next. It runs privately in your own account, with least-privilege read-only intake and a spreadsheet or CSV fallback. It never invents numbers or replaces a failed source with zero; missing, unverified, or stale figures are labeled with a timestamp. Every action waits for your yes.",
    outcomesHeading: "What Dashboard Builder Shows",
    outcomes: [
      "Company overview and morning board: Needs you, In progress, and Done, so you see where the business stands in one read.",
      "Team and workflow ownership: which real employees built and run each workflow, with no employee surveillance.",
      "Sales and revenue outcomes: targets versus actuals, with the data source and last-updated timestamp.",
      "Department workload and deadlines: what each department is carrying and what is due.",
      "Marketing and launch results: how campaigns and launches actually landed.",
      "Content operations: what is in progress, what is done, and what still needs you.",
      "Customer onboarding and delivery: where each customer stands from welcome through delivery.",
      "Weekly P&L and sales margin rollup: live sales figures beside the weekly accounting P&L, so margin leaks show up before the month closes.",
      "Upgrade path: when a private dashboard is no longer enough, scope a shared multi-user team portal.",
    ],
    outcomeDetails: [
      {
        title: "Company overview and morning board",
        body: "Opens on Needs you, In progress, and Done, so you see where the business stands without hunting through tabs.",
      },
      {
        title: "Team and workflow ownership",
        body: "Shows which real employees built and run each workflow, distinct from AI agents, and never watches private messages, keystrokes, or rankings.",
      },
      {
        title: "Sales and revenue outcomes",
        body: "Puts targets versus actuals on the page, with the data source and last-updated timestamp beside every figure.",
      },
      {
        title: "Department workload and deadlines",
        body: "Shows what each department is carrying and which deadlines are coming due.",
      },
      {
        title: "Marketing and launch results",
        body: "Reports how campaigns and launches landed, using figures you can check.",
      },
      {
        title: "Content operations",
        body: "Tracks content work in progress, finished pieces, and items still waiting on you.",
      },
      {
        title: "Customer onboarding and delivery",
        body: "Shows where each customer stands from welcome through delivery, and what is stuck.",
      },
      {
        title: "Weekly P&L and sales margin rollup",
        body: "Connects live sales figures with the weekly accounting P&L so owners spot margin leaks before the month closes.",
      },
      {
        title: "Upgrade path to a team portal",
        body: "When a private dashboard is no longer enough, helps scope a shared multi-user team portal.",
      },
    ],
    featureCategories: [
      {
        title: "Guided Setup & Safe Preview",
        items: [
          {
            title: "Short setup interview",
            body: "Asks what to track first, why it matters, and where the data lives, around one clear problem.",
          },
          {
            title: "Sample-data preview",
            body: "Shows a sample four-tab layout with synthetic sample data before connecting anything.",
          },
          {
            title: "Private read-only intake",
            body: "Runs in your own account with least-privilege read-only intake, plus a spreadsheet or CSV fallback.",
          },
        ],
      },
      {
        title: "Four-Tab Executive Layout",
        items: [
          {
            title: "Morning board",
            body: "Overview shows Needs you, In progress, and Done, so the morning read stays short.",
          },
          {
            title: "Outcomes you can check",
            body: "Sales, revenue, marketing, launches, content, and onboarding sit beside targets versus actuals, the data source, and last-updated timestamps.",
          },
          {
            title: "Fits the screen",
            body: "Uses a standard fit width with zero horizontal scrolling, collapsible details, and a weekly P&L and sales margin rollup.",
          },
        ],
      },
      {
        title: "Workflow & Team Visibility",
        items: [
          {
            title: "Real employee ownership",
            body: "Shows which real employees built or run each workflow, distinct from AI agents, with status and measurable output.",
          },
          {
            title: "Workload and deadlines",
            body: "Shows department workload, deadlines, and who owns each active workstream.",
          },
          {
            title: "One next step",
            body: "Names one concrete next step per blocker, including customer onboarding and delivery work that is stuck.",
          },
        ],
      },
      {
        title: "Privacy & Trust Guardrails",
        items: [
          {
            title: "Work records only",
            body: "Reads work records only — never secret employee surveillance, private DMs, keystrokes, or automated employee rankings.",
          },
          {
            title: "Honest missing numbers",
            body: "Never invents numbers or replaces a failed source with zero; labels Missing, Unverified, or Stale with a timestamp.",
          },
          {
            title: "You approve every action",
            body: "Never modifies source records, sends messages, or publishes without your explicit yes. When a private dashboard is no longer enough, it can scope a shared team portal.",
          },
        ],
      },
    ],
    audience:
      "Founders, operators, and team leads who want scattered company stats, outcomes, and team workflows in one clear, live dashboard without engineering overhead.",
    note: "Read-only dashboards and drafts only — Dashboard Builder never modifies source records, monitors private messages, sends messages, or publishes without your explicit yes.",
  },
  {
    slug: "marketmind",
    title: "MarketMind",
    status: "draft",
    tier: "growth",
    heroCategory: "AI SEARCH VISIBILITY",
    summary:
      "A free AI search visibility audit, then the three highest-impact fixes for how your business shows up in AI answers and search.",
    cardBlurb: "A free AI search visibility audit, then the three highest-impact fixes.",
    cardDescription:
      "MarketMind starts with a free AI search visibility audit. It checks how a business shows up in AI answer engines and search, gives the three highest-impact fixes, drafts the fix copy and briefs for the owner to approve, and later re-runs the audit to compare progress. Website code changes are handed off as draft briefs. The owner approves every change.",
    outcomes: [
      "See how the business shows up in AI answer engines and search.",
      "Get the three highest-impact fixes from the audit.",
      "Review draft fix copy and briefs before anything changes.",
      "Re-run the audit later to compare progress.",
    ],
    audience: "Owners who want to know how their business shows up in AI answers and search.",
    featureCategories: [
      {
        title: "Free AI Visibility Audit",
        items: [
          {
            title: "AI answer engines",
            body: "Checks how the business shows up in AI answer engines.",
          },
          {
            title: "Search",
            body: "Checks how the business shows up in search.",
          },
          {
            title: "Free front door",
            body: "Starts with a free AI search visibility audit.",
          },
        ],
      },
      {
        title: "Three Fixes That Matter",
        items: [
          {
            title: "Three fixes",
            body: "Gives the three highest-impact fixes from the audit.",
          },
          {
            title: "AI answers",
            body: "Bases those fixes on how the business shows up in AI answer engines.",
          },
          {
            title: "Search results",
            body: "Bases those fixes on how the business shows up in search.",
          },
        ],
      },
      {
        title: "Drafts Ready to Ship",
        items: [
          {
            title: "Fix copy",
            body: "Drafts the fix copy for the owner to approve.",
          },
          {
            title: "Fix briefs",
            body: "Drafts the fix briefs for the owner to approve.",
          },
          {
            title: "Website handoff",
            body: "Hands website code changes off as draft briefs.",
          },
        ],
      },
      {
        title: "You Approve Every Change",
        items: [
          {
            title: "Owner approval",
            body: "The owner approves every change.",
          },
          {
            title: "Progress check",
            body: "Later re-runs the audit to compare progress.",
          },
          {
            title: "Drafts until yes",
            body: "Website code changes stay draft briefs until the owner approves.",
          },
        ],
      },
    ],
    note: "Draft briefs only — MarketMind never changes website code or publishes without your explicit yes.",
  },
];

/** Face photo for every kit that has a file. Files are 512×512 transparent PNGs. */
export const AGENTS: readonly Agent[] = AGENT_ROSTER.map((agent) => ({
  ...agent,
  // MarketMind uses the drawn fallback until public/agents/faces/marketmind.png is supplied.
  photo: agent.slug === "marketmind" ? undefined : `/agents/faces/${agent.slug}.png`,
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
