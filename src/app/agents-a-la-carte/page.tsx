import type { Metadata } from "next";
import AgentCatalog from "@/components/agents/AgentCatalog";
import KitCtaPlaceholder from "@/components/agents/KitCtaPlaceholder";
import OfferLadder from "@/components/agents/OfferLadder";
import {
  AGENTS,
  ALACARTE_CANONICAL,
  ALACARTE_HEADLINE,
  ALACARTE_INDEXABLE,
  ALACARTE_NAV_LABEL,
  ALACARTE_OG_IMAGE,
  DRAFT_APPROVAL_LABEL,
  KIT_PRICE,
  agentCanonical,
} from "@/lib/agents-a-la-carte";
import { SITE } from "@/lib/site";

const TITLE = ALACARTE_NAV_LABEL;
const DESCRIPTION =
  "Pick a $99 one-time Grok Bot agent kit from Pragvance. The $99 becomes a 30-day credit toward AI Workforce on Skool or toward Done-for-You. Draft preview, pending Mark's approval — kit checkout is not open.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  robots: { index: ALACARTE_INDEXABLE, follow: ALACARTE_INDEXABLE },
  alternates: { canonical: ALACARTE_CANONICAL },
  openGraph: {
    title: `${TITLE} | Pragvance`,
    description: DESCRIPTION,
    url: ALACARTE_CANONICAL,
    type: "website",
    images: [{ url: ALACARTE_OG_IMAGE, width: 1280, height: 548, alt: "Pragvance" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${TITLE} | Pragvance`,
    description: DESCRIPTION,
    images: [ALACARTE_OG_IMAGE],
  },
};

const btnGhost =
  "inline-flex min-h-11 items-center justify-center rounded-full border border-[color:var(--line)] px-6 py-3 text-sm font-semibold text-[color:var(--text)] transition hover:bg-[color:var(--bg-panel)]";

export default function AgentsALaCartePage() {
  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "À la carte agent kits",
    numberOfItems: AGENTS.length,
    itemListElement: AGENTS.map((agent, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: agent.title,
      description:
        `${DRAFT_APPROVAL_LABEL}. ${agent.summary}`,
      url: agentCanonical(agent.slug),
    })),
  };

  const kitProduct = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: "À la carte agent kit",
    description: DESCRIPTION,
    brand: { "@type": "Brand", name: SITE.name },
    url: ALACARTE_CANONICAL,
    offers: {
      "@type": "Offer",
      name: "One-time à la carte agent kit",
      price: "99",
      priceCurrency: "USD",
      availability: "https://schema.org/PreOrder",
      url: ALACARTE_CANONICAL,
      description:
        "$99 one-time kit. The $99 becomes a 30-day credit toward AI Workforce on Skool or toward Done-for-You. Checkout is not open.",
    },
  };

  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.pragvance.ai/" },
      { "@type": "ListItem", position: 2, name: ALACARTE_NAV_LABEL, item: ALACARTE_CANONICAL },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemList) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(kitProduct) }} />

      <div className="border-b border-[color:var(--line)] bg-[color:var(--bg-space)]">
        <p className="section-pad mx-auto max-w-6xl py-3 text-sm text-[color:var(--text)]">
          <span className="font-semibold text-[color:var(--gold-bright)]">Draft preview.</span> This
          page is not published. Kit checkout is not open. All agent copy is Draft copy, pending
          Mark&apos;s approval. Eighteen kits have public summaries. App Builder still uses its
          earlier verified blurb, because it has no public summary in this set. News Curator remains
          a role to be decided.
        </p>
      </div>

      <section className="section-pad mx-auto max-w-6xl py-12 md:py-20">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-[color:var(--gold-bright)]">
          {ALACARTE_NAV_LABEL}
        </p>
        <h1 className="mt-3 max-w-4xl text-3xl font-semibold leading-tight text-[color:var(--text)] md:text-5xl">
          {ALACARTE_HEADLINE}
        </h1>
        <p className="mt-4 max-w-3xl text-[color:var(--text-muted)] md:text-lg">
          Each kit is a one-time {KIT_PRICE.amount} Grok Bot agent you install on your own account.{" "}
          {KIT_PRICE.credit} {SITE.tagline}
        </p>
        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-start">
          <KitCtaPlaceholder />
          <a href="#offer-ladder" className={btnGhost}>
            See the offer ladder
          </a>
        </div>
      </section>

      <section
        id="offer-ladder"
        className="border-y border-[color:var(--line)] bg-[color:var(--bg-space)]"
      >
        <div className="section-pad mx-auto max-w-6xl scroll-mt-24 py-16 md:py-20">
          <OfferLadder />
        </div>
      </section>

      <section id="kits" className="section-pad mx-auto max-w-6xl scroll-mt-24 py-16 md:py-20">
        <AgentCatalog />
      </section>
    </>
  );
}
