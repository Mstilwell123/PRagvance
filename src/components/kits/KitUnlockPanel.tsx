"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const POLL_MS = 2000;
const POLL_LIMIT_MS = 20_000;

const btn =
  "flex w-full items-center justify-center rounded-full bg-[color:var(--gold)] px-6 py-3 text-center text-sm font-semibold text-black hover:bg-[color:var(--gold-bright)]";

type UnlockState = "missing" | "pending" | "ready" | "refunded" | "invalid" | "timeout";

export default function KitUnlockPanel({ sessionId }: { sessionId: string | undefined }) {
  const router = useRouter();
  const [state, setState] = useState<UnlockState>(sessionId ? "pending" : "missing");

  useEffect(() => {
    if (!sessionId) return;
    let cancelled = false;
    const started = Date.now();

    async function poll() {
      try {
        const response = await fetch(`/api/kits/order?session_id=${encodeURIComponent(sessionId!)}`, {
          cache: "no-store",
        });
        if (cancelled) return;
        if (response.status === 400) {
          setState("invalid");
          return;
        }
        if (response.status === 410) {
          setState("refunded");
          return;
        }
        if (response.status === 200) {
          const body = (await response.json()) as { accessUrl?: string };
          if (body.accessUrl) {
            setState("ready");
            router.replace(body.accessUrl);
            return;
          }
        }
        if (Date.now() - started >= POLL_LIMIT_MS) {
          setState("timeout");
          return;
        }
        window.setTimeout(poll, POLL_MS);
      } catch {
        if (cancelled) return;
        if (Date.now() - started >= POLL_LIMIT_MS) {
          setState("timeout");
          return;
        }
        window.setTimeout(poll, POLL_MS);
      }
    }

    void poll();
    return () => {
      cancelled = true;
    };
  }, [router, sessionId]);

  return (
    <section className="section-pad mx-auto max-w-2xl py-16 md:py-24">
      <p className="text-xs font-medium uppercase tracking-[0.2em] text-[color:var(--gold-bright)]">Agent kits</p>
      <h1 className="mt-3 text-3xl font-semibold text-[color:var(--text)] md:text-5xl">
        {state === "ready" ? "Opening your kits" : "Payment confirmed"}
      </h1>
      <div className="panel mt-8 space-y-4 p-6">
        {state === "missing" || state === "invalid" ? (
          <>
            <p className="text-[color:var(--text-muted)]">We couldn&apos;t confirm a paid kit order for this link.</p>
            <p className="text-sm text-[color:var(--text-muted)]">
              Use the link from your checkout confirmation, or open the private access link from your delivery email.
            </p>
            <Link href="/agents-a-la-carte" className={btn}>
              Back to Agents à la Carte
            </Link>
          </>
        ) : null}
        {state === "refunded" ? (
          <>
            <p className="text-[color:var(--text-muted)]">This kit order is no longer active.</p>
            <Link href="/contact" className={btn}>
              Contact Pragvance
            </Link>
          </>
        ) : null}
        {state === "pending" || state === "ready" ? (
          <p className="text-[color:var(--text-muted)]">
            Your payment is confirmed. We&apos;re unlocking the kits you purchased and sending your private access link.
          </p>
        ) : null}
        {state === "timeout" ? (
          <>
            <p className="text-[color:var(--text)]">
              Your payment is confirmed — we&apos;re also emailing your private access link
            </p>
            <p className="text-sm text-[color:var(--text-muted)]">
              Keep this page open, or use the private link in that email. If it does not arrive, contact Pragvance.
            </p>
            <Link href="/contact" className={btn}>
              Contact Pragvance
            </Link>
          </>
        ) : null}
      </div>
    </section>
  );
}
