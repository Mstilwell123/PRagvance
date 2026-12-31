import Link from "next/link";
import AgentPortrait from "@/components/agents/AgentPortrait";
import KitCheckoutCta from "@/components/agents/KitCheckoutCta";
import OfferLadder from "@/components/agents/OfferLadder";
import {
  AGENTS,
  ALACARTE_NAV_LABEL,
  TIERS,
  agentCanonical,
  type Agent,
} from "@/lib/agents-a-la-carte";

const btnGhost =
  "inline-flex min-h-11 items-center justify-center rounded-full border border-[color:var(--line)] px-6 py-3 text-sm font-semibold text-[color:var(--text)] transition hover:bg-[color:var(--bg-panel)]";

export default function AgentDetail({ agent }: { agent: Agent }) {
  const tier = TIERS[agent.tier];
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
      <article className="section-pad mx-auto max-w-5xl py-12 md:py-20">
        <Link
          href="/agents-a-la-carte"
          className="inline-flex min-h-11 items-center text-sm font-semibold text-[color:var(--electric-bright)] hover:underline"
        >
          Back to Agents a la Carte
        </Link>

        <div className={agent.featureCategories?.length ? "max-w-5xl" : "max-w-3xl"}>
          <header className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-start">
            <AgentPortrait slug={agent.slug} title={agent.title} size="detail" photo={agent.photo} />
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-[color:var(--gold-bright)]">
                {ALACARTE_NAV_LABEL} · {tier.label}
              </p>
              <h1 className="mt-2 text-3xl font-semibold text-[color:var(--text)] md:text-5xl">
                {agent.title}
              </h1>
              {agent.featureCategories?.length || agent.cardDescription ? (
                <p className="mt-3 text-base font-medium leading-relaxed text-[color:var(--text-muted)] md:text-lg">
                  {agent.summary}
                </p>
              ) : null}
            </div>
          </header>

          {agent.featureCategories?.length ? null : (
            <>
              <p className="mt-10 text-xl font-semibold leading-relaxed text-[color:var(--text)] md:text-2xl">
                {agent.cardDescription ?? agent.summary}
              </p>
              {agent.audience ? (
                <p className="mt-4 leading-relaxed text-[color:var(--text-muted)]">
                  <span className="font-semibold text-[color:var(--text)]">
                    Who it&apos;s for:
                  </span>{" "}
                  {agent.audience}
                </p>
              ) : null}
            </>
          )}
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-start">
            <KitCheckoutCta agentSlug={agent.slug} agentName={agent.title} />
            <a href="#offer-ladder" className={btnGhost}>
              {agent.offerPathCta ?? "See your path from one kit to a full AI department"}
            </a>
          </div>

          {agent.featureCategories?.length ? (
            <section className="mt-10 grid gap-4 md:grid-cols-2" aria-label={`${agent.title} features`}>
              {agent.featureCategories.map((category, index) => (
                <article
                  key={category.title}
                  className="panel flex flex-col border-[color:var(--line)] p-5 md:p-6"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[color:var(--electric-bright)]">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h2 className="mt-2 text-lg font-semibold text-[color:var(--gold-bright)] md:text-xl">
                    {category.title}
                  </h2>
                  <ul className="mt-4 space-y-3">
                    {category.items.map((item) => (
                      <li
                        key={item.title}
                        className="flex gap-3 text-sm leading-relaxed text-[color:var(--text-muted)] md:text-[15px]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[color:var(--gold)]"
                        />
                        <span>
                          <span className="font-semibold text-[color:var(--text)]">{item.title}:</span>{" "}
                          {item.body}
                        </span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </section>
          ) : (agent.outcomeDetails && agent.outcomeDetails.length > 0) ||
            (agent.outcomes && agent.outcomes.length > 0) ? (
            <section className="mt-14" aria-labelledby="outcomes-heading">
              <h2
                id="outcomes-heading"
                className="text-2xl font-semibold text-[color:var(--text)]"
              >
                {agent.outcomesHeading ?? "What you get"}
              </h2>
              <ul className="mt-6 space-y-3">
                {agent.outcomeDetails && agent.outcomeDetails.length > 0
                  ? agent.outcomeDetails.map((item) => (
                      <li
                        key={item.title}
                        className="flex gap-3 leading-relaxed text-[color:var(--text-muted)]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[color:var(--gold)]"
                        />
                        <span>
                          <span className="font-semibold text-[color:var(--text)]">
                            {item.title}:
                          </span>{" "}
                          {item.body}
                        </span>
                      </li>
                    ))
                  : agent.outcomes?.map((item) => (
                      <li
                        key={item}
                        className="flex gap-3 leading-relaxed text-[color:var(--text-muted)]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[color:var(--gold)]"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
              </ul>
            </section>
          ) : null}
          {agent.note ? (
            <p className="mt-6 rounded-xl border border-[color:var(--line)] px-4 py-3 text-sm leading-relaxed text-[color:var(--text-muted)]">
              {agent.note}
            </p>
          ) : null}
        </div>

        <div className="mt-12">
          <Link href="/agents-a-la-carte" className={btnGhost}>
            Back to all {AGENTS.length} kits
          </Link>
        </div>

        <div id="offer-ladder" className="mt-16 scroll-mt-24">
          <OfferLadder agent={agent} />
        </div>
      </article>
    </>
  );
}
