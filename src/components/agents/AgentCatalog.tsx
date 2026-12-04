"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import AgentPortrait from "@/components/agents/AgentPortrait";
import { AGENTS, KIT_PRICE, TIERS, TIER_ORDER, agentPath, statusLabel } from "@/lib/agents-a-la-carte";

const KIT_DOLLARS = 99;

function formatUsd(amount: number) {
  return `$${amount.toLocaleString("en-US")}`;
}

export default function AgentCatalog() {
  const [selected, setSelected] = useState<string[]>([]);
  const selectedSet = useMemo(() => new Set(selected), [selected]);
  const count = selected.length;
  const total = count * KIT_DOLLARS;

  function toggle(slug: string) {
    setSelected((current) =>
      current.includes(slug) ? current.filter((item) => item !== slug) : [...current, slug],
    );
  }

  return (
    <div className="pb-36">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <h2 className="text-2xl font-semibold text-[color:var(--text)] md:text-4xl">The 20 agent kits</h2>
        <p className="text-sm text-[color:var(--text-muted)]">{AGENTS.length} agents, grouped by the job they do</p>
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
              {agents.map((agent) => {
                const isSelected = selectedSet.has(agent.slug);
                return (
                  <li key={agent.slug} id={agent.slug} className="min-w-0">
                    <div className="panel flex h-full flex-col p-6">
                      <div className="flex items-start justify-between gap-3">
                        <AgentPortrait slug={agent.slug} title={agent.title} />
                        {agent.status === "role-pending" ? (
                          <span className="rounded-full border border-[color:var(--line)] px-2.5 py-1 text-[11px] font-semibold text-[color:var(--gold-bright)]">
                            {statusLabel("role-pending")}
                          </span>
                        ) : null}
                      </div>
                      <div className="mt-4 flex items-start justify-between gap-3">
                        <h4 className="text-lg font-semibold text-[color:var(--text)]">
                          <Link
                            href={agentPath(agent.slug)}
                            className="hover:text-[color:var(--gold-bright)] focus-visible:text-[color:var(--gold-bright)]"
                          >
                            {agent.title}
                          </Link>
                        </h4>
                        <button
                          type="button"
                          aria-pressed={isSelected}
                          aria-label={
                            isSelected
                              ? `Remove ${agent.title} from selection`
                              : `Select ${agent.title} for checkout`
                          }
                          onClick={() => toggle(agent.slug)}
                          className={`mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border text-lg font-semibold leading-none ${
                            isSelected
                              ? "border-[color:var(--gold)] bg-[color:var(--gold)] text-[#08111d]"
                              : "border-[color:var(--line)] bg-transparent text-transparent"
                          }`}
                        >
                          <span aria-hidden="true">{isSelected ? "X" : ""}</span>
                        </button>
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-[color:var(--text-muted)]">{agent.summary}</p>
                      <Link
                        href={agentPath(agent.slug)}
                        className="mt-auto inline-flex pt-4 text-sm font-semibold text-[color:var(--electric-bright)]"
                      >
                        View this agent
                      </Link>
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[color:var(--line)] bg-[color:var(--bg-space)]/95 backdrop-blur">
        <div className="section-pad mx-auto flex max-w-6xl flex-col gap-3 py-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-[color:var(--text)]" aria-live="polite">
            <span className="font-semibold">{count} selected</span>
            <span className="text-[color:var(--text-muted)]"> · Total {formatUsd(total)}</span>
          </p>
          <div className="flex flex-col items-start gap-1">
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
      </div>
    </div>
  );
}
