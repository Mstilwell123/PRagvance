"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import AgentPortrait from "@/components/agents/AgentPortrait";
import {
  KIT_PRICE,
  agentPath,
  agentsOnBranch,
  mindMapRoot,
  statusLabel,
  unassignedAgents,
  type Agent,
} from "@/lib/agents-a-la-carte";

const KIT_DOLLARS = 99;

function formatUsd(amount: number) {
  return `$${amount.toLocaleString("en-US")}`;
}

function AgentKitCard({
  agent,
  selected,
  onToggle,
  root = false,
}: {
  agent: Agent;
  selected: boolean;
  onToggle: (slug: string) => void;
  root?: boolean;
}) {
  return (
    <div
      data-agent-card=""
      className={`panel flex h-[219px] w-[233px] max-w-full flex-col overflow-hidden p-3 md:w-[226px] ${
        root ? "gold-glow border-[color:var(--gold)]" : ""
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <AgentPortrait slug={agent.slug} title={agent.title} size="mark" />
        <button
          type="button"
          aria-pressed={selected}
          aria-label={selected ? `Remove ${agent.title} from selection` : `Select ${agent.title} for checkout`}
          onClick={() => onToggle(agent.slug)}
          className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border text-lg font-semibold leading-none ${
            selected
              ? "border-[color:var(--gold)] bg-[color:var(--gold)] text-[#08111d]"
              : "border-[color:var(--line)] bg-transparent text-transparent"
          }`}
        >
          <span aria-hidden="true">{selected ? "X" : ""}</span>
        </button>
      </div>
      <h4 className="mt-2 line-clamp-2 text-sm font-semibold leading-snug text-[color:var(--text)]">
        <Link
          href={agentPath(agent.slug)}
          className="hover:text-[color:var(--gold-bright)] focus-visible:text-[color:var(--gold-bright)]"
        >
          {agent.title}
        </Link>
      </h4>
      {agent.status === "role-pending" ? (
        <p className="mt-1 text-[11px] font-semibold text-[color:var(--gold-bright)]">{statusLabel("role-pending")}</p>
      ) : null}
      <p className="mt-1 line-clamp-1 text-xs leading-snug text-[color:var(--text-muted)]">{agent.summary}</p>
      <Link
        href={agentPath(agent.slug)}
        className="mt-auto inline-flex pt-2 text-xs font-semibold text-[color:var(--electric-bright)]"
      >
        View this agent
      </Link>
    </div>
  );
}

export default function AgentCatalog() {
  const [selected, setSelected] = useState<string[]>([]);
  const selectedSet = useMemo(() => new Set(selected), [selected]);
  const count = selected.length;
  const total = count * KIT_DOLLARS;
  const root = mindMapRoot();
  const branches = root ? agentsOnBranch(root.slug) : [];
  const more = unassignedAgents();

  function toggle(slug: string) {
    setSelected((current) =>
      current.includes(slug) ? current.filter((item) => item !== slug) : [...current, slug],
    );
  }

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <h2 className="text-2xl font-semibold text-[color:var(--text)] md:text-4xl">The 20 agent kits</h2>
        <p className="text-sm text-[color:var(--text-muted)]">
          Chief of Staff at the center, with named branches underneath
        </p>
      </div>
      <p className="mt-4 max-w-3xl text-[color:var(--text-muted)]">
        Every kit will be a $99 one-time install on your own account. Checkout is not open. Each card
        leads with the result you get. Open a kit to see who it&apos;s for and how it steps up to
        Skool or Done-for-You.
      </p>

      <div className="panel mt-6 flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-[color:var(--text)]" aria-live="polite">
            {count} selected
          </p>
          <p className="mt-1 text-sm text-[color:var(--text-muted)]" aria-live="polite">
            Total {formatUsd(total)} · {KIT_PRICE.amount} one-time per kit
          </p>
        </div>
        <div className="flex flex-col items-start gap-2">
          <button
            type="button"
            disabled
            aria-disabled="true"
            className="inline-flex min-h-11 cursor-not-allowed items-center justify-center rounded-full bg-[color:var(--gold)] px-6 py-3 text-center text-sm font-semibold text-[#08111d] opacity-70"
          >
            Checkout — not connected to Stripe
          </button>
          <p className="text-xs text-[color:var(--text-muted)]">
            No payment link is attached. Checkout is not open.
          </p>
        </div>
      </div>

      {root ? (
        <div className="mt-10">
          <div className="flex justify-center">
            <AgentKitCard agent={root} selected={selectedSet.has(root.slug)} onToggle={toggle} root />
          </div>
          <div aria-hidden="true" className="mx-auto h-6 w-px bg-[color:var(--gold)]" />
          <div className="ml-1 border-l border-[color:var(--gold)] pl-4 md:ml-0 md:border-0 md:pl-0">
            <ul className="relative flex flex-col items-start gap-4 md:grid md:grid-cols-3 md:justify-items-center md:gap-8">
              <li
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-0 hidden h-px w-2/3 -translate-x-1/2 bg-[color:var(--gold)] md:block"
              />
              {branches.map((agent) => (
                <li key={agent.slug} id={agent.slug} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-4 top-8 h-px w-4 bg-[color:var(--gold)] md:left-1/2 md:top-0 md:h-6 md:w-px md:-translate-x-1/2"
                  />
                  <div className="md:pt-6">
                    <AgentKitCard agent={agent} selected={selectedSet.has(agent.slug)} onToggle={toggle} />
                  </div>
                </li>
              ))}
            </ul>

            <div aria-hidden="true" className="mx-auto mt-2 hidden h-8 w-px bg-[color:var(--gold)] md:block" />

            <section className="relative mt-5 md:mt-0" aria-labelledby="more-agents-heading">
              <span aria-hidden="true" className="absolute -left-4 top-3 h-px w-4 bg-[color:var(--gold)] md:hidden" />
              <h3
                id="more-agents-heading"
                className="text-xs font-semibold uppercase tracking-[0.16em] text-[color:var(--gold-bright)] md:text-center"
              >
                More agents
              </h3>
              <p className="mt-1 max-w-xl text-sm text-[color:var(--text-muted)] md:mx-auto md:text-center">
                Not assigned to a branch.
              </p>
              <ul className="mt-4 flex flex-col items-start gap-3 border-l border-[color:var(--gold)] pl-4 md:flex-row md:flex-wrap md:justify-center md:border-0 md:pl-0">
                {more.map((agent) => (
                  <li key={agent.slug} id={agent.slug} className="relative">
                    <span
                      aria-hidden="true"
                      className="absolute -left-4 top-8 h-px w-4 bg-[color:var(--gold)] md:hidden"
                    />
                    <AgentKitCard agent={agent} selected={selectedSet.has(agent.slug)} onToggle={toggle} />
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      ) : null}
    </div>
  );
}
