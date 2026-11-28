import type { Metadata } from "next";
import Link from "next/link";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import CheckoutButton from "@/components/CheckoutButton";
import { PRICING } from "@/lib/pricing";
import { SITE } from "@/lib/site";

const PATH = "/done-for-you";
const TITLE = "Done-for-You AI Agent Setup";
const DESCRIPTION =
  "Done-for-You AI agent setup from Pragvance: up to 5 Grok Bot agents as one department. $5,000 one-time setup plus $500/month support, paid as a $2,500 deposit and $2,500 at handover.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  robots: { index: true, follow: true },
  alternates: { canonical: PATH },
  openGraph: {
    title: `${TITLE} | Pragvance`,
    description: DESCRIPTION,
    url: PATH,
    type: "website",
    images: [{ url: "/logo-lockup.png", alt: "Pragvance" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${TITLE} | Pragvance`,
    description: DESCRIPTION,
    images: ["/logo-lockup.png"],
  },
};

const depositBtn =
  "inline-flex min-h-11 w-full items-center justify-center rounded-full bg-[color:var(--gold)] px-6 py-3 text-center text-sm font-semibold text-black transition hover:bg-[color:var(--gold-bright)] gold-glow sm:w-auto";
const textLink =
  "font-semibold text-[color:var(--electric-bright)] underline-offset-2 hover:underline";

const TOP_THREE = [
  "Up to 5 Grok Bot agents, built as one department.",
  "Connections to your tools, plus 3 to 5 scheduled routines.",
  "An operating manual, two training sessions, handover, and a 30-day check-in.",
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
  { week: "Week 4", body: "Handover, manual, the final $2,500, and support starts." },
];

const SUPPORT = [
  "Monitoring and fixes",
  "Tuning as the business changes",
  "One change request a month",
  "A 30-minute check-in every month",
  `Email support at ${SITE.email}`,
];

const NOT_INCLUDED = [
  "Your Grok Bot / X subscription and other paid tools",
  "Custom apps",
  "Ad spend",
  "Sending or posting anything without your approval",
];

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

function Answer({ text }: { text: string }) {
  const terms = "current site terms";
  const email = SITE.email;
  if (text.includes(terms)) {
    const [before, after] = text.split(terms);
    return (
      <>
        {before}
        <Link href="/terms" className={`${textLink} inline-flex min-h-11 items-center`}>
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
        <a href={`mailto:${email}`} className={`${textLink} inline-flex min-h-11 items-center`}>
          {email}
        </a>
        {after}
      </>
    );
  }
  return text;
}

export default function DoneForYouPage() {
  const service = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Done-for-You Complete Setup",
    serviceType: "Done-for-You AI agent setup",
    description: DESCRIPTION,
    url: `${SITE.url}${PATH}`,
    provider: {
      "@type": "Organization",
      name: SITE.name,
      legalName: SITE.legal,
      url: SITE.url,
      email: SITE.email,
    },
    offers: [
      {
        "@type": "Offer",
        name: "Done-for-You one-time setup",
        price: "5000",
        priceCurrency: "USD",
        url: `${SITE.url}${PATH}`,
        description:
          "$5,000 one-time setup, paid as a $2,500 non-refundable deposit in week 1 and $2,500 at handover in week 4.",
      },
      {
        "@type": "Offer",
        name: "Done-for-You monthly support",
        price: "500",
        priceCurrency: "USD",
        url: `${SITE.url}${PATH}`,
        description:
          "$500 per month support after handover: monitoring and fixes, tuning as the business changes, one change request a month, a 30-minute monthly check-in, and email support.",
      },
    ],
  };

  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Done-for-You Complete Setup", path: PATH },
        ]}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(service) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />

      <article className="bg-[color:var(--bg-space)]">
        <header className="section-pad mx-auto max-w-6xl py-14 md:py-20">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-[color:var(--gold)]">
            Done-for-You Complete Setup
          </p>
          <div className="mt-4 grid items-start gap-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(18rem,0.8fr)]">
            <div>
              <h1 className="max-w-3xl text-3xl font-semibold leading-tight text-[color:var(--text)] md:text-5xl">
                We build your AI department. You run your business.
              </h1>
              <p className="mt-4 max-w-2xl text-[color:var(--text-muted)] md:text-lg">
                About 30 days from an approved plan to handover. Pragvance sets up a Grok Bot
                department for your business. The scope, handover, and support terms are agreed
                before work begins.
              </p>
              <ol className="mt-8 space-y-3">
                {TOP_THREE.map((item, index) => (
                  <li key={item} className="flex gap-3 text-sm leading-relaxed text-[color:var(--text)] md:text-base">
                    <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[color:var(--electric)] text-xs font-bold text-black">
                      {index + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="panel gold-glow p-6 md:p-8">
              <p className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                <span className="text-4xl font-bold text-[color:var(--gold)]">{PRICING.doneForYou.setup}</span>
                <span className="text-sm text-[color:var(--text-muted)]">one-time setup</span>
              </p>
              <p className="mt-2 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                <span className="text-sm text-[color:var(--text-muted)]">plus</span>
                <span className="text-2xl font-bold text-[color:var(--gold)]">{PRICING.doneForYou.support}</span>
                <span className="text-sm text-[color:var(--text-muted)]">/month support</span>
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[color:var(--text-muted)]">
                Paid as a $2,500 deposit in week 1 and $2,500 at handover in week 4.
              </p>
              <div className="mt-6">
                <DepositButton className={depositBtn} />
              </div>
            </div>
          </div>
        </header>

        <section
          id="setup"
          aria-labelledby="setup-heading"
          className="border-t border-[color:var(--line)]"
        >
          <div className="section-pad mx-auto max-w-6xl py-12 md:py-16">
            <h2 id="setup-heading" className="text-2xl font-semibold text-[color:var(--gold-bright)] md:text-3xl">
              The {PRICING.doneForYou.setup} setup
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[color:var(--text-muted)] md:text-base">
              About 30 days. Nothing is built until you approve the written plan.
            </p>
            <ol className="mt-8 grid gap-3 sm:grid-cols-2">
              {SETUP.map((item, index) => (
                <li key={item.title} className="panel flex gap-3 p-4">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[color:var(--gold)] text-xs font-bold text-black">
                    {index + 1}
                  </span>
                  <p className="text-sm leading-relaxed text-[color:var(--text-muted)]">
                    <span className="font-semibold text-[color:var(--text)]">{item.title}.</span> {item.body}
                  </p>
                </li>
              ))}
            </ol>

            <h3 className="mt-10 text-lg font-semibold text-[color:var(--text)]">Four weeks</h3>
            <ol className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {WEEKS.map((step) => (
                <li key={step.week} className="rounded-xl border border-[color:var(--line)] bg-[color:var(--bg-void)] p-4">
                  <p className="text-sm font-semibold text-[color:var(--electric-bright)]">{step.week}</p>
                  <p className="mt-1 text-sm leading-relaxed text-[color:var(--text-muted)]">{step.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section
          id="support"
          aria-labelledby="support-heading"
          className="border-t border-[color:var(--line)]"
        >
          <div className="section-pad mx-auto max-w-6xl py-12 md:py-16">
            <h2 id="support-heading" className="text-2xl font-semibold text-[color:var(--gold-bright)] md:text-3xl">
              {PRICING.doneForYou.support}/month support, and what is not included
            </h2>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              <div className="panel p-5 md:p-6">
                <h3 className="text-lg font-semibold text-[color:var(--text)]">Support each month</h3>
                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[color:var(--text-muted)]">
                  {SUPPORT.map((item) =>
                    item === `Email support at ${SITE.email}` ? (
                      <li key={item}>
                        <a
                          href={`mailto:${SITE.email}`}
                          className={`${textLink} inline-flex min-h-11 items-center gap-2`}
                        >
                          <span aria-hidden className="text-[color:var(--gold)]">✓</span>
                          <span>Email support at {SITE.email}</span>
                        </a>
                      </li>
                    ) : (
                      <li key={item} className="flex gap-2">
                        <span aria-hidden className="text-[color:var(--gold)]">✓</span>
                        <span>{item}</span>
                      </li>
                    ),
                  )}
                </ul>
              </div>
              <div className="panel p-5 md:p-6">
                <h3 className="text-lg font-semibold text-[color:var(--text)]">Not included</h3>
                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[color:var(--text-muted)]">
                  {NOT_INCLUDED.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span aria-hidden className="text-[color:var(--electric)]">–</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section
          id="compare"
          aria-labelledby="compare-heading"
          className="border-t border-[color:var(--line)]"
        >
          <div className="section-pad mx-auto max-w-6xl py-12 md:py-16">
            <h2 id="compare-heading" className="text-2xl font-semibold text-[color:var(--gold-bright)] md:text-3xl">
              Compare the ways to work with us
            </h2>
            <div className="mt-6 overflow-x-auto rounded-2xl border border-[color:var(--line)]">
              <table className="w-full border-collapse text-left">
                <thead className="bg-[color:var(--bg-panel)] text-xs font-semibold uppercase tracking-wide text-[color:var(--gold)] max-md:hidden">
                  <tr>
                    <th scope="col" className="px-4 py-3">Offer</th>
                    <th scope="col" className="px-4 py-3">Price</th>
                    <th scope="col" className="px-4 py-3">How you work with us</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-[color:var(--line)] max-md:block">
                    <td className="px-4 py-4 align-top text-sm max-md:block">
                      <span className="mb-1 block text-xs font-semibold uppercase tracking-wide text-[color:var(--gold)] md:hidden">
                        Offer
                      </span>
                      <Link href="/aiworkforce" className={`${textLink} inline-flex min-h-11 items-center`}>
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
                        className={`${textLink} inline-flex min-h-11 items-center`}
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

        <section id="faq" aria-labelledby="faq-heading" className="border-t border-[color:var(--line)]">
          <div className="section-pad mx-auto max-w-6xl py-12 md:py-16">
            <h2 id="faq-heading" className="text-2xl font-semibold text-[color:var(--gold-bright)] md:text-3xl">
              FAQ
            </h2>
            <div className="mt-6 space-y-3">
              {FAQ.map((item) => (
                <details key={item.q} className="panel group px-5">
                  <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 py-3 font-medium text-[color:var(--text)] marker:content-none [&::-webkit-details-marker]:hidden">
                    <span>{item.q}</span>
                    <span aria-hidden className="text-[color:var(--electric-bright)] transition group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="pb-4 text-sm leading-relaxed text-[color:var(--text-muted)]">
                    <Answer text={item.a} />
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </article>

      <section
        id="deposit"
        aria-labelledby="deposit-heading"
        className="border-t border-[color:var(--gold)] bg-[color:var(--bg-void)]"
      >
        <div className="section-pad mx-auto max-w-6xl py-14 md:py-16">
          <div className="panel gold-glow mx-auto max-w-2xl px-6 py-8 text-center md:px-10">
            <h2 id="deposit-heading" className="text-2xl font-semibold text-[color:var(--text)] md:text-3xl">
              Start with a $2,500 deposit
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[color:var(--text-muted)] md:text-base">
              The balance of $2,500 is due at handover in week 4. The $2,500 deposit is non-refundable
              under the{" "}
              <Link href="/terms" className={`${textLink} inline-flex min-h-11 items-center`}>
                current site terms
              </Link>
              .
            </p>
            <div className="mt-6 flex justify-center">
              <DepositButton className={depositBtn} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
