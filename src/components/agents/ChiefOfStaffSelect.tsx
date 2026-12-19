"use client";

import { useState } from "react";
import KitCheckoutCta from "@/components/agents/KitCheckoutCta";

/**
 * One kit on this page. The checkbox only toggles a local selection.
 * Height is fixed so checking it does not shift the layout.
 */
export default function ChiefOfStaffSelect() {
  const [selected, setSelected] = useState(false);

  return (
    <div className="mt-6 rounded-2xl border border-[color:var(--line)] bg-[color:var(--bg-panel)] p-4 sm:p-5">
      <p className="text-3xl font-semibold tracking-tight text-[color:var(--gold)]">
        $99
        <span className="ml-2 align-middle text-base font-medium text-[color:var(--text-muted)]">
          one-time install
        </span>
      </p>
      <div className="mt-4 flex flex-col sm:flex-row sm:items-center sm:gap-6">
        <label className="inline-flex min-h-11 items-center gap-3 text-sm font-semibold text-[color:var(--text)]">
          <input
            type="checkbox"
            className="h-5 w-5 shrink-0 accent-[color:var(--gold)]"
            checked={selected}
            onChange={(event) => setSelected(event.target.checked)}
          />
          Select Chief of Staff
        </label>
        <a
          href="#what-you-get"
          className="inline-flex min-h-11 items-center text-sm font-semibold text-[color:var(--electric-bright)] underline-offset-4 hover:underline"
        >
          See what you get
        </a>
      </div>
      <p className="h-6 text-sm font-semibold text-[color:var(--text)]" aria-live="polite">
        {selected ? "Selected · 1 kit · $99" : "Not selected"}
      </p>
      <div className="mt-3">
        <KitCheckoutCta agentSlug="chief-of-staff" agentName="Chief of Staff" />
      </div>
    </div>
  );
}
