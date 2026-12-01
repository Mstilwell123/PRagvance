import Link from "next/link";
import AgentPortrait from "@/components/agents/AgentPortrait";
import KitCtaPlaceholder from "@/components/agents/KitCtaPlaceholder";
import OfferLadder from "@/components/agents/OfferLadder";
import {
  ALACARTE_NAV_LABEL,
  DRAFT_APPROVAL_LABEL,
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
            <div className="mt-4 flex flex-wrap gap-2">
              <p className="inline-flex rounded-full border border-[color:var(--line)] px-3 py-1 text-sm font-semibold text-[color:var(--gold-bright)]">
                {DRAFT_APPROVAL_LABEL}
              </p>
              {agent.status === "role-pending" ? (
                <p className="inline-flex rounded-full border border-[color:var(--line)] px-3 py-1 text-sm font-semibold text-[color:var(--gold-bright)]">
                  {statusLabel("role-pending")}
                </p>
              ) : null}
            </div>
          </div>
        </div>

        <section className="mt-12" aria-labelledby="about-heading">
          <h2 id="about-heading" className="text-2xl font-semibold text-[color:var(--text)]">
            About this kit
          </h2>
          <p className="mt-4 text-sm font-semibold text-[color:var(--gold-bright)]">{DRAFT_APPROVAL_LABEL}</p>
          <p className="mt-4 text-lg leading-relaxed text-[color:var(--text)]">{agent.summary}</p>
          {agent.outcomes && agent.outcomes.length > 0 ? (
            <ul className="mt-6 list-disc space-y-2 pl-5 text-[color:var(--text-muted)]">
              {agent.outcomes.map((item) => (
                <li key={item} className="leading-relaxed">
                  {item}
                </li>
              ))}
            </ul>
          ) : null}
          {agent.audience ? (
            <p className="mt-6 leading-relaxed text-[color:var(--text-muted)]">
              <span className="font-semibold text-[color:var(--text)]">Who it&apos;s for. </span>
              {agent.audience}
            </p>
          ) : null}
        </section>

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
