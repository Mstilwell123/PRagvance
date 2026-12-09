import type { Metadata } from "next";
import Link from "next/link";
import CheckoutButton from "@/components/CheckoutButton";
import { PRICING } from "@/lib/pricing";
import { SITE } from "@/lib/site";

const CANONICAL = "https://www.pragvance.ai/done-for-you";
/** Live brand image. /logo-lockup.png 404s on www.pragvance.ai. */
const OG_IMAGE = "https://www.pragvance.ai/brand/pragvance-banner-1280.webp";
const TITLE = "Done-for-You AI Agent Setup";
const DESCRIPTION =
  "Done-for-You AI agent setup from Pragvance: up to 5 Grok Bot agents as one department. $5,000 one-time setup plus $500/month support, paid as a $2,500 deposit and $2,500 at handover in week 4.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  robots: { index: true, follow: true },
  alternates: { canonical: CANONICAL },
  openGraph: {
    title: `${TITLE} | Pragvance`,
    description: DESCRIPTION,
    url: CANONICAL,
    type: "website",
    images: [{ url: OG_IMAGE, width: 1280, height: 548, alt: "Pragvance" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${TITLE} | Pragvance`,
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
};

/** Same pill as the Gift page, with ink #08111d on gold #d0a256 (about 8.1:1). */
const btnGold =
  "inline-flex min-h-11 items-center justify-center rounded-full bg-[color:var(--gold)] px-6 py-3 text-center text-sm font-semibold text-[#08111d] transition hover:bg-[color:var(--gold-bright)]";
const btnGhost =
  "inline-flex min-h-11 items-center justify-center rounded-full border border-[color:var(--line)] px-6 py-3 text-sm font-semibold text-[color:var(--text)] transition hover:bg-[color:var(--bg-panel)]";
const kicker = "text-xs font-medium uppercase tracking-[0.2em] text-[color:var(--gold-bright)]";
const heading = "mt-3 text-2xl font-semibold text-[color:var(--text)] md:text-4xl";

const WALK_AWAY: { title: string; body: string; price?: string }[] = [
  {
    title: "One department",
    body: "Up to 5 Grok Bot agents, built as one department.",
  },
  {
    title: "Tools and routines",
    body: "Connections to your tools, plus 3 to 5 scheduled routines.",
  },
  {
    title: "Manual, training, and handover",
    body: "An operating manual, two training sessions, handover, and a 30-day check-in.",
  },
  {
    title: "Ad Tracking run by our agent",
    price: "$99/month",
    body: "Our agent tracks which ad or campaign brought in each lead, call and sale, and reports your buyers and revenue per source every week. Nothing for you to set up.",
  },
];

const SETUP = [
  {
    title: "Written plan",
    body: "A discovery call and audit, then a one-page plan. Nothing is built until you approve it.",
  },
  {
    title: "Up to 5 agents",
    body: "They work as one department. Each has its own job, skills, allowed tools, and routine.",
  },
  {
    title: "Connections",
    body: "Email, calendar, documents, and CRM, wherever a supported connector exists.",
  },
  {
    title: "3 to 5 scheduled routines",
    body: "For example, a morning inbox sort, a weekly brief, or notes after sales calls.",
  },
  {
    title: "One starter bot",
    body: "Triage, Knowledge SOP, or Mover.",
  },
  {
    title: "Operating manual",
    body: "A plain-language guide to the setup.",
  },
  {
    title: "Two training sessions",
    body: "Live sessions, recorded.",
  },
  {
    title: "Handover and a 30-day check-in",
    body: "A handover meeting when the setup is finished, then a check-in 30 days later.",
  },
];

const WEEKS = [
  { week: "Week 1", body: "Discovery, plan, and the $2,500 deposit." },
  { week: "Week 2", body: "Build." },
  { week: "Week 3", body: "Test on your real work and train." },
  { week: "Week 4", body: "Handover, manual, $2,500 at handover in week 4, and support starts." },
];

const SUPPORT = [
  "Monitoring and fixes",
  "Tuning as the business changes",
  "One change request a month",
  "A 30-minute check-in every month",
];

const NOT_INCLUDED = [
  "Your Grok Bot / X subscription and other paid tools",
  "Custom apps",
  "Ad spend",
  "Sending or posting anything without your approval",
];

const TRACKING_STEPS = [
  {
    title: "Every link gets a source ID",
    body: "Each ad, post, email and campaign link is tagged in one consistent format, so every visit carries its source.",
  },
  {
    title: "The first visit is remembered for 90 days",
    body: "A first-visit cookie keeps the original source, even if the person comes back weeks later from somewhere else.",
  },
  {
    title: "Every form carries the source",
    body: "Each contact, quiz or intake form passes the ID into a source field in your GoHighLevel CRM.",
  },
  {
    title: "Payments carry the source",
    body: "The ID goes into Stripe checkout and your payment links, so each sale is tied to where the buyer started.",
  },
  {
    title: "Booked calls are captured",
    body: "A Calendly booking webhook records every booked call along with the source.",
  },
  {
    title: "One log holds everything",
    body: "Each lead, booking and payment is recorded in one place.",
  },
];

const TRACKING_CALLOUT =
  "Pragvance's agent does the ad tracking for you. You don't set anything up. Our agent tracks which ad or campaign brought in each lead, booked call and purchase, and reports your buyers and revenue for each source every week. You can opt in, and Pragvance sets it up and runs it.";

const FAQ = [
  {
    q: "What does the $5,000 setup include?",
    a: "A written plan you approve before anything is built, up to 5 Grok Bot agents working as one department, connections to email, calendar, documents, and CRM where a supported connector exists, 3 to 5 scheduled routines, one starter bot (Triage, Knowledge SOP, or Mover), a plain-language operating manual, two recorded live training sessions, and a handover meeting with a 30-day check-in.",
  },
  {
    q: "How is the setup paid?",
    a: "The $5,000 one-time setup is paid as a $2,500 deposit in week 1 and $2,500 at handover in week 4. Support is $500 per month after handover.",
  },
  {
    q: "How long does the setup take?",
    a: "About 30 days. Week 1 is discovery, the written plan, and the deposit. Week 2 is the build. Week 3 is testing on your real work and training. Week 4 is handover, the operating manual, the final payment, and the start of support.",
  },
  {
    q: "What does $500/month support include?",
    a: `Monitoring and fixes, tuning as the business changes, one change request a month, a 30-minute check-in every month, and email support at ${SITE.email}.`,
  },
  {
    q: "What is not included?",
    a: "Your Grok Bot / X subscription and other paid tools, custom apps, ad spend, and sending or posting anything without your approval.",
  },
  {
    q: "Is the $2,500 deposit refundable?",
    a: "No. The $2,500 Done-for-You deposit is non-refundable under the current site terms.",
  },
  {
    q: "Can you tell which ad brought in a buyer?",
    a: "Our agent tracks which ad or campaign brought in each lead, booked call and purchase, and reports your buyers and revenue for each source every week. You can opt in, and Pragvance sets it up and runs it, so you don't set anything up.",
  },
];

function DepositButton({ className }: { className: string }) {
  return (
    <CheckoutButton
      product="done_for_you_deposit"
      className={className}
      ariaLabel="Pay $2,500 deposit for Done-for-You Complete Setup"
    >
      Pay $2,500 Deposit
    </CheckoutButton>
  );
}

function AnswerText({ text }: { text: string }) {
  const terms = "current site terms";
  const email = SITE.email;
  if (text.includes(terms)) {
    const [before, after] = text.split(terms);
    return (
      <>
        {before}
        <Link href="/terms" className="text-[color:var(--electric-bright)] hover:underline">
          {terms}
        </Link>
        {after}
      </>
    );
  }
  if (text.includes(email)) {
    const [before, after] = text.split(email);
    return (
      <>
        {before}
        <a href={`mailto:${email}`} className="text-[color:var(--electric-bright)] hover:underline">
          {email}
        </a>
        {after}
      </>
    );
  }
  return text;
}

function StepCard({ n, title, body, price }: { n: string; title: string; body: string; price?: string }) {
  const agentTitle = price && title.endsWith(" agent") ? title.slice(0, -"agent".length) : null;
  return (
    <article className="panel h-full p-6">
      <p className="text-2xl font-semibold text-[color:var(--gold)]">{n}</p>
      <h3 className="mt-2 text-lg font-semibold leading-snug text-[color:var(--text)]">
        {agentTitle ? (
          <>
            {agentTitle}
            <span className="whitespace-nowrap">
              agent <span className="text-sm font-semibold text-[color:var(--gold)]">{price}</span>
            </span>
          </>
        ) : (
          title
        )}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-[color:var(--text-muted)]">{body}</p>
    </article>
  );
}

export default function DoneForYouPage() {
  const service = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Done-for-You Complete Setup",
    serviceType: "Done-for-You AI agent setup",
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
        name: "Done-for-You one-time setup",
        price: "5000",
        priceCurrency: "USD",
        url: CANONICAL,
        description:
          "$5,000 one-time setup, paid as a $2,500 non-refundable deposit in week 1 and $2,500 at handover in week 4.",
      },
      {
        "@type": "Offer",
        name: "Done-for-You monthly support",
        price: "500",
        priceCurrency: "USD",
        url: CANONICAL,
        description:
          "$500 per month support after handover: monitoring and fixes, tuning as the business changes, one change request a month, a 30-minute monthly check-in, and email support.",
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
      { "@type": "ListItem", position: 2, name: "Done-for-You Complete Setup", item: CANONICAL },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(service) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />

      <section className="section-pad mx-auto max-w-6xl py-12 md:py-20">
        <p className={kicker}>Done-for-You</p>
        <h1 className="mt-3 max-w-3xl text-3xl font-semibold leading-tight text-[color:var(--text)] md:text-5xl">
          We build your AI department. You run your business.
        </h1>
        <p className="mt-4 max-w-3xl text-[color:var(--text-muted)] md:text-lg">
          About 30 days from an approved plan to handover. Pragvance sets up a Grok Bot department
          for your business. The scope, handover, and support terms are agreed before work begins.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <DepositButton className={btnGold} />
          <a href="#setup" className={btnGhost}>
            See what&apos;s included
          </a>
        </div>
        <p className="mt-4 max-w-xl text-sm text-[color:var(--text-muted)]">
          {PRICING.doneForYou.setup} one-time setup plus {PRICING.doneForYou.support}/month support.
          Paid as a $2,500 deposit in week 1 and $2,500 at handover in week 4.
        </p>
      </section>

      <section id="included" className="section-pad mx-auto max-w-6xl scroll-mt-24 pb-16 md:pb-20">
        <p className={kicker}>What you walk away with</p>
        <h2 className={heading}>Up to 5 agents, tools, and a handover</h2>
        <div className="mt-10 grid grid-cols-1 items-stretch gap-5 md:grid-cols-2 desk:grid-cols-4">
          {WALK_AWAY.map((item, index) => (
            <StepCard key={item.title} n={String(index + 1)} title={item.title} body={item.body} price={item.price} />
          ))}
        </div>
      </section>

      <section id="setup" className="scroll-mt-24 border-y border-[color:var(--line)] bg-[color:var(--bg-space)]">
        <div className="section-pad mx-auto max-w-6xl py-16 md:py-20">
          <p className={kicker}>About 30 days</p>
          <h2 className={heading}>The {PRICING.doneForYou.setup} setup</h2>
          <p className="mt-4 max-w-3xl text-[color:var(--text-muted)]">
            Nothing is built until you approve the written plan.
          </p>
          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
            {SETUP.map((item, index) => (
              <StepCard key={item.title} n={String(index + 1)} title={item.title} body={item.body} />
            ))}
          </div>

          <h3 className="mt-16 text-2xl font-semibold text-[color:var(--text)] md:text-3xl">Four weeks</h3>
          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {WEEKS.map((step, index) => (
              <StepCard key={step.week} n={String(index + 1)} title={step.week} body={step.body} />
            ))}
          </div>
        </div>
      </section>

      <section id="ad-tracking" className="section-pad mx-auto max-w-6xl scroll-mt-24 py-16 md:py-20">
        <p className={kicker}>Ad tracking</p>
        <h2 className={heading}>Know exactly which ad brought you each buyer</h2>
        <div className="gold-glow mt-8 rounded-2xl border border-[color:var(--gold)] bg-[color:var(--bg-panel)] p-6 md:p-8">
          <p className="text-base leading-relaxed text-[color:var(--text)] md:text-lg">{TRACKING_CALLOUT}</p>
        </div>
        <p className="mt-6 max-w-3xl text-[color:var(--text-muted)] md:text-lg">
          Most businesses can tell you how many clicks they got. Few can tell you which ad produced
          the person who paid. When you opt in, Pragvance sets up source tracking from first click to
          payment.
        </p>

        <h3 className="mt-16 text-2xl font-semibold text-[color:var(--text)] md:text-3xl">How we track it</h3>
        <div className="mt-10 grid grid-cols-1 items-stretch gap-5 md:grid-cols-2 lg:grid-cols-3">
          {TRACKING_STEPS.map((step, index) => (
            <StepCard key={step.title} n={String(index + 1)} title={step.title} body={step.body} />
          ))}
        </div>

        <h3 className="mt-16 text-2xl font-semibold text-[color:var(--text)] md:text-3xl">
          What you get every week
        </h3>
        <p className="mt-4 max-w-3xl leading-relaxed text-[color:var(--text-muted)]">
          Our agent matches leads, bookings and payments by email. It credits each buyer to the ad or
          channel that first brought them in, then totals buyers and revenue for each source. Your
          weekly report also shows the share of leads who buy for each source, and the median number of
          days from first visit to purchase.
        </p>
        <p className="mt-4 text-sm leading-relaxed text-[color:var(--text-muted)]">
          Tracking applies where you use supported tools: GoHighLevel, Stripe and Calendly.
        </p>
      </section>

      <section id="support" className="section-pad mx-auto max-w-6xl scroll-mt-24 border-t border-[color:var(--line)] py-16 md:py-20">
        <p className={kicker}>After handover</p>
        <h2 className={heading}>
          {PRICING.doneForYou.support}/month support, and what is not included
        </h2>
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          <article className="panel p-6">
            <h3 className="text-xl font-semibold text-[color:var(--text)]">Support each month</h3>
            <ul className="mb-6 mt-5 space-y-2 text-sm text-[color:var(--text)]">
              {SUPPORT.map((item) => (
                <li key={item} className="flex gap-2">
                  <span aria-hidden className="text-[#e8bd63]">
                    ✓
                  </span>
                  <span>{item}</span>
                </li>
              ))}
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  className="inline-flex min-h-11 items-center gap-2 text-sm text-[color:var(--electric-bright)] hover:underline"
                >
                  <span aria-hidden className="text-[#e8bd63]">
                    ✓
                  </span>
                  <span>Email support at {SITE.email}</span>
                </a>
              </li>
            </ul>
          </article>
          <article className="panel p-6">
            <h3 className="text-xl font-semibold text-[color:var(--text)]">Not included</h3>
            <ul className="mb-6 mt-5 space-y-2 text-sm text-[color:var(--text)]">
              {NOT_INCLUDED.map((item) => (
                <li key={item} className="flex gap-2">
                  <span aria-hidden className="text-[color:var(--text-muted)]">
                    –
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </section>

      <section id="compare" className="scroll-mt-24 border-y border-[color:var(--line)] bg-[color:var(--bg-space)]">
        <div className="section-pad mx-auto max-w-6xl py-16 md:py-20">
          <p className={kicker}>Other ways to work with us</p>
          <h2 className={heading}>Compare the ways to work with us</h2>
          <div className="mt-10 overflow-x-auto rounded-2xl border border-[color:var(--line)]">
            <table className="w-full border-collapse text-left">
              <thead className="bg-[color:var(--bg-panel)] text-xs font-semibold uppercase tracking-wide text-[color:var(--gold)] max-md:hidden">
                <tr>
                  <th scope="col" className="px-4 py-3">
                    Offer
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Price
                  </th>
                  <th scope="col" className="px-4 py-3">
                    How you work with us
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-[color:var(--line)] max-md:block">
                  <td className="px-4 py-4 align-top text-sm max-md:block">
                    <span className="mb-1 block text-xs font-semibold uppercase tracking-wide text-[color:var(--gold)] md:hidden">
                      Offer
                    </span>
                    <Link href="/aiworkforce" className="inline-flex min-h-11 items-center font-semibold text-[color:var(--electric-bright)] hover:underline">
                      AI Workforce
                    </Link>
                  </td>
                  <td className="px-4 py-4 align-top text-sm text-[color:var(--text)] max-md:block">
                    <span className="mb-1 block text-xs font-semibold uppercase tracking-wide text-[color:var(--gold)] md:hidden">
                      Price
                    </span>
                    {PRICING.aiWorkforce.short}
                  </td>
                  <td className="px-4 py-4 align-top text-sm text-[color:var(--text-muted)] max-md:block">
                    <span className="mb-1 block text-xs font-semibold uppercase tracking-wide text-[color:var(--gold)] md:hidden">
                      How you work with us
                    </span>
                    You build
                  </td>
                </tr>
                <tr className="border-t border-[color:var(--line)] max-md:block">
                  <td className="px-4 py-4 align-top text-sm font-semibold text-[color:var(--text)] max-md:block">
                    <span className="mb-1 block text-xs font-semibold uppercase tracking-wide text-[color:var(--gold)] md:hidden">
                      Offer
                    </span>
                    Done-for-You
                  </td>
                  <td className="px-4 py-4 align-top text-sm text-[color:var(--text)] max-md:block">
                    <span className="mb-1 block text-xs font-semibold uppercase tracking-wide text-[color:var(--gold)] md:hidden">
                      Price
                    </span>
                    {PRICING.doneForYou.setup} + {PRICING.doneForYou.support}/month
                  </td>
                  <td className="px-4 py-4 align-top text-sm text-[color:var(--text-muted)] max-md:block">
                    <span className="mb-1 block text-xs font-semibold uppercase tracking-wide text-[color:var(--gold)] md:hidden">
                      How you work with us
                    </span>
                    We build
                  </td>
                </tr>
                <tr className="border-t border-[color:var(--line)] max-md:block">
                  <td className="px-4 py-4 align-top text-sm max-md:block">
                    <span className="mb-1 block text-xs font-semibold uppercase tracking-wide text-[color:var(--gold)] md:hidden">
                      Offer
                    </span>
                    <Link
                      href="/contact?interest=custom#contact"
                      className="inline-flex min-h-11 items-center font-semibold text-[color:var(--electric-bright)] hover:underline"
                    >
                      Custom App / Saas
                    </Link>
                  </td>
                  <td className="px-4 py-4 align-top text-sm text-[color:var(--text)] max-md:block">
                    <span className="mb-1 block text-xs font-semibold uppercase tracking-wide text-[color:var(--gold)] md:hidden">
                      Price
                    </span>
                    {PRICING.custom.label}
                  </td>
                  <td className="px-4 py-4 align-top text-sm text-[color:var(--text-muted)] max-md:block">
                    <span className="mb-1 block text-xs font-semibold uppercase tracking-wide text-[color:var(--gold)] md:hidden">
                      How you work with us
                    </span>
                    Quoted
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section id="faq" className="section-pad mx-auto max-w-6xl scroll-mt-24 py-16 md:py-20">
        <p className={kicker}>Questions</p>
        <h2 className={heading}>FAQ</h2>
        <div className="mt-8 max-w-3xl space-y-3">
          {FAQ.map((item, index) => (
            <details key={item.q} className="panel group px-5 py-2" open={index === 0}>
              <summary className="flex min-h-11 cursor-pointer list-none items-center py-3 font-medium text-[color:var(--text)] marker:content-none [&::-webkit-details-marker]:hidden">
                <span className="flex w-full items-start justify-between gap-4">
                  <span>{item.q}</span>
                  <span aria-hidden className="text-[color:var(--gold-bright)] transition group-open:rotate-45">
                    +
                  </span>
                </span>
              </summary>
              <p className="mb-4 text-sm leading-relaxed text-[color:var(--text-muted)]">
                <AnswerText text={item.a} />
              </p>
            </details>
          ))}
        </div>
      </section>

      <section id="deposit" className="section-pad mx-auto max-w-6xl scroll-mt-24 py-16 text-center md:py-20">
        <p className={kicker}>Next step</p>
        <h2 className={heading}>Start with a $2,500 deposit</h2>
        <p className="mx-auto mt-4 max-w-2xl text-[color:var(--text-muted)]">
          The balance of $2,500 is due at handover in week 4. The $2,500 deposit is non-refundable
          under the{" "}
          <Link href="/terms" className="text-[color:var(--electric-bright)] hover:underline">
            current site terms
          </Link>
          .
        </p>
        <div className="mt-8 flex justify-center">
          <DepositButton className={btnGold} />
        </div>
      </section>
    </>
  );
}
