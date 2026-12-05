"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import AgentPortrait from "@/components/agents/AgentPortrait";
import {
  ALACARTE_MAP_INTRO,
  ALACARTE_MAP_NOTE,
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
      className={`panel flex h-[219px] w-[233px] max-w-full flex-col overflow-hidden p-3 transition duration-200 ease-out hover:-translate-y-0.5 hover:border-[color:var(--gold)] hover:shadow-[0_10px_28px_rgba(208,162,86,0.28)] focus-within:border-[color:var(--gold)] focus-within:shadow-[0_10px_28px_rgba(208,162,86,0.28)] motion-reduce:transition-none motion-reduce:hover:transform-none md:w-[226px] ${
        root ? "gold-glow border-[color:var(--gold)]" : ""
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <AgentPortrait slug={agent.slug} title={agent.title} size="mark" photo={agent.photo} />
        <button
          type="button"
          aria-pressed={selected}
          aria-label={selected ? `Remove ${agent.title} from selection` : `Select ${agent.title}`}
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
      <div className="mt-2 h-12">
        <h4 className="line-clamp-2 text-sm font-semibold leading-snug text-[color:var(--text)]">
          <Link
            href={agentPath(agent.slug)}
            className="hover:text-[color:var(--gold-bright)] focus-visible:text-[color:var(--gold-bright)]"
          >
            {agent.title}
          </Link>
        </h4>
        {agent.status === "role-pending" ? (
          <p className="mt-0.5 text-[11px] font-semibold leading-none text-[color:var(--gold-bright)]">
            {statusLabel("role-pending")}
          </p>
        ) : null}
      </div>
      <p data-card-blurb="" className="mt-1 h-10 line-clamp-2 text-xs leading-snug text-[color:var(--text-muted)]">
        {agent.cardBlurb ?? agent.summary}
      </p>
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
      <h2 className="sr-only">The 20 agent kits</h2>
      <div className="panel flex items-center px-4 py-2">
        <p className="text-[13px] leading-5 text-[color:var(--text)] sm:text-sm" aria-live="polite">
          <span className="font-semibold">{count} selected</span>
          <span className="text-[color:var(--text-muted)]">
            {" "}
            · Total {formatUsd(total)} · {KIT_PRICE.amount} one-time per kit
          </span>
        </p>
      </div>

      {root ? (
        <div className="mt-8" id="agent-map">
          <p className="mb-5 text-balance text-center text-[20px] font-bold leading-[1.25] text-[color:var(--gold-bright)] md:text-[28px]">
            {ALACARTE_MAP_INTRO}
          </p>
          <div className="flex justify-center">
            <AgentKitCard agent={root} selected={selectedSet.has(root.slug)} onToggle={toggle} root />
          </div>
          <div className="relative h-6" aria-hidden="true">
            <span className="absolute left-1/2 top-0 h-full w-0.5 -translate-x-1/2 bg-[color:var(--gold)]" />
            <span className="absolute bottom-0 left-3 right-1/2 h-0.5 bg-[color:var(--gold)] md:hidden" />
          </div>
          <ul className="relative ml-3 flex flex-col md:ml-0 md:grid md:grid-cols-3 md:justify-items-center md:gap-8">
            <li
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-0 hidden h-0.5 w-2/3 -translate-x-1/2 bg-[color:var(--gold)] md:block"
            />
            {branches.map((agent, index) => (
              <li key={agent.slug} id={agent.slug} className="relative pb-4 pl-6 md:pb-0 md:pl-0 md:pt-6">
                <span
                  aria-hidden="true"
                  className={`absolute left-0 top-0 w-0.5 bg-[color:var(--gold)] md:hidden ${
                    index < branches.length - 1 ? "h-full" : "h-8"
                  }`}
                />
                <span aria-hidden="true" className="absolute left-0 top-8 h-0.5 w-6 bg-[color:var(--gold)] md:hidden" />
                <span
                  aria-hidden="true"
                  className="absolute left-1/2 top-0 hidden h-6 w-0.5 -translate-x-1/2 bg-[color:var(--gold)] md:block"
                />
                <AgentKitCard agent={agent} selected={selectedSet.has(agent.slug)} onToggle={toggle} />
              </li>
            ))}
          </ul>

          <section className="mt-10 border-t border-[color:var(--line)] pt-8" aria-labelledby="more-agents-heading">
            <h3
              id="more-agents-heading"
              className="text-xs font-semibold uppercase tracking-[0.16em] text-[color:var(--gold-bright)] md:text-center"
            >
              More agents
            </h3>
            <p className="mt-1 max-w-xl text-sm text-[color:var(--text-muted)] md:mx-auto md:text-center">
              Not assigned to a branch.
            </p>
            <ul className="mt-4 flex flex-col items-stretch gap-4 md:flex-row md:flex-wrap md:justify-center md:gap-6">
              {more.map((agent) => (
                <li key={agent.slug} id={agent.slug}>
                  <AgentKitCard agent={agent} selected={selectedSet.has(agent.slug)} onToggle={toggle} />
                </li>
              ))}
            </ul>
          </section>
          <p className="mx-auto mt-10 max-w-[760px] text-balance text-center text-[18px] font-medium leading-snug text-[#e8ecf1] md:text-[24px]">
            {ALACARTE_MAP_NOTE.split("Bot Builder")[0]}
            <Link href={agentPath("bot-builder")} className="font-semibold text-[color:var(--electric-bright)] hover:underline">
              Bot Builder
            </Link>
            {ALACARTE_MAP_NOTE.split("Bot Builder")[1]}
          </p>
        </div>
      ) : null}
    </div>
  );
}
