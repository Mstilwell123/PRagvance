import type { Metadata } from "next";
import Link from "next/link";
import { BRAND_OG, SITE } from "@/lib/site";

const CANONICAL = "https://pragvance.ai/agentos";
const TITLE = "Agent OS — Set Up an AI Agent Team";
const DESCRIPTION =
  "Agent OS is a Pragvance service for setting up an AI agent team. Pragvance sets up and runs your AI agent team on a dashboard with goals, roles, budgets, and a full work log.";

const BOOK_HREF = "/contact";
const BOOK_LABEL = "Book a Free AI Agent Call";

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

const btnGold =
  "inline-flex min-h-11 items-center justify-center rounded-full bg-[color:var(--gold)] px-6 py-3 text-center text-sm font-semibold text-[#08111d] transition hover:bg-[color:var(--gold-bright)]";
const btnGhost =
  "inline-flex min-h-11 items-center justify-center rounded-full border border-[color:var(--line)] px-6 py-3 text-center text-sm font-semibold text-[color:var(--text)] transition hover:bg-[color:var(--bg-panel)]";
const kicker = "text-xs font-medium uppercase tracking-[0.2em] text-[color:var(--gold-bright)]";
const heading = "mt-3 text-2xl font-semibold leading-snug text-[color:var(--text)] md:text-4xl";

const STEPS = [
  {
    title: "Set the business goal",
    body: "You name the outcome the company is working toward. Every role and assignment traces back to that goal.",
  },
  {
    title: "Hire agents into roles",
    body: "Start with Grok Bot, or bring your own AI such as Claude, Codex, Cursor, or OpenClaw, into a structure with jobs and reporting lines. Bring your own AI comes with a disclaimer (TBD).",
  },
  {
    title: "Sit on the board",
    body: "You approve strategy, hires, and budgets. The team works inside the limits you set.",
  },
] as const;

const RUNS = [
  {
    title: "Work starts on time",
    body: "Agents wake on a schedule or when work is assigned, then pick up the next task.",
  },
  {
    title: "Budgets stop the spend",
    body: "When an agent hits its budget, it pauses automatically until you decide what happens next.",
  },
  {
    title: "Every action is logged",
    body: "Every task, tool call, and decision is logged, so you can see what ran and why.",
  },
  {
    title: "Many companies, one place",
    body: "One deployment can run many separate companies, each with its own goal, roster, and books.",
  },
] as const;

const PILLARS = [
  {
    title: "Task manager for agents",
    lead: "Declare the intent. Agents do the work. You verify the output.",
    points: [
      "Tasks stay attached to the goal, so work does not live in a chat thread.",
      "Approvals and review gates keep a person in the loop before work moves on.",
      "Agents act as proactive coworkers: they pick up assigned work and keep it moving.",
      "Routines and workflows are auditable, so you can see what ran and who signed off.",
      "Verification uses diffs, screenshots, and tests, so you check the output, not a promise.",
    ],
  },
  {
    title: "Org chart for agents",
    lead: "Roles, permissions, and boundaries for humans and agents.",
    points: [
      "A mixed human and agent org chart puts people and agents on the same map.",
      "Each role has clear responsibilities, so work has an owner.",
      "Delegation and specialization keep the right job with the right agent.",
      "Governance decides who can do what, including hires, spend, and approvals.",
      "Scoped secrets and company boundaries keep access inside the company that needs it.",
    ],
  },
  {
    title: "Agent training",
    lead: "Design, train, and evaluate the AI employees.",
    points: [
      "A skill studio holds shared skills the whole organization can use.",
      "Evals and saved test runs show whether an agent still does the job.",
      "Learning loops and quality checks catch weak output before it ships.",
      "Performance reviews for agents make the standard visible.",
      "Skill version history and restore let you roll back a skill that drifted.",
      "Reusable team templates stand up the next company faster.",
    ],
  },
  {
    title: "The operating system",
    lead: "The infrastructure that makes the work run.",
    points: [
      "A cross-provider runtime lets you use any model and any agent.",
      "Sandboxing keeps agent work contained.",
      "Integrations and MCP servers connect the tools the team already uses.",
      "Sign-on, governance, role-based access, and cost controls keep the company in bounds.",
      "Data privacy and internal trace collection stay inside the company.",
      "Personal and shared app connections cover both individual and team tools.",
      "Run history with opt-in tracing records what happened when you choose to keep it.",
    ],
  },
] as const;

const NOT_ITEMS = [
  {
    title: "Not just a chatbot",
    body: "Conversations stay attached to tasks, plans, decisions, and outputs.",
  },
  {
    title: "Not an agent framework",
    body: "We don't tell you how to build agents. We tell you how to run a company made of them.",
  },
  {
    title: "Not just a workflow builder",
    body: "Routines operate within an organization, with roles, goals, budgets, and governance.",
  },
  {
    title: "Not a prompt manager",
    body: "Agents bring their own prompts, models, and runtimes. Agent OS manages the organization they work in.",
  },
  {
    title: "Not limited to one agent",
    body: "Start with one agent and grow into a team with shared skills, delegation, and review.",
  },
  {
    title: "Not only for code review",
    body: "Coding and pull request review fit alongside research, operations, content, and other work.",
  },
] as const;

const FAQ = [
  {
    q: "What is Agent OS?",
    a: "Agent OS is a Pragvance service. It is a dashboard that runs a team of AI agents like a company, with a goal, roles, reporting lines, budgets, and a full work log.",
  },
  {
    q: "Does Agent OS mean I have to run the software myself?",
    a: "No. Pragvance sets up and runs your AI agent team. You stay on the board: you approve strategy, hires, and budgets.",
  },
  {
    q: "Who approves the work?",
    a: "You do. The owner acts as the board and approves strategy, hires, and budgets before the team spends against them.",
  },
  {
    q: "Can I bring my own AI keys?",
    a: "Yes. Agent OS uses the AI keys you already have, so the agents run on your accounts.",
  },
  {
    q: "How is Agent OS different from Done For You?",
    a: "Done For You maps how your business already works and sets up agents around that process. Agent OS gives a company a standing team of AI agents, with roles, reporting lines, budgets, and a dashboard. Both are Pragvance services.",
  },
] as const;

function BookCall({ className }: { className: string }) {
  return (
    <Link href={BOOK_HREF} className={className}>
      {BOOK_LABEL}
    </Link>
  );
}

function jsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export default function AgentOsPage() {
  const service = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Agent OS",
    serviceType: "AI agent team setup",
    description: DESCRIPTION,
    url: CANONICAL,
    provider: {
      "@type": "Organization",
      name: SITE.name,
      legalName: SITE.legal,
      url: SITE.url,
      email: SITE.email,
    },
    areaServed: "US",
    audience: {
      "@type": "BusinessAudience",
      audienceType: "Companies setting up an AI agent team",
    },
  };

  const webPage = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: TITLE,
    description: DESCRIPTION,
    url: CANONICAL,
    isPartOf: {
      "@type": "WebSite",
      name: SITE.name,
      url: SITE.url,
    },
    about: {
      "@type": "Service",
      name: "Agent OS",
    },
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
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE.url}/` },
      { "@type": "ListItem", position: 2, name: "Agent OS", item: CANONICAL },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(service) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(webPage) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(faqLd) }} />

      <section className="section-pad mx-auto max-w-6xl pt-12 pb-10 md:pt-20 md:pb-12" aria-labelledby="agentos-heading">
        <p className={kicker}>Agent OS</p>
        <h1
          id="agentos-heading"
          className="mt-3 max-w-3xl text-3xl font-semibold leading-tight text-[color:var(--text)] md:text-5xl"
        >
          Agent OS: run your AI agents like a company
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-[color:var(--text-muted)] md:text-lg">
          Companies coming online often do not know how to set up AI agents. Agent OS gives that work a
          real backbone: a goal, roles, budgets, and a record of what happened. Pragvance sets up and
          runs your AI agent team.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <BookCall className={`${btnGold} w-full sm:w-auto`} />
          <Link href="/done-for-you" className={`${btnGhost} w-full sm:w-auto`}>
            See Done For You
          </Link>
        </div>
      </section>

      <section
        id="what-it-is"
        className="scroll-mt-24 border-y border-[color:var(--line)] bg-[color:var(--bg-space)]"
        aria-labelledby="what-heading"
      >
        <div className="section-pad mx-auto max-w-6xl py-16 md:py-20">
          <p className={kicker}>The service</p>
          <h2 id="what-heading" className={heading}>
            A dashboard that runs a team of AI agents like a company
          </h2>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[color:var(--text-muted)] md:text-lg">
            Agent OS is where the team lives. You see the goal, the roster, the work in flight, and the
            spend in one place. Pragvance sets up and runs the client&apos;s AI agent team, so
            &ldquo;OS&rdquo; does not mean you have to become the operator.
          </p>
          <div className="mt-10 grid grid-cols-1 items-stretch gap-5 md:grid-cols-3">
            {STEPS.map((step, index) => (
              <article key={step.title} className="panel h-full min-w-0 p-6">
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-[color:var(--gold-bright)]">
                  Step {index + 1}
                </p>
                <h3 className="mt-3 text-lg font-semibold leading-snug text-[color:var(--text)]">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[color:var(--text-muted)]">{step.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="structure"
        className="section-pad mx-auto max-w-6xl scroll-mt-24 py-16 md:py-20"
        aria-labelledby="structure-heading"
      >
        <p className={kicker}>Structure</p>
        <h2 id="structure-heading" className={heading}>
          Hire agents into roles and reporting lines
        </h2>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-[color:var(--text-muted)] md:text-lg">
          You set a business goal, then hire agents into a structure with roles and reporting lines.
          Examples include Claude, Codex, Cursor, and OpenClaw. Each agent has a job. Each job reports
          up the line. The owner acts as the board, approving strategy, hires, and budgets.
        </p>
        <div
          className="panel mt-10 max-w-3xl p-6"
          role="note"
          aria-label="Example company structure"
        >
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-[color:var(--gold-bright)]">
            Example only
          </p>
          <ol className="mt-4 space-y-3 text-sm leading-relaxed text-[color:var(--text)]">
            <li className="rounded-xl border border-[color:var(--gold)] bg-[color:var(--bg-elevated)] px-4 py-3">
              Board — you approve strategy, hires, and budgets
            </li>
            <li className="ml-0 rounded-xl border border-[color:var(--line)] px-4 py-3 md:ml-6">
              Lead agent — turns the goal into work and reporting
            </li>
            <li className="ml-0 rounded-xl border border-[color:var(--line)] px-4 py-3 md:ml-12">
              Working agents — Claude, Codex, Cursor, OpenClaw, each with one role
            </li>
          </ol>
          <p className="mt-4 text-sm leading-relaxed text-[color:var(--text-muted)]">
            Your roster is chosen for your business. This is a picture of the structure, not a fixed menu.
          </p>
        </div>
      </section>

      <section
        id="how-it-runs"
        className="scroll-mt-24 border-y border-[color:var(--line)] bg-[color:var(--bg-space)]"
        aria-labelledby="runs-heading"
      >
        <div className="section-pad mx-auto max-w-6xl py-16 md:py-20">
          <p className={kicker}>Day to day</p>
          <h2 id="runs-heading" className={heading}>
            How the team runs
          </h2>
          <p className="mt-4 max-w-3xl leading-relaxed text-[color:var(--text-muted)]">
            Agents wake on a schedule or when work is assigned, and pause automatically when they hit
            their budget. Every task, tool call, and decision is logged. You bring your own AI keys.
          </p>
          <div className="mt-10 grid grid-cols-1 items-stretch gap-5 md:grid-cols-2">
            {RUNS.map((item) => (
              <article key={item.title} className="panel h-full min-w-0 p-6">
                <h3 className="text-lg font-semibold leading-snug text-[color:var(--text)]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[color:var(--text-muted)]">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="setup"
        className="section-pad mx-auto max-w-6xl scroll-mt-24 py-16 md:py-20"
        aria-labelledby="setup-heading"
      >
        <p className={kicker}>Pragvance runs it</p>
        <h2 id="setup-heading" className={heading}>
          Setting up an AI agent team, done with you
        </h2>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-[color:var(--text-muted)] md:text-lg">
          Agent OS sits alongside Done For You as a Pragvance service. We set the company up, hire the
          agents into their roles, and keep the dashboard running. You approve the strategy, the hires,
          and the budgets. Pragvance sets up and runs your AI agent team.
        </p>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-[color:var(--text-muted)] md:text-lg">
          One deployment can run many separate companies. Bring your own AI keys. The work stays on
          your accounts, and the log stays with the company that did it.
        </p>
        <div className="panel mt-10 max-w-3xl p-6" role="note" aria-label="Set up">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-[color:var(--gold-bright)]">
            Set up
          </p>
          <p className="mt-4 text-sm leading-relaxed text-[color:var(--text-muted)]">
            Setup includes our Process Work. We digitize your workflow, step by step, so your agents know exactly how to accomplish the work. We take a detailed process of how you work, then we automate the workflow with AI agents.
          </p>
        </div>
      </section>

      <section
        id="pillars"
        className="scroll-mt-24 border-y border-[color:var(--line)] bg-[color:var(--bg-space)]"
        aria-labelledby="pillars-heading"
      >
        <div className="section-pad mx-auto max-w-6xl py-16 md:py-20">
          <p className={kicker}>Four pillars</p>
          <h2 id="pillars-heading" className={heading}>
            Four things have to work
          </h2>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[color:var(--text-muted)] md:text-lg">
            For a team of AI agents to actually produce, the tasks, the org, the training, and the
            infrastructure all have to work. Miss one, and the team stalls.
          </p>
          <div className="mt-10 grid grid-cols-1 items-stretch gap-5 md:grid-cols-2">
            {PILLARS.map((pillar, index) => (
              <article key={pillar.title} className="panel h-full min-w-0 p-6">
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-[color:var(--gold-bright)]">
                  Pillar {index + 1}
                </p>
                <h3 className="mt-3 text-lg font-semibold leading-snug text-[color:var(--text)]">{pillar.title}</h3>
                <p className="mt-2 text-sm font-medium leading-relaxed text-[color:var(--text)]">{pillar.lead}</p>
                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[color:var(--text-muted)]">
                  {pillar.points.map((point) => (
                    <li key={point} className="flex gap-2">
                      <span aria-hidden className="mt-0.5 text-[color:var(--gold-bright)]">
                        ✓
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="not"
        className="section-pad mx-auto max-w-6xl scroll-mt-24 py-16 md:py-20"
        aria-labelledby="not-heading"
      >
        <p className={kicker}>Clear limits</p>
        <h2 id="not-heading" className={heading}>
          What Agent OS is not
        </h2>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-[color:var(--text-muted)] md:text-lg">
          Agent OS is the company layer around the agents. These are the jobs it does not take on.
        </p>
        <div className="mt-10 grid grid-cols-1 items-stretch gap-5 md:grid-cols-2">
          {NOT_ITEMS.map((item) => (
            <article key={item.title} className="panel h-full min-w-0 p-6">
              <h3 className="text-lg font-semibold leading-snug text-[color:var(--text)]">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[color:var(--text-muted)]">{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="faq" className="section-pad mx-auto max-w-6xl scroll-mt-24 border-t border-[color:var(--line)] py-16 md:py-20" aria-labelledby="faq-heading">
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
          Ready to set up an AI agent team?
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[color:var(--text-muted)]">
          Book a free call. We will talk through the goal, the roles, and how Pragvance sets up and
          runs your AI agent team.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <BookCall className={`${btnGold} w-full max-w-sm sm:w-auto`} />
        </div>
      </section>
    </>
  );
}
