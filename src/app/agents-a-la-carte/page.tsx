import type { Metadata } from "next";
import AgentCatalog from "@/components/agents/AgentCatalog";
import OfferLadder from "@/components/agents/OfferLadder";
import {
  AGENTS,
  ALACARTE_CANONICAL,
  ALACARTE_HEADLINE,
  ALACARTE_INDEXABLE,
  ALACARTE_NAV_LABEL,
  ALACARTE_OG_IMAGE,
  agentCanonical,
} from "@/lib/agents-a-la-carte";
import { SITE } from "@/lib/site";

const TITLE = ALACARTE_NAV_LABEL;
const DESCRIPTION =
  "Pick a $99 one-time Grok Bot agent kit from Pragvance. The $99 becomes a 30-day credit toward AI Workforce by Pragvance on Skool or toward Done-for-You. Draft preview — not published.";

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
      description: agent.summary,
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
        "$99 one-time kit. The $99 becomes a 30-day credit toward AI Workforce by Pragvance on Skool or toward Done-for-You.",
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
        <p className="section-pad mx-auto max-w-6xl whitespace-nowrap py-3 text-sm text-[color:var(--text)]">
          <span className="font-semibold text-[color:var(--gold-bright)]">Draft preview</span>
          {" — not published."}
        </p>
      </div>

      <section className="section-pad mx-auto max-w-6xl pb-16">
        <div data-hero-block="" className="pt-12" style={{ paddingBottom: 48 }}>
        <h1 className="flex flex-col items-start gap-1 md:flex-row md:flex-wrap md:items-baseline md:gap-x-4">
          <span className="text-[30px] font-semibold leading-none text-[color:var(--text)] md:text-[40px]">
            Agents à la Carte
          </span>
          <span className="text-[22px] font-medium leading-snug text-[color:var(--text-muted)] md:text-2xl">
            {ALACARTE_HEADLINE}
          </span>
        </h1>
        <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-[color:var(--text-muted)] md:text-base">
          Each kit is a one-time $99 Grok Bot agent you install on your own account. The $99 also becomes a
          30-day credit toward AI Workforce by Pragvance or Done-for-You.
        </p>
        <div className="mt-4 flex flex-col items-start gap-2 sm:flex-row sm:flex-wrap sm:items-center">
          <a
            href="#kits"
            className="inline-flex min-h-11 w-fit items-center justify-center rounded-full bg-[color:var(--gold)] px-6 py-3 text-center text-sm font-semibold text-[#08111d] opacity-70"
          >
            Get the $99 kit
          </a>
          <a
            href="#offer-ladder"
            className="inline-flex w-fit items-center text-sm font-semibold text-[color:var(--electric-bright)] underline-offset-4 hover:underline sm:min-h-10 sm:rounded-full sm:border sm:border-[color:var(--line)] sm:px-4 sm:text-[color:var(--text)] sm:no-underline"
          >
            See your path from one kit to a full AI department
          </a>
        </div>
        </div>
        <div id="kits" className="-mt-4 scroll-mt-24">
          <AgentCatalog />
        </div>
      </section>

      <section
        id="offer-ladder"
        className="border-y border-[color:var(--line)] bg-[color:var(--bg-space)]"
      >
        <div className="section-pad mx-auto max-w-6xl scroll-mt-24 py-16 md:py-20">
          <OfferLadder
            kitNote={false}
            kitLabel="Get the $99 kit"
            setupNote="A single price has not been set yet."
          />
        </div>
      </section>

    </>
  );
}
