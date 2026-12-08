import type { Metadata } from "next";
import { ALACARTE_INDEXABLE, ALACARTE_OG_IMAGE } from "@/lib/agents-a-la-carte";
import { SITE } from "@/lib/site";

/** Vague, buyer-facing copy for the Chief of Staff prototype. No operating detail. */
export const CHIEF_OF_STAFF_CANONICAL = `${SITE.url}/agents-a-la-carte/chief-of-staff`;

export const CHIEF_OF_STAFF_TITLE = "Chief of Staff AI agent kit";

export const CHIEF_OF_STAFF_DESCRIPTION =
  "Chief of Staff: Get your time back from managing your AI team. You make the decisions; it keeps the work moving. $99 one-time install. Checkout isn't open yet.";

export const CHIEF_OF_STAFF_PROMISE =
  "Get your time back from managing your AI team. You make the decisions; it keeps the work moving.";

export const CHIEF_OF_STAFF_CAPABILITIES = [
  "Keeps your AI team pointed at the same goals",
  "Brings you what needs your decision",
  "Keeps work moving between agents",
  "You stay in control",
] as const;

/** One object per line. Drop a scenario by deleting that object. */
export type ChiefOfStaffExample = {
  prompt: string;
  answer?: string;
};

export const CHIEF_OF_STAFF_EXAMPLES: readonly ChiefOfStaffExample[] = [
  {
    prompt: "Have you ever forgotten which AI agent you assigned to a job?",
    answer: "Your chief of staff never forgets. He'll redirect you to the right agent.",
  },
  {
    prompt:
      "I really like when my chief of staff gives me an update at the end of the day, and in the morning I get a briefing of what is on my to-do list.",
  },
  { prompt: "Your chief of staff remembers and sees it all." },
  { prompt: "What's done today? What's still waiting on you?" },
  { prompt: "Tired of keeping every AI on the same page?" },
];

export const CHIEF_OF_STAFF_AUDIENCE =
  "Founders and operators running three or more AI agents who spend too much time managing them.";

export const CHIEF_OF_STAFF_COORDINATION =
  "He keeps your other agents working together, so you only step in where it matters.";

export function chiefOfStaffMetadata(): Metadata {
  return {
    title: CHIEF_OF_STAFF_TITLE,
    description: CHIEF_OF_STAFF_DESCRIPTION,
    robots: { index: ALACARTE_INDEXABLE, follow: ALACARTE_INDEXABLE },
    alternates: { canonical: CHIEF_OF_STAFF_CANONICAL },
    openGraph: {
      title: `${CHIEF_OF_STAFF_TITLE} | Pragvance`,
      description: CHIEF_OF_STAFF_DESCRIPTION,
      url: CHIEF_OF_STAFF_CANONICAL,
      type: "website",
      siteName: SITE.name,
      images: [{ url: ALACARTE_OG_IMAGE, width: 1200, height: 630, alt: `${SITE.name} — ${SITE.tagline}` }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${CHIEF_OF_STAFF_TITLE} | Pragvance`,
      description: CHIEF_OF_STAFF_DESCRIPTION,
      images: [ALACARTE_OG_IMAGE],
    },
  };
}
