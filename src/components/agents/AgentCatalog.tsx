"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import AgentPortrait from "@/components/agents/AgentPortrait";
import {
  ALACARTE_MAP_INTRO,
  ALACARTE_MAP_NOTE,
  KIT_PRICE,
  agentBySlug,
  agentPath,
  agentsOnBranch,
  mindMapRoot,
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
  const detailLabel = agent.slug === "news-curator" ? "Detail page link" : "View this agent";
  return (
    <div
      data-agent-card=""
      className={`panel relative flex h-[219px] w-[233px] max-w-full cursor-pointer flex-col overflow-hidden p-3 transition duration-200 ease-out hover:-translate-y-0.5 hover:border-[color:var(--gold)] hover:shadow-[0_10px_28px_rgba(208,162,86,0.28)] focus-within:border-[color:var(--gold)] focus-within:shadow-[0_10px_28px_rgba(208,162,86,0.28)] motion-reduce:transition-none motion-reduce:hover:transform-none md:w-[226px] ${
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
          className={`relative z-20 inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-md border text-lg font-semibold leading-none ${
            selected
              ? "border-[color:var(--gold)] bg-[color:var(--gold)] text-[#08111d]"
              : "border-[color:var(--line)] bg-transparent text-transparent"
          }`}
        >
          <span aria-hidden="true">{selected ? "X" : ""}</span>
        </button>
      </div>
      <h4 className="mt-2 text-sm font-semibold leading-snug text-[color:var(--text)]">
        <Link
          data-card-link=""
          href={agentPath(agent.slug)}
          className="agent-card-link hover:text-[color:var(--gold-bright)] after:absolute after:inset-0 after:z-10 after:content-[''] focus-visible:text-[color:var(--gold-bright)]"
        >
          {agent.title}
        </Link>
      </h4>
      <p
        data-card-blurb=""
        className={`break-words ${
          agent.slug === "news-curator"
            ? "mt-1 text-[11px] font-medium leading-[1.3] text-[color:var(--text)]"
            : "mt-1 text-xs leading-snug text-[color:var(--text-muted)]"
        }`}
      >
        {agent.cardBlurb ?? agent.summary}
      </p>
      <Link
        href={agentPath(agent.slug)}
        data-detail-page-link={agent.slug === "news-curator" ? "" : undefined}
        onClick={(event) => event.stopPropagation()}
        className={
          agent.slug === "news-curator"
            ? "relative z-20 mt-auto inline-flex min-h-6 w-fit items-center gap-1 rounded-full border border-[color:var(--electric)] bg-[rgba(9,155,228,0.18)] px-2.5 py-0.5 text-[11px] font-semibold text-[color:var(--electric-bright)] transition hover:border-[color:var(--electric-bright)] hover:bg-[color:var(--electric)] hover:text-[#08111d] focus-visible:border-[color:var(--electric-bright)]"
            : "relative z-20 mt-auto inline-flex pt-3 text-xs font-semibold text-[color:var(--electric-bright)]"
        }
      >
        {detailLabel}
        {agent.slug === "news-curator" ? <span aria-hidden="true">→</span> : null}
      </Link>
    </div>
  );
}

const buyButton =
  "inline-flex min-h-11 items-center justify-center rounded-full bg-[color:var(--gold)] px-5 py-2.5 text-center text-sm font-semibold text-[#08111d] transition hover:bg-[color:var(--gold-bright)] disabled:cursor-wait disabled:opacity-70";
const clearButton =
  "inline-flex min-h-11 items-center justify-center rounded-full border border-[color:var(--line)] px-4 py-2 text-sm font-semibold text-[color:var(--text-muted)] transition hover:border-[color:var(--gold)] hover:text-[color:var(--text)]";

export default function AgentCatalog() {
  const [selected, setSelected] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const selectedSet = useMemo(() => new Set(selected), [selected]);
  const selectedAgents = useMemo(
    () => selected.map((slug) => agentBySlug(slug)).filter((agent): agent is Agent => Boolean(agent)),
    [selected],
  );
  const count = selected.length;
  const total = count * KIT_DOLLARS;
  const root = mindMapRoot();
  const branches = root ? agentsOnBranch(root.slug) : [];
  const more = unassignedAgents();

  function toggle(slug: string) {
    setError("");
    setSelected((current) =>
      current.includes(slug) ? current.filter((item) => item !== slug) : [...current, slug],
    );
  }

  function clearSelection() {
    setSelected([]);
    setError("");
  }

  async function buySelected() {
    if (selected.length === 0 || busy) return;
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ product: "agent_kit", agent_slugs: selected }),
      });
      const data = (await response.json()) as { url?: string; error?: string };
      if (response.ok && data.url) {
        window.location.assign(data.url);
        return;
      }
      setError(typeof data.error === "string" && data.error.trim() ? data.error : "Checkout is unavailable right now. Email support@pragvance.ai.");
    } catch {
      setError("Checkout is unavailable right now. Email support@pragvance.ai.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div>
      <h2 className="sr-only">The 20 agent kits</h2>
      <div
        data-kit-selection-bar=""
        className="panel sticky top-20 z-30 flex flex-col gap-3 border-[color:var(--gold)] px-4 py-3 shadow-[0_12px_32px_rgba(0,0,0,0.55)] backdrop-blur-md sm:flex-row sm:items-start sm:justify-between"
      >
        <div className="min-w-0 flex-1">
          <p className="text-[13px] leading-5 text-[color:var(--text)] sm:text-sm" aria-live="polite">
            <span className="font-semibold">{count} selected</span>
            <span className="text-[color:var(--text-muted)]">
              {" "}
              · Total {formatUsd(total)} · {KIT_PRICE.amount} one-time per kit
            </span>
          </p>
          {count === 0 ? (
            <p className="mt-1 text-xs leading-5 text-[color:var(--text-muted)]">
              Select one or more kits below to check out together
            </p>
          ) : (
            <ul
              className="mt-2 flex max-h-[min(46vh,24rem)] flex-wrap gap-1.5 overflow-y-auto pr-1"
              aria-label="Selected kits"
            >
              {selectedAgents.map((agent) => (
                <li
                  key={agent.slug}
                  data-selected-kit={agent.slug}
                  className="inline-flex max-w-full items-center gap-1 rounded-full border border-[color:var(--line)] bg-[color:var(--bg-elevated)] py-0.5 pl-2.5 pr-1 text-xs leading-5 text-[color:var(--text)]"
                >
                  <span className="whitespace-nowrap">{agent.title}</span>
                  <button
                    type="button"
                    aria-label={`Remove ${agent.title} from selection`}
                    onClick={() => toggle(agent.slug)}
                    className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-sm font-semibold text-[color:var(--text-muted)] transition hover:bg-[color:var(--gold)] hover:text-[#08111d]"
                  >
                    <span aria-hidden="true">×</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
          {error ? <p className="mt-1 text-xs leading-5 text-[#f3cd7d]">{error}</p> : null}
        </div>
        {count > 0 ? (
          <div className="flex flex-wrap items-center gap-2 sm:pt-0.5">
            <button type="button" onClick={buySelected} disabled={busy} className={buyButton}>
              {busy ? "Opening checkout…" : `Buy ${count} ${count === 1 ? "kit" : "kits"} — ${formatUsd(total)}`}
            </button>
            <button type="button" onClick={clearSelection} className={clearButton}>
              Clear
            </button>
          </div>
        ) : null}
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
