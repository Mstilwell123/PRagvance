import Link from "next/link";
import AgentPortrait from "@/components/agents/AgentPortrait";
import {
  AGENTS,
  DRAFT_APPROVAL_LABEL,
  agentPath,
  statusLabel,
  type Agent,
} from "@/lib/agents-a-la-carte";

function Badges({ agent }: { agent: Agent }) {
  return (
    <span className="flex shrink-0 flex-col items-end gap-1">
      <span className="max-w-[11rem] rounded-full border border-[color:var(--line)] px-2.5 py-1 text-center text-[11px] font-semibold leading-tight text-[color:var(--gold-bright)]">
        {DRAFT_APPROVAL_LABEL}
      </span>
      {agent.status === "role-pending" ? (
        <span className="rounded-full border border-[color:var(--line)] px-2.5 py-1 text-[11px] font-semibold text-[color:var(--gold-bright)]">
          {statusLabel("role-pending")}
        </span>
      ) : null}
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
        Every kit will be a $99 one-time install on your own account. Checkout is not open. Card copy
        is Draft copy, pending Mark&apos;s approval. Public summaries lead with the result the buyer
        gets. Social Bot, Content Marketer, Subscript, and TikTokBot are shown the same way as the
        other draft cards.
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
                <Badges agent={agent} />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-[color:var(--text)]">{agent.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-[color:var(--text-muted)]">{agent.summary}</p>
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
