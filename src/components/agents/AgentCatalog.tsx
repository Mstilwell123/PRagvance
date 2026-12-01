import Link from "next/link";
import AgentPortrait from "@/components/agents/AgentPortrait";
import { AGENTS, agentPath, statusLabel, type Agent } from "@/lib/agents-a-la-carte";

function Badge({ agent }: { agent: Agent }) {
  const draft = agent.status !== "verified";
  return (
    <span
      className={
        draft
          ? "shrink-0 rounded-full border border-[color:var(--line)] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-[color:var(--gold-bright)]"
          : "shrink-0 rounded-full bg-[color:var(--gold)] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-[#08111d]"
      }
    >
      {statusLabel(agent.status)}
    </span>
  );
}

export default function AgentCatalog() {
  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <h2 className="text-2xl font-semibold text-[color:var(--text)] md:text-4xl">The 20 agent kits</h2>
        <p className="text-sm text-[color:var(--text-muted)]">{AGENTS.length} agents, shown as one set</p>
      </div>
      <p className="mt-4 max-w-3xl text-[color:var(--text-muted)]">
        Every kit will be a $99 one-time install on your own account. Checkout is not open. Existing
        Nov 27 blurbs are held on the cards and labeled Draft copy until Bot Builder&apos;s rewrites
        come back. App Builder keeps its existing verified blurb. Social Bot, Content Marketer,
        Subscript, and TikTokBot are in that rewrite batch, shown the same way as the other draft rewrites.
      </p>
      <ul className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {AGENTS.map((agent) => (
          <li key={agent.slug} id={agent.slug} className="min-w-0">
            <Link
              href={agentPath(agent.slug)}
              className="panel flex h-full flex-col p-6 motion-safe:transition motion-safe:duration-200 hover:border-[color:var(--gold-bright)] focus-visible:border-[color:var(--gold-bright)]"
            >
              <div className="flex items-start justify-between gap-3">
                <AgentPortrait slug={agent.slug} title={agent.title} />
                <Badge agent={agent} />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-[color:var(--text)]">{agent.title}</h3>
              {/* Draft copy: do not treat as approved public product text, except the App Builder status line. */}
              <p className="mt-3 text-sm leading-relaxed text-[color:var(--text-muted)]">
                {agent.status !== "verified" ? (
                  <span className="font-semibold text-[color:var(--text)]">Draft copy. </span>
                ) : null}
                {agent.summary}
              </p>
              <span className="mt-4 inline-flex text-sm font-semibold text-[color:var(--electric-bright)]">
                View this agent
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
