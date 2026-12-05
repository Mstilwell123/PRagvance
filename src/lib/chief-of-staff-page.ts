import type { Metadata } from "next";
import { ALACARTE_INDEXABLE, ALACARTE_OG_IMAGE } from "@/lib/agents-a-la-carte";

/** Vague, buyer-facing copy for the Chief of Staff prototype. No operating detail. */
export const CHIEF_OF_STAFF_CANONICAL = "https://pragvance.ai/agents-a-la-carte/chief-of-staff";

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
      images: [{ url: ALACARTE_OG_IMAGE, width: 1280, height: 548, alt: "Pragvance" }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${CHIEF_OF_STAFF_TITLE} | Pragvance`,
      description: CHIEF_OF_STAFF_DESCRIPTION,
      images: [ALACARTE_OG_IMAGE],
    },
  };
}
