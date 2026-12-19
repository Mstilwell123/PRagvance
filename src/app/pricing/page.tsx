import type { Metadata } from "next";
import Link from "next/link";
import GrokBotNote from "@/components/GrokBotNote";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import { PRICING, PRODUCT_PAGES } from "@/lib/pricing";
import { AI_INTELLECTUAL_CAPITAL_URL, BRAND_OG } from "@/lib/site";
import StartHereLink from "@/components/StartHereLink";
import CheckoutButton from "@/components/CheckoutButton";

const DESC =
  "Compare AI Workforce training, one-on-one consultation, Done-for-You setup, and custom app development.";

export const metadata: Metadata = {
  title: { absolute: "Pricing | Pragvance.ai" },
  description: DESC,
  alternates: { canonical: "/pricing" },
  openGraph: {
    title: "Pricing | Pragvance.ai",
    description: DESC,
    url: "/pricing",
    images: [BRAND_OG],
  },
};

const card =
  "flex flex-col rounded-2xl border border-[#d6ac55]/40 bg-gradient-to-b from-[#071321] to-[#000d1a] p-6 shadow-[0_20px_60px_rgba(0,0,0,0.45)]";
const primaryBtn =
  "mt-auto flex w-full items-center justify-center rounded-lg bg-[#e8bd63] px-5 py-3 text-sm font-bold text-[#08111d] hover:bg-[#f3cd7d]";
const secondaryBtn =
  "mt-auto flex w-full items-center justify-center rounded-lg border border-[#d6ac55]/70 px-5 py-3 text-sm font-semibold text-[#e8bd63] hover:bg-[#d6ac55]/10";
const group = "text-xs font-medium uppercase tracking-[0.18em] text-[#d0a256]";

function Points({ items }: { items: string[] }) {
  return (
    <ul className="mb-6 mt-5 space-y-2 text-sm text-[color:var(--text)]">
      {items.map((p) => (
        <li key={p} className="flex gap-2">
          <span aria-hidden className="text-[#e8bd63]">✓</span>
          <span>{p}</span>
        </li>
      ))}
    </ul>
  );
}

export default function PricingPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Pricing", path: "/pricing" },
        ]}
      />
      <section className="section-pad mx-auto max-w-7xl py-12 md:py-20">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-[color:var(--gold-bright)]">Pricing</p>
        <h1 className="mt-3 text-3xl font-semibold leading-tight text-[color:var(--text)] md:text-5xl">
          Choose how you want to build with AI
        </h1>
        <p className="mt-4 max-w-3xl text-[color:var(--text-muted)] md:text-lg">
          Learn to build your AI workforce, book a consultation, or discuss a complete setup for your
          business. Choose the level of help that fits your needs.
        </p>

        <div className="mt-8">
          <GrokBotNote boxClass="border border-[#d6ac55]/40 bg-[#071321]" accent="text-[#e8bd63]" />
        </div>

        <h2 className="sr-only">Plans</h2>
        <div className="mt-10 grid grid-cols-1 gap-6 min-[801px]:grid-cols-2 min-[1121px]:grid-cols-4">
          {/* 1. AI Workforce — primary emphasis */}
          <article className={`${card} border-[#e8bd63] ring-1 ring-[#e8bd63]/60`} aria-labelledby="p-aiw">
            <p className={group}>Learn and build</p>
            <span className="mt-2 w-fit rounded-full bg-[#e8bd63] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide text-[#08111d]">
              Start here
            </span>
            <h3 id="p-aiw" className="mt-3 text-xl font-semibold text-[color:var(--text)]">AI Workforce</h3>
            <p className="mt-4 flex items-baseline gap-2">
              <span className="text-4xl font-bold text-[#e8bd63]">{PRICING.aiWorkforce.amount}</span>
              <span className="text-sm text-[color:var(--text-muted)]">/month</span>
            </p>
            <p className="mt-2 text-sm text-[color:var(--text-muted)]">
              Weekly training, practical resources, and a Whop community to help you build a Grok Bot
              agent team for your own business. Founders {PRICING.aiWorkforce.founders}/mo, then Standard {PRICING.aiWorkforce.standard}/mo.
            </p>
            <Points items={["Weekly training", "Practical resources", "Whop community"]} />
            <StartHereLink href={PRODUCT_PAGES.aiWorkforce} label="AI Workforce" variant="button" className={primaryBtn} />
          </article>

          {/* 4. One-on-One AI Consultation */}
          <article className={card} aria-labelledby="p-con">
            <p className={group}>One-on-one guidance</p>
            <h3 id="p-con" className="mt-2 text-xl font-semibold text-[color:var(--text)]">One-on-One AI Consultation</h3>
            <p className="mt-4 flex items-baseline gap-2">
              <span className="text-4xl font-bold text-[#e8bd63]">{PRICING.consultation.amount}</span>
              <span className="text-sm text-[color:var(--text-muted)]">/ session</span>
            </p>
            <p className="mt-2 text-sm text-[color:var(--text-muted)]">60 minutes · one-on-one by video</p>
            <p className="mb-6 mt-3 text-sm text-[color:var(--text-muted)]">
              One-on-one guidance. Focused on your business priorities and questions.
            </p>
            <CheckoutButton product="consulting_1hr" className={primaryBtn} ariaLabel="Start Here: One-on-One AI Consultation">
              Start Here
            </CheckoutButton>
          </article>

          {/* 3. Done-for-You */}
          <article className={card} aria-labelledby="p-dfy">
            <p className={group}>Have the setup implemented</p>
            <h3 id="p-dfy" className="mt-2 text-xl font-semibold text-[color:var(--text)]">Done-for-You Complete Setup</h3>
            <div className="mt-4 space-y-1">
              <p className="flex items-baseline gap-2">
                <span className="text-4xl font-bold text-[#e8bd63]">{PRICING.doneForYou.setup}</span>
                <span className="text-sm text-[color:var(--text-muted)]">{PRICING.doneForYou.setupBasis}</span>
              </p>
              <p className="flex items-baseline gap-2">
                <span className="text-sm font-semibold text-[color:var(--text-muted)]">plus</span>
                <span className="text-2xl font-bold text-[#e8bd63]">{PRICING.doneForYou.support}</span>
                <span className="text-sm text-[color:var(--text-muted)]">/month support</span>
              </p>
            </div>
            <p className="mt-3 text-sm text-[color:var(--text-muted)]">
              A defined setup for your business, with the implementation scope, handover, and support
              terms agreed before work begins.
            </p>
            <p className="mb-6 mt-2 text-sm font-semibold text-[#f3cd7d]">2 × $2,499<br />$4,998 total setup</p>
            <CheckoutButton
              product="done_for_you_setup"
              className={`${primaryBtn} min-h-11`}
              ariaLabel="Pay 2 × $2,499 for Done-for-You Complete Setup"
            >
              Pay 2 × $2,499
            </CheckoutButton>
            <Link href={PRODUCT_PAGES.doneForYou} className={`${secondaryBtn} mt-2 min-h-11`} aria-label="Learn more about Done-for-You Complete Setup">
              Learn more
            </Link>
            <p className="mb-3 mt-2 text-center text-xs text-[color:var(--text-muted)]">Two payments of $2,499 ($4,998 total). Secure checkout on Whop. The first $2,499 payment is non-refundable.</p>
          </article>
          {/* 5. Custom app / Saas */}
          <article className={card} aria-labelledby="p-custom">
            <p className={group}>Need a company-specific app or Saas?</p>
            <h3 id="p-custom" className="mt-2 text-xl font-semibold text-[color:var(--text)]">Custom App / Saas</h3>
            <p className="mt-4 text-4xl font-bold text-[#e8bd63]">{PRICING.custom.label}</p>
            <p className="mb-6 mt-3 text-sm text-[color:var(--text-muted)]">
              Software built around your company&apos;s requirements. Scope and pricing are agreed before
              development.
            </p>
            <Link href="/contact?interest=custom#contact" className={secondaryBtn}>Discuss a Custom Build</Link>
            <StartHereLink href={PRODUCT_PAGES.customApp} label="Custom App / Saas" />
          </article>
          {/* 6. Pragvance Education gift */}
          <article className={card} aria-labelledby="p-gift">
            <p className={group}>Pragvance Education</p>
            <h3 id="p-gift" className="mt-2 text-xl font-semibold text-[color:var(--text)]">Gift an education to yourself, friend, or family.</h3>
            <p className="mb-6 mt-3 text-sm text-[color:var(--text-muted)]">
              Real portfolio projects and a year of membership — give it as a gift, or start yourself.
            </p>
            <Link href="/gift" className={secondaryBtn}>See the gift options</Link>
          </article>
          {/* 7. AI Intellectual Capital */}
          <article className={card} aria-labelledby="p-aic">
            <h3 id="p-aic" className="text-xl font-semibold text-[color:var(--text)]">AI Intellectual Capital</h3>
            <p className="mb-6 mt-3 text-sm text-[color:var(--text-muted)]">
              Train and test yourself on AI abilities.
            </p>
            <a href={AI_INTELLECTUAL_CAPITAL_URL} className={secondaryBtn} target="_blank" rel="noopener noreferrer">Start on Whop</a>
          </article>
        </div>

      </section>
    </>
  );
}
