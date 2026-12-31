import Link from "next/link";
import AgentPortrait from "@/components/agents/AgentPortrait";
import KitCheckoutCta from "@/components/agents/KitCheckoutCta";
import KitDetailWave from "@/components/agents/KitDetailWave";
import OfferLadder from "@/components/agents/OfferLadder";
import {
  AGENTS,
  ALACARTE_NAV_LABEL,
  TIERS,
  agentCanonical,
  type Agent,
} from "@/lib/agents-a-la-carte";

const FEATURE_ICONS: Record<string, readonly string[]> = {
  "website-builder": [
    "M3 4h18v16H3z M3 9h18 M10 9v11 M6 6.5h1",
    "M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0 M15 15l6 6 M7 10h6 M10 7v6",
    "M7 6l-5 6 5 6 M17 6l5 6-5 6 M14 3l-4 18",
    "M12 2l9 4v5q0 7-9 11-9-4-9-11V6z M8 12l3 3 5-6",
  ],
  marketmind: [
    "M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0 M15 15l6 6 M7 10h6 M10 7v6",
    "M12 3v3 M12 18v3 M3 12h3 M18 12h3 M12 8a4 4 0 1 1 0 8 4 4 0 0 1 0-8z",
    "M7 3h7l5 5v13H7z M14 3v5h5 M10 13h6 M10 17h4",
    "M12 2l9 4v5q0 7-9 11-9-4-9-11V6z M8 12l3 3 5-6",
  ],
};

const buyClass =
  "inline-flex min-h-11 items-center justify-center rounded-full bg-[#d0a256] px-6 py-3 text-center text-sm font-bold text-[#08111d] transition hover:bg-[#e5b862]";

function HeroTitle({ title }: { title: string }) {
  if (title !== "MarketMind") return title;
  return (
    <>
      Market
      <wbr />
      Mind
    </>
  );
}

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

export default function KitHeroDetail({ agent }: { agent: Agent }) {
  const tier = TIERS[agent.tier];
  const icons = FEATURE_ICONS[agent.slug] ?? FEATURE_ICONS["website-builder"];
  const photo =
    agent.slug === "website-builder" ? "/agents/faces/website-builder-fade.png" : agent.photo;
  const breadcrumbs = {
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

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }}
      />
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
                photo={photo}
                cutout
              />
              <p className="wb-label">
                {agent.heroCategory ?? `${ALACARTE_NAV_LABEL} · ${tier.label}`}
              </p>
              <h1 className="wb-title">
                <HeroTitle title={agent.title} />
              </h1>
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
              <KitDetailWave />
            </header>

            <section id="features" className="wb-features" aria-label={`${agent.title} features`}>
              {(agent.featureCategories ?? []).map((category, index) => (
                <article key={category.title} className="wb-card">
                  <div className="wb-card-top" aria-hidden="true">
                    <FeatureIcon d={icons[index] ?? icons[0]} />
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
