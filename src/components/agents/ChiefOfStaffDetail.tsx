import Link from "next/link";
import AgentPortrait from "@/components/agents/AgentPortrait";
import ChiefOfStaffSelect from "@/components/agents/ChiefOfStaffSelect";
import OfferLadder from "@/components/agents/OfferLadder";
import {
  AGENTS,
  ALACARTE_NAV_LABEL,
  ALACARTE_PATH,
  type AgentTier,
  agentBySlug,
  agentPath,
} from "@/lib/agents-a-la-carte";
import {
  CHIEF_OF_STAFF_AUDIENCE,
  CHIEF_OF_STAFF_CANONICAL,
  CHIEF_OF_STAFF_COORDINATION,
  CHIEF_OF_STAFF_DESCRIPTION,
  CHIEF_OF_STAFF_EXAMPLES,
} from "@/lib/chief-of-staff-page";
import { SITE } from "@/lib/site";

const GROUP_ORDER: readonly { tier: AgentTier; label: string }[] = [
  { tier: "builder", label: "Builders" },
  { tier: "coordination", label: "Coordination" },
  { tier: "growth", label: "Growth" },
  { tier: "specialist", label: "Specialists" },
];

function suiteGroups() {
  return GROUP_ORDER.map((group) => ({
    label: group.label,
    agents: AGENTS.filter(
      (agent) => agent.tier === group.tier && agent.slug !== "chief-of-staff" && agent.slug !== "news-curator",
    ),
  }));
}

export default function ChiefOfStaffDetail() {
  const agent = agentBySlug("chief-of-staff");
  const groups = suiteGroups();
  const service = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Chief of Staff",
    serviceType: "AI agent kit",
    description: CHIEF_OF_STAFF_DESCRIPTION,
    url: CHIEF_OF_STAFF_CANONICAL,
    provider: {
      "@type": "Organization",
      name: SITE.name,
      url: "https://pragvance.ai",
    },
    offers: {
      "@type": "Offer",
      price: "99",
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      url: CHIEF_OF_STAFF_CANONICAL,
    },
  };
  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://pragvance.ai/" },
      { "@type": "ListItem", position: 2, name: ALACARTE_NAV_LABEL, item: "https://pragvance.ai/agents-a-la-carte" },
      { "@type": "ListItem", position: 3, name: "Chief of Staff", item: CHIEF_OF_STAFF_CANONICAL },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(service) }} />

      <article>
        <header className="relative overflow-hidden border-b border-[color:var(--line)] bg-[color:var(--bg-space)]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-56"
            style={{
              background:
                "radial-gradient(ellipse at 50% -10%, rgba(208,162,86,0.2), transparent 58%), radial-gradient(ellipse at 100% 0%, rgba(9,155,228,0.16), transparent 42%)",
            }}
          />
          <div className="section-pad relative mx-auto max-w-3xl py-8 md:py-12">
            <nav aria-label="Breadcrumb" className="text-sm text-[color:var(--text-muted)]">
              <Link href="/" className="hover:text-[color:var(--electric-bright)]">
                Home
              </Link>
              <span aria-hidden="true"> / </span>
              <Link href={ALACARTE_PATH} className="hover:text-[color:var(--electric-bright)]">
                {ALACARTE_NAV_LABEL}
              </Link>
            </nav>

            <div className="mt-5 flex items-center gap-4">
              <AgentPortrait slug="chief-of-staff" title="Chief of Staff" size="mark" photo={agent?.photo} />
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-[color:var(--gold-bright)]">
                  {ALACARTE_NAV_LABEL}
                </p>
                <h1 className="mt-1 text-4xl font-semibold tracking-tight text-[color:var(--text)] md:text-5xl">
                  Chief of Staff
                </h1>
              </div>
            </div>

            <p className="mt-5 max-w-2xl text-xl font-semibold leading-snug text-[color:var(--text)] md:text-2xl">
              {agent?.summary}
            </p>

            <ChiefOfStaffSelect />
          </div>
        </header>

        <div className="section-pad mx-auto max-w-6xl py-12 md:py-16">
          <section id="what-you-get" className="scroll-mt-24" aria-label="Chief of Staff features">
            <div className="grid gap-4 md:grid-cols-2">
              {agent?.featureCategories?.map((category, index) => (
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
            </div>
            {agent?.note ? (
              <p className="mt-6 rounded-xl border border-[color:var(--line)] px-4 py-3 text-sm leading-relaxed text-[color:var(--text-muted)]">
                {agent.note}
              </p>
            ) : null}
          </section>

          <hr className="my-14 h-px max-w-3xl border-0 bg-[color:var(--gold)]" />

          <section className="max-w-3xl" aria-labelledby="sound-familiar-heading">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[color:var(--gold-bright)]">
              Real-life scenarios
            </p>
            <h2 id="sound-familiar-heading" className="mt-3 text-2xl font-semibold text-[color:var(--text)] md:text-3xl">
              Sound familiar?
            </h2>
            <ul className="mt-6 space-y-5">
              {CHIEF_OF_STAFF_EXAMPLES.map((example) => (
                <li key={example.prompt} className="text-lg leading-relaxed text-[color:var(--text)]">
                  <p>{example.prompt}</p>
                  {example.answer ? (
                    <p className="mt-1 font-semibold text-[color:var(--gold-bright)]">{example.answer}</p>
                  ) : null}
                </li>
              ))}
            </ul>
          </section>

          <p className="mt-10 max-w-3xl text-lg leading-relaxed text-[color:var(--text-muted)]">
            <span className="font-semibold text-[color:var(--text)]">Who it&apos;s for:</span> {CHIEF_OF_STAFF_AUDIENCE}
          </p>

          <section className="mt-16" aria-labelledby="suite-heading">
            <h2 id="suite-heading" className="text-2xl font-semibold text-[color:var(--text)] md:text-3xl">
              You, Chief of Staff, and the other kits
            </h2>
            <div className="mx-auto mt-8 flex w-full flex-col items-center">
              <p className="rounded-full border border-[color:var(--line)] bg-[color:var(--bg-elevated)] px-5 py-2 text-sm font-semibold text-[color:var(--text)]">
                You
              </p>
              <span aria-hidden="true" className="h-8 w-px bg-[color:var(--gold)]" />
              <p className="gold-glow rounded-2xl border border-[color:var(--gold)] bg-[color:var(--bg-panel)] px-6 py-3 text-lg font-semibold text-[color:var(--gold-bright)]">
                Chief of Staff
              </p>
              <span aria-hidden="true" className="h-8 w-px bg-[color:var(--gold)]" />
              <span aria-hidden="true" className="hidden h-px w-full bg-[color:var(--gold)] opacity-70 md:block" />
              <ul className="grid w-full gap-4 self-stretch md:grid-cols-2 xl:grid-cols-4">
                {groups.map((group) => (
                  <li key={group.label} className="panel min-w-0 border-t-2 border-t-[color:var(--gold)] p-4">
                    <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[color:var(--gold-bright)]">
                      {group.label}
                    </h3>
                    <ul className="mt-3 space-y-2">
                      {group.agents.map((kit) => (
                        <li key={kit.slug}>
                          <Link
                            href={agentPath(kit.slug)}
                            className="text-sm font-semibold text-[color:var(--electric-bright)] underline-offset-4 hover:underline"
                          >
                            {kit.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ul>
            </div>
            <p className="mx-auto mt-6 max-w-2xl text-center text-lg leading-relaxed text-[color:var(--text)]">
              {CHIEF_OF_STAFF_COORDINATION}
            </p>
          </section>
        </div>

        <section id="offer-ladder" className="scroll-mt-24 border-t border-[color:var(--line)] bg-[color:var(--bg-space)]">
          <div className="section-pad mx-auto max-w-6xl py-16 md:py-20">
            {agent ? <OfferLadder agent={agent} /> : null}
          </div>
        </section>

        <div className="section-pad mx-auto max-w-6xl py-10">
          <Link
            href={ALACARTE_PATH}
            className="inline-flex min-h-11 items-center justify-center rounded-full border border-[color:var(--line)] px-6 py-3 text-sm font-semibold text-[color:var(--text)] transition hover:bg-[color:var(--bg-panel)]"
          >
            Back to all {AGENTS.length} kits
          </Link>
        </div>
      </article>
    </>
  );
}
