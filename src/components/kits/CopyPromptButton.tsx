"use client";

import { useState } from "react";

const btn =
  "inline-flex min-h-11 items-center justify-center rounded-full border border-[color:var(--line)] px-4 py-2 text-sm font-semibold text-[color:var(--text)] transition hover:border-[color:var(--gold)] hover:text-[color:var(--gold-bright)]";

export default function CopyPromptButton({ prompt }: { prompt: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(prompt);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button type="button" onClick={copy} className={btn}>
      {copied ? "Copied" : "Copy first-run prompt"}
    </button>
  );
}
