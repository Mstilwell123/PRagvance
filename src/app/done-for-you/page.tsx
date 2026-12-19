import type { Metadata } from "next";
import Link from "next/link";
import CheckoutButton from "@/components/CheckoutButton";
import { PRICING } from "@/lib/pricing";
import { BRAND_OG, SITE } from "@/lib/site";

const CANONICAL = "https://www.pragvance.ai/done-for-you";
const TITLE = "Done For You AI Agents Setup";
const DESCRIPTION =
  "Done for you AI agents setup from Pragvance, an AI agent setup for small business. Process mapping comes first, then we automate the AI workflow. 2 × $2,499 ($4,998) for up to five agents, then $500 a month for support. Your people keep their jobs.";

const BOOK_HREF = "/contact?interest=done-for-you#contact";
const EXTRA_AGENT = "$100";
const INCLUDED_LINE = `Up to five agents are included in the ${PRICING.doneForYou.setup} setup, and each agent beyond five is a one-time ${EXTRA_AGENT}.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  robots: { index: true, follow: true },
  alternates: { canonical: CANONICAL },
  openGraph: {
    title: `${TITLE} | Pragvance`,
    description: DESCRIPTION,
    url: CANONICAL,
    siteName: SITE.name,
    locale: "en_US",
    type: "website",
    images: [BRAND_OG],
  },
  twitter: {
    card: "summary_large_image",
    title: `${TITLE} | Pragvance`,
    description: DESCRIPTION,
    images: [BRAND_OG.url],
  },
};

/** Same pill as the previous offer page: ink #08111d on gold #d0a256 (about 8.1:1). */
const btnGold =
  "inline-flex min-h-11 items-center justify-center rounded-full bg-[color:var(--gold)] px-6 py-3 text-center text-sm font-semibold text-[#08111d] transition hover:bg-[color:var(--gold-bright)]";
const kicker = "text-xs font-medium uppercase tracking-[0.2em] text-[color:var(--gold-bright)]";
const heading = "mt-3 text-2xl font-semibold leading-snug text-[color:var(--text)] md:text-4xl";

const AGENTS = [
  {
    name: "Inbox",
    body: "Sorts incoming email and gets each message to the right person.",
  },
  {
    name: "Quotes",
    body: "Drafts price quotes, ready for your review.",
  },
  {
    name: "Reminders",
    body: "Sends follow-ups and deadline nudges, so nothing slips.",
  },
  {
    name: "Sales",
    body: "Qualifies new leads, books calls, and spins up landing pages.",
  },
  {
    name: "Knowledge",
    body: "Answers new hires' questions using your company's own steps.",
  },
] as const;

const CHANGES = [
  {
    title: "No more copy-pasting between apps",
    body: "Information moves between the tools you already use, and your people check the result.",
  },
  {
    title: "The busywork is done before the day starts",
    body: "Your team starts the morning reviewing finished drafts, not blank screens.",
  },
  {
    title: "Help from week one",
    body: "New hires get answers in your own words, from day one.",
  },
  {
    title: "Change it yourself, without a ticket or a wait",
    body: "A plain-language manual shows your team how to adjust or pause any agent.",
  },
] as const;

const PRICES = [
  {
    name: "Done For You setup",
    price: PRICING.doneForYou.setup,
    detail: "2 × $2,499. Up to 5 agents included.",
    featured: true,
  },
  {
    name: "Extra agent",
    price: EXTRA_AGENT,
    detail: "One-time, for each agent beyond five.",
    featured: false,
  },
  {
    name: "Support plan",
    price: PRICING.doneForYou.support,
    suffix: "/month",
    detail: "Support and changes after handover.",
    featured: false,
  },
] as const;

const FAQ = [
  {
    q: "Will this replace my staff?",
    a: "No. It's job realignment: your people review, approve, and oversee what the agents produce.",
  },
  {
    q: "What if I need more than five agents?",
    a: `Each agent beyond five is a one-time ${EXTRA_AGENT}.`,
  },
  {
    q: "What does the $500/month plan cover?",
    a: "Ongoing support and changes to your setup after handover.",
  },
  {
    q: "Can my team change things themselves?",
    a: "Yes. They can adjust or pause agents using a plain-language manual.",
  },
] as const;

function BookCall({ className }: { className: string }) {
  return (
    <Link href={BOOK_HREF} className={className}>
      Book your setup call
    </Link>
  );
}

export default function DoneForYouPage() {
  const service = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Done For You",
    serviceType: "Done for you AI agents setup",
    description: DESCRIPTION,
    url: CANONICAL,
    provider: {
      "@type": "Organization",
      name: SITE.name,
      legalName: SITE.legal,
      url: "https://www.pragvance.ai",
      email: SITE.email,
    },
    offers: [
      {
        "@type": "Offer",
        name: "Done For You setup",
        price: "4998",
        priceCurrency: "USD",
        url: CANONICAL,
        description: INCLUDED_LINE,
      },
      {
        "@type": "Offer",
        name: "Extra agent",
        price: "100",
        priceCurrency: "USD",
        url: CANONICAL,
        description: "One-time price for each agent beyond five.",
      },
      {
        "@type": "Offer",
        name: "Support plan",
        price: "500",
        priceCurrency: "USD",
        url: CANONICAL,
        description: "Support and changes after handover, each month.",
      },
    ],
  };

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.pragvance.ai/" },
      { "@type": "ListItem", position: 2, name: "Done For You", item: CANONICAL },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(service) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />

      <section className="section-pad mx-auto max-w-6xl pt-12 pb-10 md:pt-20 md:pb-12" aria-labelledby="dfy-heading">
        <p className={kicker}>Done For You</p>
        <h1
          id="dfy-heading"
          className="mt-3 max-w-3xl text-3xl font-semibold leading-tight text-[color:var(--text)] md:text-5xl"
        >
          Done For You: your AI team, set up for you
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-[color:var(--text-muted)] md:text-lg">
          We set up a team of AI agents around how your business already works. Your people keep their
          jobs, and the repetitive work comes off their plate. No job replacement, but job realignment.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <CheckoutButton
            product="done_for_you_setup"
            className={`${btnGold} w-full sm:w-auto`}
            ariaLabel="Pay 2 × $2,499 for Done-for-You Complete Setup"
          >
            Pay 2 × $2,499
          </CheckoutButton>
          <BookCall className={`${btnGold} w-full sm:w-auto`} />
        </div>
      </section>

      <section
        id="how-we-map"
        className="section-pad mx-auto max-w-6xl scroll-mt-24 pb-16 md:pb-20"
        aria-labelledby="how-we-map-heading"
      >
        <p className={kicker}>Your process</p>
        <h2 id="how-we-map-heading" className={heading}>
          How we map your business
        </h2>
        <p className="mt-4 max-w-3xl text-base font-medium leading-relaxed text-[color:var(--text)] md:text-xl">
          We take a detailed process of how you work, then we automate the workflow with AI agents.
        </p>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-[color:var(--text-muted)] md:text-lg">
          We start with a guided interview with the people who do the work, asking how your business
          actually runs. As they talk, your process map takes shape on screen, so your team can correct
          it on the spot. That corrected map becomes the workflow we automate with AI agents, which your
          own people run.
        </p>
      </section>

      <section
        id="agents"
        className="scroll-mt-24 border-y border-[color:var(--line)] bg-[color:var(--bg-space)]"
        aria-labelledby="agents-heading"
      >
        <div className="section-pad mx-auto max-w-6xl py-16 md:py-20">
          <p className={kicker}>Up to five</p>
          <h2 id="agents-heading" className={heading}>
            Your agents
          </h2>
          <p className="mt-4 max-w-3xl leading-relaxed text-[color:var(--text-muted)]">
            Up to 5 named agents, each with one job and only the tools you allow. Every agent hands its
            finished work to a named person on your team, and nothing goes to your customers without your
            yes.
          </p>
          <p
            role="note"
            className="mt-6 rounded-2xl border border-[color:var(--gold)] bg-[color:var(--bg-panel)] px-5 py-4 text-sm font-medium leading-relaxed text-[color:var(--text)]"
          >
            Example only, not a fixed menu. Your agents are chosen for your business.
          </p>
          <div className="mt-10 grid grid-cols-1 items-stretch gap-5 md:grid-cols-2 xl:grid-cols-6">
            {AGENTS.map((agent, index) => (
              <article
                key={agent.name}
                className={`panel h-full min-w-0 p-6 xl:col-span-2 ${index === 3 ? "xl:col-start-2" : ""}`}
              >
                <h3 className="text-lg font-semibold leading-snug text-[color:var(--text)]">{agent.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[color:var(--text-muted)]">{agent.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="changes"
        className="section-pad mx-auto max-w-6xl scroll-mt-24 py-16 md:py-20"
        aria-labelledby="changes-heading"
      >
        <h2 id="changes-heading" className={heading}>
          What changes for your team
        </h2>
        <div className="mt-10 grid grid-cols-1 items-stretch gap-5 md:grid-cols-2">
          {CHANGES.map((item) => (
            <article key={item.title} className="panel h-full min-w-0 p-6">
              <h3 className="text-lg font-semibold leading-snug text-[color:var(--text)]">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[color:var(--text-muted)]">{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section
        id="pricing"
        className="scroll-mt-24 border-y border-[color:var(--line)] bg-[color:var(--bg-space)]"
        aria-labelledby="pricing-heading"
      >
        <div className="section-pad mx-auto max-w-6xl py-16 md:py-20">
          <p className={kicker}>Pricing</p>
          <h2 id="pricing-heading" className={heading}>
            Done for you AI agents setup
          </h2>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[color:var(--text)] md:text-lg">
            {INCLUDED_LINE}
          </p>
          <div className="mt-10 grid grid-cols-1 items-stretch gap-5 md:grid-cols-3">
            {PRICES.map((item) => (
              <article
                key={item.name}
                className={`h-full min-w-0 p-6 ${item.featured ? "gold-glow rounded-2xl border border-[color:var(--gold)] bg-[color:var(--bg-panel)]" : "panel"}`}
              >
                <h3 className="text-lg font-semibold leading-snug text-[color:var(--text)]">{item.name}</h3>
                <p className="mt-4 flex items-baseline gap-1">
                  <span className="text-3xl font-semibold text-[color:var(--gold-bright)]">{item.price}</span>
                  {"suffix" in item ? (
                    <span className="text-sm text-[color:var(--text-muted)]">{item.suffix}</span>
                  ) : null}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[color:var(--text-muted)]">{item.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="section-pad mx-auto max-w-6xl scroll-mt-24 py-16 md:py-20" aria-labelledby="faq-heading">
        <p className={kicker}>Questions</p>
        <h2 id="faq-heading" className={heading}>
          FAQ
        </h2>
        <div className="mt-8 max-w-3xl space-y-3">
          {FAQ.map((item) => (
            <details key={item.q} className="panel group px-5 py-2">
              <summary className="flex min-h-11 cursor-pointer list-none items-center py-3 font-medium text-[color:var(--text)] marker:content-none [&::-webkit-details-marker]:hidden">
                <span className="flex w-full items-start justify-between gap-4">
                  <span>{item.q}</span>
                  <span aria-hidden className="text-[color:var(--gold-bright)] transition group-open:rotate-45">
                    +
                  </span>
                </span>
              </summary>
              <p className="mb-4 text-sm leading-relaxed text-[color:var(--text-muted)]">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section
        id="book"
        className="section-pad mx-auto max-w-6xl scroll-mt-24 border-t border-[color:var(--line)] py-16 text-center md:py-20"
        aria-labelledby="book-heading"
      >
        <p className={kicker}>Next step</p>
        <h2 id="book-heading" className={heading}>
          Ready to hand off the busywork?
        </h2>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <CheckoutButton
            product="done_for_you_setup"
            className={`${btnGold} w-full max-w-sm sm:w-auto`}
            ariaLabel="Pay 2 × $2,499 for Done-for-You Complete Setup"
          >
            Pay 2 × $2,499
          </CheckoutButton>
          <BookCall className={`${btnGold} w-full max-w-sm sm:w-auto`} />
        </div>
      </section>
    </>
  );
}
