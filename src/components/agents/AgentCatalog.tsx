import Link from "next/link";
import AgentPortrait from "@/components/agents/AgentPortrait";
import { AGENTS, TIERS, TIER_ORDER, agentPath, statusLabel } from "@/lib/agents-a-la-carte";

export default function AgentCatalog() {
  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <h2 className="text-2xl font-semibold text-[color:var(--text)] md:text-4xl">The 20 agent kits</h2>
        <p className="text-sm text-[color:var(--text-muted)]">{AGENTS.length} agents, grouped by the job they do</p>
      </div>
      <p className="mt-4 max-w-3xl text-[color:var(--text-muted)]">
        Every kit will be a $99 one-time install on your own account. Checkout is not open. Each card
        leads with the result you get. Open a kit to see who it&apos;s for and how it steps up to
        Skool or Done-for-You.
      </p>
      {TIER_ORDER.map((tierKey) => {
        const agents = AGENTS.filter((agent) => agent.tier === tierKey);
        if (agents.length === 0) return null;
        const tier = TIERS[tierKey];
        const headingId = `tier-${tierKey}`;
        return (
          <section key={tierKey} className="mt-12" aria-labelledby={headingId}>
            <h3 id={headingId} className="text-xl font-semibold text-[color:var(--text)] md:text-2xl">
              {tier.label}
            </h3>
            <p className="mt-2 max-w-3xl text-sm text-[color:var(--text-muted)]">{tier.blurb}</p>
            <ul className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {agents.map((agent) => (
                <li key={agent.slug} id={agent.slug} className="min-w-0">
                  <Link
                    href={agentPath(agent.slug)}
                    className="panel flex h-full flex-col p-6 motion-safe:transition motion-safe:duration-200 hover:border-[color:var(--gold-bright)] focus-visible:border-[color:var(--gold-bright)]"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <AgentPortrait slug={agent.slug} title={agent.title} />
                      {agent.status === "role-pending" ? (
                        <span className="rounded-full border border-[color:var(--line)] px-2.5 py-1 text-[11px] font-semibold text-[color:var(--gold-bright)]">
                          {statusLabel("role-pending")}
                        </span>
                      ) : null}
                    </div>
                    <h4 className="mt-4 text-lg font-semibold text-[color:var(--text)]">{agent.title}</h4>
                    <p className="mt-3 text-sm leading-relaxed text-[color:var(--text-muted)]">{agent.summary}</p>
                    <span className="mt-auto inline-flex pt-4 text-sm font-semibold text-[color:var(--electric-bright)]">
                      View this agent
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
