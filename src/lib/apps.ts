import { AI_INTELLECTUAL_CAPITAL_URL } from "./site";

export type ShowcaseApp = {
  name: string;
  url: string;
  /** Path under /public, or null to show an initial tile. */
  logo: string | null;
  /** Still image used when the logo is an animation and motion is reduced. */
  still?: string;
  /** One line taken from the app's own site or README. */
  description: string;
  /** Small label drawn on the card, such as Saas. */
  tag?: string;
  /** Keep the name in the card for assistive tech and SEO, but do not show it. */
  hideName?: boolean;
  /** The card stays one link. Do not paint the visible Start Here label. */
  hideCta?: boolean;
};

/** Business-to-business cards, in display order. */
export const B2B_APPS: ShowcaseApp[] = [
  {
    name: "MinutesIntel.ai",
    url: "https://www.minutesintel.ai/",
    logo: "/brand/minutesintel/minutesintel-mark.png",
    description:
      "Privacy-first, on-device meeting recording and AI-generated board-quality minutes for CEOs and business consultants.",
  },
  {
    name: "ShowPiece.Pro",
    url: "https://showpiece.pro/",
    logo: "/apps/showpiece.png",
    description: "Turn contractor project photos and clips into branded, narrated videos.",
  },
  {
    name: "AI Intellectual Capital",
    url: AI_INTELLECTUAL_CAPITAL_URL,
    logo: "/apps/ai-intellectual-capital.png",
    description: "Training and certification for working with Grok Bot.",
  },
  {
    name: "App N Saas Builder",
    url: "https://www.appnsaasbuilder.com/",
    logo: "/apps/appnsaasbuilder.png",
    description: "Know how close your app is to shipping.",
  },
];

/** Display order. Four compact cards, left to right. */
export const B2C_APPS: ShowcaseApp[] = [
  {
    name: "AI Spin Up",
    url: "https://aispinup.io",
    logo: "/logos/aispinup-logo.webp",
    still: "/logos/aispinup-logo.png",
    description: "AI agents that support your team, not replace it.",
  },
  {
    name: "My Briefing",
    url: "https://mybriefing.us/",
    logo: "/apps/mybriefing.png",
    description: "My Briefing turns one spoken thought into an organized day.",
  },
  {
    name: "VoiceTalk.app",
    url: "https://voicetalk.app/",
    logo: "/apps/voicetalk.png",
    description: "Speak your language. Hear theirs.",
  },
  {
    name: "ID-Clare",
    url: "https://id-clare.vercel.app/",
    logo: "/apps/id-clare.png",
    description: "Know who you are in Christ.",
    hideName: true,
    hideCta: true,
  },
];

/** Public /apps cards: B2B, then B2C. */
export const APPS: ShowcaseApp[] = [...B2B_APPS, ...B2C_APPS];
