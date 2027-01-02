import type { Metadata } from "next";
import Link from "next/link";
import AiAgentsHero from "@/components/AiAgentsHero";
import GrokBotNote from "@/components/GrokBotNote";
import CtaButtons from "@/components/CtaButtons";
import Faq from "@/components/Faq";
import HeroCarousel from "@/components/HeroCarousel";
import StartHereLink from "@/components/StartHereLink";
import { PRODUCT_PAGES } from "@/lib/pricing";
import { ASSESSMENT_SCORE_MAX, QUESTIONS } from "@/lib/assessment-questions";
import { AI_INTELLECTUAL_CAPITAL_URL, BRAND_OG, DESKS, SITE } from "@/lib/site";

const HOME_TITLE = "Pragvance — AI Agents and Automation for Small Businesses";
const HOME_DESCRIPTION =
  "Pragvance helps small businesses build AI agent teams with Grok Bot. AI Workforce training from $50/month, or Done-for-You setup.";

export const metadata: Metadata = {
  title: { absolute: HOME_TITLE },
  description: HOME_DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    url: SITE.url,
    siteName: SITE.name,
    locale: "en_US",
    type: "website",
    images: [BRAND_OG],
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: [BRAND_OG.url],
  },
};

const DEPARTMENT = [
  {
    index: "01",
    title: "Roles",
    body: "Name who does what: triage, research, drafting, QA — clear ownership.",
  },
  {
    index: "02",
    title: "Skills",
    body: "Give each agent the playbooks and judgment calls that match the role.",
  },
  {
    index: "03",
    title: "Tools",
    body: "Connect inbox, docs, CRM, or your stack so work leaves the chat window.",
  },
  {
    index: "04",
    title: "Routines",
    body: "Schedule the loops: daily triage, weekly briefs, post-call notes.",
  },
] as const;

export default function HomePage() {
  return (
    <div className="home-page">
      <AiAgentsHero />

      {/* AI Workforce carousel (components/HeroCarousel.tsx) */}
      <section className="relative overflow-x-clip bg-[color:var(--home-navy)]" aria-label="AI Workforce">
        <HeroCarousel />
        <div className="relative z-10 border-t border-[color:var(--home-line)] bg-[color:var(--home-void)]">
          <div className="section-pad mx-auto flex max-w-6xl flex-col gap-5 py-8 md:flex-row md:items-center md:justify-between md:py-10">
            <div className="max-w-2xl">
              <p className="home-kicker">Pragvance.ai</p>
              <h2 className="mt-2 text-[1.75rem] font-semibold leading-snug text-[color:var(--home-ink)] md:text-[2.15rem]">
                Practical AI. Built to advance your business.
              </h2>
              <p className="mt-2 text-base text-[color:var(--home-muted)]">
                Staff a Grok Bot department — roles, skills, tools, and routines — so agents work
                together on your real work.
              </p>
            </div>
            <CtaButtons className="shrink-0" />
          </div>
        </div>
      </section>

      <div className="border-t border-[color:var(--home-line)] bg-[color:var(--home-void)]">
        <div className="section-pad mx-auto flex max-w-6xl py-3">
          <a
            href={AI_INTELLECTUAL_CAPITAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center rounded-full border border-[color:var(--home-gold)] px-4 py-2 text-sm font-semibold text-[color:var(--home-gold)] transition hover:bg-[color:rgba(212,168,90,0.12)]"
          >
            AI Intellectual Capital
          </a>
        </div>
      </div>

      {/* HOW A DEPARTMENT WORKS */}
      <section
        id="department"
        className="home-section bg-[color:var(--home-navy)]"
        aria-labelledby="dept-heading"
      >
        <div className="section-pad mx-auto max-w-6xl py-16 md:py-20">
          <h2
            id="dept-heading"
            className="text-[1.75rem] font-semibold text-[color:var(--home-ink)] md:text-[2.15rem]"
          >
            How a department works
          </h2>
          <p className="mt-4 max-w-2xl text-base text-[color:var(--home-muted)]">
            Chat is a single seat. A department is a roster — each agent with a job, skills, tools,
            and a routine you can run every week.
          </p>
          <div className="mt-10 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
            {DEPARTMENT.map((card) => (
              <article key={card.title} className="home-card flex h-full flex-col p-5">
                <p className="font-mono text-xs tracking-[0.18em] text-[color:var(--home-gold)]">
                  {card.index}
                </p>
                <h3 className="mt-3 text-lg font-semibold text-[color:var(--home-ink)]">
                  {card.title}
                </h3>
                <p className="mt-2 text-base leading-relaxed text-[color:var(--home-muted)]">
                  {card.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* LIVE OFFERS */}
      <section
        id="offers"
        className="home-section bg-[color:var(--home-void)]"
        aria-labelledby="offers-heading"
      >
        <div className="section-pad mx-auto max-w-6xl py-16 md:py-20">
          <h2
            id="offers-heading"
            className="text-[1.75rem] font-semibold text-[color:var(--home-ink)] md:text-[2.15rem]"
          >
            Live offers
          </h2>
          <div className="mt-6">
            <GrokBotNote
              boxClass="home-card"
              accent="text-[color:var(--home-gold)]"
            />
          </div>
          <div className="mt-8 max-w-xl">
            <article className="home-card flex h-full flex-col p-6 md:p-8">
              <p className="home-kicker">Primary</p>
              <h3 className="mt-2 text-2xl font-semibold text-[color:var(--home-ink)]">
                AI Workforce
              </h3>
              <p className="mt-1 text-3xl font-semibold text-[color:var(--home-gold)]">
                {SITE.swarmPrice}
              </p>
              <ul className="mt-4 space-y-2 text-base text-[color:var(--home-muted)]">
                <li>
                  <span className="home-lead">Weekly live training</span> to build a Grok Bot agent
                  team for your business.
                </li>
                <li>
                  <span className="home-lead">First bot → roles</span> → agents that work together.
                </li>
                <li>
                  <span className="home-lead">Classroom + community on Whop.</span> We teach; you
                  build on your real work.
                </li>
              </ul>
              <a
                href={SITE.workforceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex min-h-11 items-center justify-center rounded-full bg-[color:var(--home-gold)] px-6 py-3 text-base font-semibold text-[#1a1206] transition hover:bg-[color:var(--gold-bright)]"
              >
                Join AI Workforce — {SITE.swarmPrice}
              </a>
              <StartHereLink href={PRODUCT_PAGES.aiWorkforce} label="AI Workforce" />
            </article>
          </div>
          <p className="mt-6 text-center text-base text-[color:var(--home-muted)]">
            Compare every option — including Done-for-You setup —{" "}
            <Link href="/pricing" className="inline-flex min-h-11 items-center font-semibold text-[color:var(--electric-bright)] hover:underline">
              see pricing
            </Link>
            .
          </p>
        </div>
      </section>

      {/* DONE-FOR-YOU */}
      <section
        id="done-for-you"
        className="home-section bg-[color:var(--home-navy)]"
        aria-labelledby="dfy-home-heading"
      >
        <div className="section-pad mx-auto max-w-6xl py-16 md:py-20">
          <h2
            id="dfy-home-heading"
            className="text-[1.75rem] font-semibold text-[color:var(--home-ink)] md:text-[2.15rem]"
          >
            AI agents for customer inquiries and lead follow-up
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[color:var(--home-muted)]">
            Pragvance maps how your team handles inquiries and prepares agents around that process.
            For example, one agent sorts incoming email, another qualifies new leads, and another
            prepares follow-ups. Nothing goes to your customers without your approval.
          </p>
          <Link
            href="/done-for-you"
            className="mt-6 inline-flex min-h-11 items-center text-base font-semibold text-[color:var(--home-gold)] hover:underline"
          >
            See Done-for-You setup
          </Link>
        </div>
      </section>

      {/* AGENT OS */}
      <section
        id="agent-os"
        className="home-section bg-[color:var(--home-void)]"
        aria-labelledby="agent-os-heading"
      >
        <div className="section-pad mx-auto max-w-6xl py-16 md:py-20">
          <h2
            id="agent-os-heading"
            className="text-[1.75rem] font-semibold text-[color:var(--home-ink)] md:text-[2.15rem]"
          >
            Agent OS
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[color:var(--home-muted)]">
            Pragvance sets up and runs your AI agent team on a dashboard with a goal, roles, budgets,
            a work log, and a morning update.
          </p>
          <Link
            href="/agentos"
            className="mt-6 inline-flex min-h-11 items-center text-base font-semibold text-[color:var(--home-gold)] hover:underline"
          >
            See Agent OS
          </Link>
        </div>
      </section>

      {/* AI ASSESSMENT */}
      <section
        id="ai-assessment"
        className="home-section bg-[color:var(--home-navy)]"
        aria-labelledby="rc-heading"
      >
        <div className="section-pad mx-auto max-w-6xl py-16 md:py-20">
          <div className="grid items-stretch gap-4 md:grid-cols-[1.2fr_1fr] md:gap-6">
            <div className="home-card flex h-full flex-col p-6 md:p-8">
              <h2
                id="rc-heading"
                className="text-[1.75rem] font-semibold text-[color:var(--home-ink)] md:text-[2.15rem]"
              >
                AI Assessment
              </h2>
              <p className="mt-4 text-base text-[color:var(--home-muted)]">
                A free {QUESTIONS.length}-question diagnostic (0–{ASSESSMENT_SCORE_MAX}) so you see where agents help and where they
                don’t — before you invest.
              </p>
              <Link
                href="/assessment"
                className="mt-6 inline-flex min-h-11 items-center justify-center self-start rounded-full bg-[color:var(--home-gold)] px-6 py-3 text-base font-semibold text-[#1a1206] hover:bg-[color:var(--gold-bright)]"
              >
                Take the AI Assessment
              </Link>
            </div>
            <div className="home-card flex h-full flex-col justify-center p-6">
              <p className="text-base text-[color:var(--home-muted)]">
                <span className="home-lead">Honest framing:</span> chat vs department, named desks,
                Weekly Meet process. No fake metrics or testimonials.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PORTFOLIO THIN */}
      <section
        id="portfolio"
        className="home-section bg-[color:var(--home-void)]"
        aria-labelledby="portfolio-heading"
      >
        <div className="section-pad mx-auto max-w-6xl py-16 md:py-20">
          <h2
            id="portfolio-heading"
            className="text-[1.75rem] font-semibold text-[color:var(--home-ink)] md:text-[2.15rem]"
          >
            Apps & Saas
          </h2>
          <p className="mt-4 max-w-2xl text-base text-[color:var(--home-muted)]">
            We turn a locked PRD into a shipped app — web or store — with an AI Guide in the loop
            so founders aren’t blocked waiting on a traditional PM.
          </p>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            <article className="home-card flex h-full flex-col p-6">
              <h3 className="text-xl font-semibold text-[color:var(--home-ink)]">MinutesIntel.ai</h3>
              <p className="mt-2 text-base text-[color:var(--home-muted)]">
                Meeting intelligence product on its own domain. Deep pricing and features live
                there — not a ten-product wall here.
              </p>
              <a
                href="https://whop.com/pragvance-ai/minutesintel/"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex min-h-11 items-center text-base text-[color:var(--electric-bright)] hover:underline"
              >
                Visit MinutesIntel.ai →
              </a>
              <StartHereLink
                href="https://whop.com/pragvance-ai/minutesintel/"
                label="MinutesIntel.ai"
                className="mt-3 block text-left"
              />
            </article>
            <article className="home-card flex h-full flex-col p-6">
              <h3 className="text-xl font-semibold text-[color:var(--home-ink)]">Your next build</h3>
              <p className="mt-2 text-base text-[color:var(--home-muted)]">
                Design + ship AI products for founders, ops, and L&D — when the work needs a
                product, not only agents.
              </p>
              <Link
                href="/contact?interest=custom#contact"
                className="mt-4 inline-flex min-h-11 items-center text-base text-[color:var(--electric-bright)] hover:underline"
              >
                Talk about your next app →
              </Link>
              <StartHereLink href={PRODUCT_PAGES.customApp} label="Custom App / Saas" className="mt-3 block text-left" />
            </article>
          </div>
          <Link
            href="/apps"
            className="mt-6 inline-flex min-h-11 items-center text-base text-[color:var(--home-gold)] hover:underline"
          >
            See products
          </Link>
        </div>
      </section>

      {/* WEEKLY MEET */}
      <section
        id="weekly-meet"
        className="home-section bg-[color:var(--home-navy)]"
        aria-labelledby="meet-heading"
      >
        <div className="section-pad mx-auto max-w-6xl py-16 md:py-20">
          <h2
            id="meet-heading"
            className="text-[1.75rem] font-semibold text-[color:var(--home-ink)] md:text-[2.15rem]"
          >
            Weekly Meet — honest proof
          </h2>
          <p className="mt-4 max-w-2xl text-base text-[color:var(--home-muted)]">
            Face-to-cam process, built with Grok Bot. Named desks you can staff — not invented
            member counts or testimonials.
          </p>
          <div className="mt-10 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
            {DESKS.map((desk) => (
              <article key={desk.name} className="home-card flex h-full flex-col p-5">
                <h3 className="font-semibold text-[color:var(--home-ink)]">{desk.name}</h3>
                <p className="mt-2 text-base text-[color:var(--home-muted)]">{desk.blurb}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <div className="border-t border-[color:var(--home-line)] bg-[color:var(--home-void)]">
        <Faq />
      </div>
    </div>
  );
}
