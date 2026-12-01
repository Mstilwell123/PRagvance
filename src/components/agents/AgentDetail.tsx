import Link from "next/link";
import AgentPortrait from "@/components/agents/AgentPortrait";
import KitCtaPlaceholder from "@/components/agents/KitCtaPlaceholder";
import OfferLadder from "@/components/agents/OfferLadder";
import {
  ALACARTE_NAV_LABEL,
  agentCanonical,
  statusLabel,
  type Agent,
} from "@/lib/agents-a-la-carte";

const btnGhost =
  "inline-flex min-h-11 items-center justify-center rounded-full border border-[color:var(--line)] px-6 py-3 text-sm font-semibold text-[color:var(--text)] transition hover:bg-[color:var(--bg-panel)]";

export default function AgentDetail({ agent }: { agent: Agent }) {
  const breadcrumbs = {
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
      { "@type": "ListItem", position: 3, name: agent.title, item: agentCanonical(agent.slug) },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />
      <article className="section-pad mx-auto max-w-3xl py-12 md:py-20">
        <Link
          href="/agents-a-la-carte"
          className="text-sm font-semibold text-[color:var(--electric-bright)] hover:underline"
        >
          Back to Agents a la Carte
        </Link>

        <div className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-start">
          <AgentPortrait slug={agent.slug} title={agent.title} size="detail" />
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[color:var(--gold-bright)]">
              Agents a la Carte
            </p>
            <h1 className="mt-2 text-3xl font-semibold text-[color:var(--text)] md:text-5xl">
              {agent.title}
            </h1>
            <p
              className={
                agent.status === "verified"
                  ? "mt-4 inline-flex rounded-full bg-[color:var(--gold)] px-3 py-1 text-sm font-semibold text-[#08111d]"
                  : "mt-4 inline-flex rounded-full border border-[color:var(--line)] px-3 py-1 text-sm font-semibold text-[color:var(--gold-bright)]"
              }
            >
              {statusLabel(agent.status)}
            </p>
          </div>
        </div>

        <section className="mt-12" aria-labelledby="about-heading">
          <h2 id="about-heading" className="text-2xl font-semibold text-[color:var(--text)]">
            About this kit
          </h2>
          {/* Held Nov 27 blurb, except VidBot / Bot Builder / News Curator special cases. */}
          <p className="mt-4 leading-relaxed text-[color:var(--text-muted)]">
            {agent.status !== "verified" ? (
              <span className="font-semibold text-[color:var(--text)]">Draft copy. </span>
            ) : null}
            {agent.summary}
          </p>
        </section>

        {agent.does ? (
          <section className="mt-10" aria-labelledby="what-heading">
            <h2 id="what-heading" className="text-2xl font-semibold text-[color:var(--text)]">
              What this agent does
            </h2>
            <p className="mt-4 leading-relaxed text-[color:var(--text-muted)]">
              {agent.status !== "verified" ? (
                <span className="font-semibold text-[color:var(--text)]">Draft copy. </span>
              ) : null}
              {agent.does}
            </p>
          </section>
        ) : null}

        {agent.weekOne ? (
          <section className="mt-10" aria-labelledby="week-heading">
            <h2 id="week-heading" className="text-2xl font-semibold text-[color:var(--text)]">
              Week-1 deliverable
            </h2>
            <p className="mt-4 leading-relaxed text-[color:var(--text-muted)]">
              {agent.status !== "verified" ? (
                <span className="font-semibold text-[color:var(--text)]">Draft copy. </span>
              ) : null}
              {agent.weekOne}
            </p>
          </section>
        ) : null}

        {agent.connectorNote ? (
          <section className="mt-10" aria-labelledby="accounts-heading">
            <h2 id="accounts-heading" className="text-2xl font-semibold text-[color:var(--text)]">
              Accounts and connectors
            </h2>
            <p className="mt-4 leading-relaxed text-[color:var(--text-muted)]">
              {agent.status !== "verified" ? (
                <span className="font-semibold text-[color:var(--text)]">Draft copy. </span>
              ) : null}
              {agent.connectorNote}
            </p>
          </section>
        ) : null}

        <div className="mt-10 flex flex-col gap-4">
          <KitCtaPlaceholder />
          <Link href="/agents-a-la-carte" className={btnGhost}>
            Back to all 20 kits
          </Link>
        </div>

        <div className="mt-16">
          <OfferLadder />
        </div>
      </article>
    </>
  );
}
