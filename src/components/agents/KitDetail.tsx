import Link from "next/link";
import AgentPortrait from "@/components/agents/AgentPortrait";
import KitCheckoutCta from "@/components/agents/KitCheckoutCta";
import OfferLadder from "@/components/agents/OfferLadder";
import WebsiteBuilderWave from "@/components/agents/WebsiteBuilderWave";
import {
  AGENTS,
  ALACARTE_NAV_LABEL,
  TIERS,
  agentCanonical,
  agentSeoDescription,
  type Agent,
} from "@/lib/agents-a-la-carte";
import {
  CHIEF_OF_STAFF_CANONICAL,
  CHIEF_OF_STAFF_DESCRIPTION,
} from "@/lib/chief-of-staff-page";
import { SITE } from "@/lib/site";

/** Existing 24×24 stroke icons used on kit benefit cards. */
const ICONS = {
  layout: "M3 4h18v16H3z M3 9h18 M10 9v11 M6 6.5h1",
  search: "M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0 M15 15l6 6 M7 10h6 M10 7v6",
  target: "M12 3v3 M12 18v3 M3 12h3 M18 12h3 M12 8a4 4 0 1 1 0 8 4 4 0 0 1 0-8z",
  document: "M7 3h7l5 5v13H7z M14 3v5h5 M10 13h6 M10 17h4",
  code: "M7 6l-5 6 5 6 M17 6l5 6-5 6 M14 3l-4 18",
  shield: "M12 2l9 4v5q0 7-9 11-9-4-9-11V6z M8 12l3 3 5-6",
  calendar: "M5 6h14v14H5z M5 10h14 M8 4v4 M16 4v4 M8 14h3 M13 14h3",
  blocks: "M4 13h7v7H4z M13 13h7v7h-7z M8.5 4h7v7h-7z",
  browser: "M3 5h18v14H3z M3 9h18 M6.5 7h.1 M9.5 7h.1",
  pipeline: "M5 19V11 M10 19V13 M15 19V8 M20 19V12",
  chart: "M4 19h16 M6 16l4-5 3 2 6-8 M16 5h4v4",
  flow: "M3 4h6v5H3z M15 4h6v5h-6z M9 15h6v5H9z M6 9v3h6v3 M18 9v3h-6",
  compass: "M12 3a9 9 0 1 1 0 18 9 9 0 1 1 0-18 M12 7v2 M12 15v2 M7 12h2 M15 12h2 M9 15l6-6 1 4-4-1z",
  fork: "M7 20c3-6 3-9 0-14 M7 12h6c4 0 6 2 6 6 M7 5.5a1 1 0 1 0 0.1 0 M19 19.5a1 1 0 1 0 0.1 0",
  paper: "M7 3h8l5 5v13H7z M15 3v5h5 M10 13h7 M10 17h5",
  gavel: "M9 7l7 7 M7 9l7 7 M14 14l5 5 M6 20h12",
  checks: "M6 4h12v16H6z M9 9l1.5 1.5L14 7 M9 15l1.5 1.5L14 13",
  folders: "M3 8h6l2 2h10v10H3z M6 8V6h5l2 2",
  nodes: "M6 7a2 2 0 1 1 0.1 0 M18 6a2 2 0 1 1 0.1 0 M12 18a2 2 0 1 1 0.1 0 M8 8.5l3.2 8 M16.2 8.2 13.4 16.4 M8 7h8",
  clock: "M12 5a7 7 0 1 1 0 14 7 7 0 1 1 0-14 M12 9v3.5l2.5 1.5 M18.5 16.5a3 3 0 1 1 0.1 0 M18.5 15.2v1.6h1.4",
  bubbles: "M4 5h11v8H8l-3 3V5z M12 12h8v7h-3l-2 2v-2h-3z",
  pen: "M16 4l4 4-10 10H6v-4z M14 6l4 4",
  receipt: "M7 3h10v18l-1.7-1.2L13.6 21 12 19.8 10.4 21 8.7 19.8 7 21z M10 8h4 M10 12h4 M10 16h3",
  play: "M3 6h18v12H3z M10 9l6 3-6 3z",
  blueprint: "M4 4h16v16H4z M4 9h16 M4 14h16 M9 4v16 M14 4v16",
} as const;

type IconName = keyof typeof ICONS;

const KIT_FEATURE_ICONS: Record<string, readonly [IconName, IconName, IconName, IconName]> = {
  "website-builder": ["layout", "search", "code", "shield"],
  "app-builder": ["blocks", "code", "checks", "shield"],
  "chief-of-staff": ["flow", "checks", "calendar", "shield"],
  "research-desk": ["search", "paper", "compass", "checks"],
  "sales-manager": ["calendar", "checks", "paper", "chart"],
  "chief-revenue-officer": ["chart", "bubbles", "pipeline", "shield"],
  coo: ["flow", "checks", "compass", "clock"],
  "opportunity-analyst": ["compass", "search", "chart", "shield"],
  "product-judge": ["fork", "checks", "bubbles", "shield"],
  "board-admin": ["calendar", "paper", "checks", "folders"],
  taskmaster: ["checks", "clock", "calendar", "shield"],
  "filing-clerk": ["folders", "paper", "calendar", "search"],
  "work-tracker": ["nodes", "flow", "search", "shield"],
  vidbot: ["play", "search", "checks", "shield"],
  "social-bot": ["bubbles", "checks", "chart", "shield"],
  "content-marketer": ["pen", "play", "calendar", "shield"],
  subscript: ["receipt", "chart", "clock", "checks"],
  tiktokbot: ["play", "calendar", "chart", "shield"],
  "bot-builder": ["blueprint", "bubbles", "checks", "flow"],
  "news-curator": ["play", "layout", "pen", "shield"],
  "dashboard-builder": ["browser", "layout", "nodes", "shield"],
  "ai-audit-bot": ["search", "target", "document", "shield"],
};

const buyClass =
  "inline-flex min-h-11 items-center justify-center rounded-full bg-[#d0a256] px-6 py-3 text-center text-sm font-bold text-[#08111d] transition hover:bg-[#e5b862]";

function FeatureIcon({ d }: { d: string }) {
  return (
    <svg
      width="26"
      height="26"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={d} />
    </svg>
  );
}

/** Detail-page portraits with leftover cutout blocks and hair halos removed. Catalog cards keep the original photos. */
const FADE_PORTRAITS = new Set([
  "website-builder",
  "chief-of-staff",
  "app-builder",
  "research-desk",
  "chief-revenue-officer",
  "opportunity-analyst",
  "product-judge",
  "board-admin",
  "taskmaster",
  "filing-clerk",
  "work-tracker",
  "vidbot",
  "social-bot",
  "content-marketer",
  "subscript",
  "tiktokbot",
  "bot-builder",
  "news-curator",
  "sales-manager",
  "coo",
]);

function portraitSrc(agent: Agent): string | undefined {
  if (FADE_PORTRAITS.has(agent.slug)) return `/agents/faces/${agent.slug}-fade.png`;
  return agent.photo;
}

export default function KitDetail({ agent }: { agent: Agent }) {
  const tier = TIERS[agent.tier];
  const icons = KIT_FEATURE_ICONS[agent.slug] ?? (["layout", "search", "code", "shield"] as const);
  const isChiefOfStaff = agent.slug === "chief-of-staff";
  const breadcrumbs = isChiefOfStaff
    ? {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.pragvance.ai/" },
          {
            "@type": "ListItem",
            position: 2,
            name: ALACARTE_NAV_LABEL,
            item: "https://www.pragvance.ai/agents-a-la-carte",
          },
          { "@type": "ListItem", position: 3, name: "Chief of Staff", item: CHIEF_OF_STAFF_CANONICAL },
        ],
      }
    : {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://www.pragvance.ai/",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: ALACARTE_NAV_LABEL,
            item: "https://www.pragvance.ai/agents-a-la-carte",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: agent.title,
            item: agentCanonical(agent.slug),
          },
        ],
      };
  const service = isChiefOfStaff
    ? {
        "@context": "https://schema.org",
        "@type": "Service",
        name: "Chief of Staff",
        serviceType: "AI agent kit",
        description: CHIEF_OF_STAFF_DESCRIPTION,
        url: CHIEF_OF_STAFF_CANONICAL,
        provider: {
          "@type": "Organization",
          name: SITE.name,
          url: "https://www.pragvance.ai",
        },
        offers: {
          "@type": "Offer",
          price: "99",
          priceCurrency: "USD",
          availability: "https://schema.org/InStock",
          url: CHIEF_OF_STAFF_CANONICAL,
        },
      }
    : null;
  const pageLd =
    agent.slug === "ai-audit-bot"
      ? {
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: agent.title,
          description: agentSeoDescription(agent),
          url: agentCanonical(agent.slug),
        }
      : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }}
      />
      {service ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(service) }}
        />
      ) : null}
      {pageLd ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(pageLd) }}
        />
      ) : null}
      <article className="wb-page">
        <div className="wb-shell">
          <Link href="/agents-a-la-carte" className="wb-back">
            Back to Agents a la Carte
          </Link>

          <div className="wb-signal">
            <header className="wb-hero">
              <AgentPortrait
                slug={agent.slug}
                title={agent.title}
                size="detail"
                photo={portraitSrc(agent)}
                cutout
              />
              <p className="wb-label">
                {agent.heroCategory ?? `${ALACARTE_NAV_LABEL} · ${tier.label}`}
              </p>
              <h1 className="wb-title">{agent.title}</h1>
              <p className="wb-summary">{agent.summary}</p>
              <div className="wb-actions">
                <KitCheckoutCta
                  agentSlug={agent.slug}
                  agentName={agent.title}
                  className={buyClass}
                />
                <a href="#features" className="wb-explore">
                  Explore the kit ↓
                </a>
              </div>
              <p className="wb-terms">One-time purchase · Requires your own Grok Bot account</p>
              <WebsiteBuilderWave />
            </header>

            <section id="features" className="wb-features" aria-label={`${agent.title} features`}>
              {(agent.featureCategories ?? []).map((category, index) => (
                <article key={category.title} className="wb-card">
                  <div className="wb-card-top" aria-hidden="true">
                    <FeatureIcon d={ICONS[icons[index] ?? "layout"]} />
                    <span>{String(index + 1).padStart(2, "0")}</span>
                  </div>
                  <h2>{category.title}</h2>
                  <ul>
                    {category.items.map((item) => (
                      <li key={item.title}>
                        <strong>{item.title}:</strong> {item.body}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </section>

            {agent.note ? <p className="wb-note">{agent.note}</p> : null}
            <a href="#offer-ladder" className="wb-jump">
              {agent.offerPathCta ?? "See your path from one kit to a full AI department"} ↓
            </a>
          </div>

          <div className="wb-return">
            <Link href="/agents-a-la-carte" className="wb-return-link">
              Back to all {AGENTS.length} kits
            </Link>
          </div>

          <div id="offer-ladder" className="wb-ladder">
            <OfferLadder agent={agent} />
          </div>
        </div>
      </article>
    </>
  );
}
