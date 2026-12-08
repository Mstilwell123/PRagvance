import type { Metadata } from "next";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import { pageSocial, SITE } from "@/lib/site";

const title = "AI Workforce — Grok Bot Training on Skool | $99/mo";
const description =
  "Join AI Workforce on Skool — $99/mo. Weekly live training to build a Grok Bot agent team for your business. Classroom stays on Skool.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/aiworkforce" },
  ...pageSocial(`${title} | ${SITE.name}`, description, "/aiworkforce"),
};

export default function SwarmPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "AI Workforce", path: "/aiworkforce" },
        ]}
      />
      <section className="section-pad mx-auto max-w-3xl py-16 md:py-24">
        <p className="text-sm uppercase tracking-wider text-[color:var(--gold)]">Primary offer</p>
        <h1 className="mt-3 text-4xl font-semibold text-[color:var(--text)] md:text-5xl">
          AI Workforce
        </h1>
        <p className="mt-4 text-2xl font-semibold text-[color:var(--gold-bright)]">
          {SITE.swarmPrice} on Skool
        </p>
        <div className="mt-8 space-y-4 text-[color:var(--text-muted)]">
          <p>
            AI Workforce — {SITE.swarmPrice} on Skool: weekly live training to build a Grok Bot agent
            team for your business (first bot → roles → agents that work together).
          </p>
          <p>
            Classroom + community on Skool. We teach; you build on your real work.
          </p>
        </div>
        <a
          href={SITE.skoolUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-10 inline-flex rounded-full bg-[color:var(--gold)] px-6 py-3 text-sm font-semibold text-black hover:bg-[color:var(--gold-bright)] gold-glow"
        >
          Join AI Workforce — {SITE.swarmPrice}
        </a>
      </section>
    </>
  );
}
