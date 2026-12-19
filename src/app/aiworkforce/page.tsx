import type { Metadata } from "next";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import {
  AI_WORKFORCE_FOUNDERS_CHECKOUT_URL,
  AI_WORKFORCE_STANDARD_CHECKOUT_URL,
  BRAND_OG,
  SITE,
} from "@/lib/site";
import { PRICING } from "@/lib/pricing";

export const metadata: Metadata = {
  title: "AI Workforce — Grok Bot Training on Whop | from $50/mo",
  description:
    "Join AI Workforce on Whop — Founders $50/mo, Standard $100/mo. Weekly live training to build a Grok Bot agent team for your business.",
  alternates: { canonical: "/aiworkforce" },
  openGraph: {
    title: "AI Workforce — Grok Bot Training | from $50/mo",
    description:
      "Weekly live training to staff a Grok Bot department. Join AI Workforce on Whop.",
    url: "/aiworkforce",
    images: [BRAND_OG],
  },
};

const goldBtn =
  "mt-4 inline-flex rounded-full bg-[color:var(--gold)] px-6 py-3 text-sm font-semibold text-black hover:bg-[color:var(--gold-bright)] gold-glow";
const ghostBtn =
  "mt-4 inline-flex rounded-full border border-[color:var(--line)] px-6 py-3 text-sm font-semibold text-[color:var(--text)] hover:bg-[color:var(--bg-panel)]";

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
          Founders {PRICING.aiWorkforce.founders}/mo · Standard {PRICING.aiWorkforce.standard}/mo
        </p>
        <div className="mt-8 space-y-4 text-[color:var(--text-muted)]">
          <p>
            AI Workforce — weekly live training to build a Grok Bot agent
            team for your business (first bot → roles → agents that work together).
          </p>
          <p>
            Classroom + community on Whop. We teach; you build on your real work.
            Founders is {PRICING.aiWorkforce.founders}/month for the first 100 members, then Standard is {PRICING.aiWorkforce.standard}/month.
          </p>
        </div>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a
            href={SITE.workforceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={goldBtn}
          >
            Join AI Workforce — {SITE.swarmPrice}
          </a>
          <a
            href={AI_WORKFORCE_FOUNDERS_CHECKOUT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={ghostBtn}
          >
            Founders {PRICING.aiWorkforce.founders}/mo
          </a>
          <a
            href={AI_WORKFORCE_STANDARD_CHECKOUT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={ghostBtn}
          >
            Standard {PRICING.aiWorkforce.standard}/mo
          </a>
        </div>
      </section>
    </>
  );
}
