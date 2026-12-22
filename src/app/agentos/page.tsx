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
    body: "Start with Grok Bot, and bring your own AI agent through Grok Bot when you already have one. Each agent goes into a structure with jobs and reporting lines. Bring your own AI comes with a disclaimer (TBD).",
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

const DASH_NAV = ["Dashboard", "Tasks", "Routines", "Goals", "Agents", "Org", "Board"] as const;

const DASH_AGENTS = [
  { name: "Grok Bot", role: "Lead agent", status: "Running", task: "Turn the digitized intake steps into assigned work" },
  { name: "Research", role: "Operations brief", status: "Idle", task: "Draft the weekly operations brief" },
  { name: "Grok Build", role: "Build", status: "Idle", task: "Update the handoff checklist" },
  { name: "Cursor", role: "Review", status: "Waiting", task: "Check the finished draft against the workflow" },
] as const;

const DASH_TILES = [
  { label: "Agents enabled", value: "4", detail: "3 idle, 1 running, 0 errors" },
  { label: "Tasks in progress", value: "2", detail: "5 open, 1 blocked" },
  { label: "Month spend", value: "0.00", detail: "Example budget, not a client result" },
  { label: "Pending approvals", value: "1", detail: "Awaiting board review" },
] as const;

const DASH_CHARTS = [
  { title: "Run activity", bars: [28, 46, 22, 60, 38, 52, 34] },
  { title: "Tasks by status", bars: [40, 24, 18, 12, 30] },
  { title: "Success rate", bars: [48, 52, 44, 58, 50, 62, 55] },
] as const;

const DASH_ACTIVITY = [
  "Grok Bot finished the intake handoff",
  "Board approved the weekly routine",
  "Grok Bot saved a draft brief for review",
] as const;

const BEFORE_AFTER = [
  {
    without:
      "Several AI chat and coding windows are open at once. You cannot see which one is doing what, and the work is lost when a session restarts.",
    with:
      "Work is tracked as tasks, with the conversation kept on the task. Sessions persist, so a restart does not wipe the job.",
  },
  {
    without: "Someone gathers context by hand and reminds the AI what the business is doing.",
    with:
      "Context flows from the company goal down to each task, so agents know what to do and why. Pragvance digitizes the workflow first with Process Work, so that context is written down.",
  },
  {
    without:
      "Agent setups are scattered. Task management and coordination get reinvented each time.",
    with:
      "The org chart, tasks, delegation, and approvals are built in. You run a team, not a pile of scripts.",
  },
  {
    without: "An AI loop can keep running and spend money on usage before anyone notices.",
    with: "Spend is tracked, budget alerts flag the cost, and the agent pauses automatically at the budget.",
  },
  {
    without:
      "Recurring jobs such as support, social posts, and reports wait for someone to start them by hand.",
    with:
      "Routines create assigned tasks on a schedule. You can inspect the outputs and the run history.",
  },
  {
    without: "Someone has to babysit an AI tool to get an idea finished.",
    with: "You add a task. The agent works on it until it is done, and the work is reviewed.",
  },
] as const;

const RIGHT_FOR_YOU = [
  "You want a team of AI agents working toward one business goal.",
  "You want to start with Grok Bot, or bring your own AI agent through Grok Bot, and keep the team coordinated.",
  "You lose track of what each AI tool is doing.",
  "You want agents working around the clock, while you can review the work and step in when needed.",
  "You want to watch costs and set budgets.",
  "You want managing agents to feel like using a task manager.",
  "You want to check on your agents from your phone.",
] as const;

const WORKS_WITH = ["Grok Bot", "Grok Build", "Cursor"] as const;

const MAP_NODES = [
  "Process Work captures the workflow step by step",
  "Lead agent turns it into tasks",
  "Working agents, Grok Bot first, build and run the steps",
  "Board, the owner, approves",
  "Result is logged and improved",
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
  {
    q: "What do I see each morning?",
    a: "A scheduled routine updates the dashboard with what the agents did, spend against budget, and what needs approval. The update is readable on a phone.",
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
            Agent OS is where the AI agent team lives. It is the AI operating system for that business
            team: the goal, the roster, the work in flight, and the spend in one place. Pragvance sets
            up and runs the client&apos;s AI agent team, so &ldquo;OS&rdquo; does not mean you have to
            become the operator.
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
          <div id="works-with" className="mt-12">
            <h3 id="works-with-heading" className="text-xl font-semibold leading-snug text-[color:var(--text)] md:text-2xl">
              Works with the AI agents you already use
            </h3>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[color:var(--text-muted)] md:text-base">
              Bring your own AI agent through Grok Bot.
            </p>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[color:var(--text-muted)] md:text-base">
              Grok Bot will use Grok Build.
            </p>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[color:var(--text-muted)] md:text-base">
              Each client uses their own Grok Bot account and, through Cursor, builds with Grok Build.
            </p>
            <ul className="mt-6 flex flex-wrap gap-3" aria-labelledby="works-with-heading">
              {WORKS_WITH.map((name) => (
                <li
                  key={name}
                  className="inline-flex min-h-11 max-w-full items-center gap-2 rounded-full border border-[color:var(--line)] bg-[color:var(--bg-panel)] px-4 py-2 text-sm font-medium text-[color:var(--text)]"
                >
                  <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-[color:var(--gold)]" />
                  <span>{name}</span>
                </li>
              ))}
            </ul>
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
          Examples include Grok Bot, Grok Build, and Cursor. Each agent has a job. Each job reports
          up the line. The owner acts as the board, approving strategy, hires, and budgets.
        </p>
        <figure
          id="org-chart"
          className="panel mt-10 max-w-3xl p-5 md:p-6"
          aria-label="Example org chart of an Agent OS agent team"
        >
          <figcaption className="text-xs font-medium uppercase tracking-[0.2em] text-[color:var(--gold-bright)]">
            Example only
          </figcaption>
          <div className="mt-6 flex flex-col items-center">
            <div className="w-full max-w-xs rounded-xl border border-[color:var(--gold)] bg-[color:var(--bg-elevated)] px-4 py-3 text-center">
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-[color:var(--gold-bright)]">Board</p>
              <p className="mt-1 text-sm font-semibold text-[color:var(--text)]">Human owner</p>
              <p className="mt-1 text-xs leading-relaxed text-[color:var(--text-muted)]">
                Approves strategy, hires, and budgets
              </p>
            </div>
            <div aria-hidden="true" className="h-6 w-px bg-[color:var(--gold)]" />
            <div className="w-full max-w-xs rounded-xl border border-[color:var(--gold)] bg-[color:var(--bg-panel)] px-4 py-3 text-center">
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-[color:var(--gold-bright)]">Lead agent</p>
              <p className="mt-1 text-sm font-semibold text-[color:var(--text)]">Grok Bot</p>
              <p className="mt-1 text-xs leading-relaxed text-[color:var(--text-muted)]">
                Turns the goal into work and reporting
              </p>
            </div>
            <div aria-hidden="true" className="h-6 w-px bg-[color:var(--gold)]" />
            <div className="grid w-full grid-cols-3">
              {[
                { role: "Marketing", detail: "Campaigns and content" },
                { role: "Operations", detail: "Routines and handoffs" },
                { role: "Support", detail: "Questions and follow-up" },
              ].map((agent, index) => (
                <div key={agent.role} className="relative flex min-w-0 flex-col items-center px-1 pt-6 md:px-2">
                  <span
                    aria-hidden="true"
                    className={`absolute top-0 h-px bg-[color:var(--gold)] ${
                      index === 0 ? "left-1/2 right-0" : index === 2 ? "left-0 right-1/2" : "left-0 right-0"
                    }`}
                  />
                  <span aria-hidden="true" className="absolute top-0 h-6 w-px bg-[color:var(--gold)]" />
                  <div className="w-full rounded-xl border border-[color:var(--line)] bg-[color:var(--bg-panel)] px-2 py-3 text-center md:px-3">
                    <p className="text-xs font-medium uppercase tracking-[0.12em] text-[color:var(--gold-bright)]">
                      {agent.role}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[color:var(--text-muted)]">{agent.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <p className="mt-5 text-sm leading-relaxed text-[color:var(--text-muted)]">
            Your roster is chosen for your business. This is a picture of the structure, not a fixed menu.
          </p>
        </figure>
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
        id="before-after"
        className="section-pad mx-auto max-w-6xl scroll-mt-24 py-16 md:py-20"
        aria-labelledby="before-after-heading"
      >
        <p className={kicker}>Before and after</p>
        <h2 id="before-after-heading" className={heading}>
          What changes when the agent team has a place to work
        </h2>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-[color:var(--text-muted)] md:text-lg">
          Pragvance sets up and runs your AI agent team. These are the problems that show up when the
          work lives in separate tools, and what changes once the team runs on Agent OS.
        </p>
        <div className="mt-10 overflow-hidden rounded-2xl border border-[color:var(--line)]">
          <table className="w-full border-collapse text-left">
            <caption className="sr-only">
              Problems without Agent OS and how Agent OS handles them
            </caption>
            <thead className="hidden bg-[color:var(--bg-elevated)] md:table-header-group">
              <tr>
                <th scope="col" className="w-1/2 px-5 py-4 text-sm font-semibold text-[color:var(--text)]">
                  Without Agent OS
                </th>
                <th scope="col" className="w-1/2 px-5 py-4 text-sm font-semibold text-[color:var(--gold-bright)]">
                  With Agent OS
                </th>
              </tr>
            </thead>
            <tbody>
              {BEFORE_AFTER.map((row) => (
                <tr key={row.without} className="block border-t border-[color:var(--line)] md:table-row">
                  <td className="block px-5 py-4 align-top md:table-cell md:w-1/2">
                    <p className="text-xs font-medium uppercase tracking-[0.16em] text-[color:var(--text-muted)] md:hidden">
                      Without Agent OS
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[color:var(--text-muted)] md:mt-0">{row.without}</p>
                  </td>
                  <td className="block border-t border-[color:var(--line)] px-5 py-4 align-top md:table-cell md:w-1/2 md:border-t-0 md:border-l">
                    <p className="text-xs font-medium uppercase tracking-[0.16em] text-[color:var(--gold-bright)] md:hidden">
                      With Agent OS
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[color:var(--text)] md:mt-0">{row.with}</p>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section
        id="right-for-you"
        className="scroll-mt-24 border-y border-[color:var(--line)] bg-[color:var(--bg-space)]"
        aria-labelledby="right-for-you-heading"
      >
        <div className="section-pad mx-auto max-w-6xl py-16 md:py-20">
          <p className={kicker}>Fit</p>
          <h2 id="right-for-you-heading" className={heading}>
            Agent OS is right for you if
          </h2>
          <ul className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
            {RIGHT_FOR_YOU.map((item) => (
              <li key={item} className="panel flex min-w-0 gap-3 p-5">
                <span aria-hidden className="mt-0.5 text-[color:var(--gold-bright)]">
                  ✓
                </span>
                <span className="text-sm leading-relaxed text-[color:var(--text)] md:text-base">{item}</span>
              </li>
            ))}
          </ul>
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
          Agent OS sits alongside Done For You as a Pragvance service. Before any agent is set up, we
          map how your business actually works. Then we set the company up, hire the agents into their
          roles, and keep the dashboard running. You approve the strategy, the hires, and the budgets.
          Pragvance sets up and runs your AI agent team. This is a working team we run with you, not
          software you install yourself.
        </p>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-[color:var(--text-muted)] md:text-lg">
          A client can start from a ready-made team for their type of business. One deployment can run
          many separate client companies, each with its own goal, roster, and books. Bring your own AI
          keys. The work stays on your accounts, and the log stays with the company that did it.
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
        id="dashboard"
        className="scroll-mt-24 border-y border-[color:var(--line)] bg-[color:var(--bg-space)]"
        aria-labelledby="dashboard-heading"
      >
        <div className="section-pad mx-auto max-w-6xl py-16 md:py-20">
          <p className={kicker}>Sample dashboard</p>
          <h2 id="dashboard-heading" className={heading}>
            A sample Agent OS dashboard
          </h2>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[color:var(--text-muted)] md:text-lg">
            This is a sample of the dashboard Pragvance sets up. The figures are example data, not
            results from a client company.
          </p>
          <figure className="mt-10 overflow-hidden rounded-2xl border border-[color:var(--line)] bg-[color:var(--bg-void)]">
            <figcaption className="flex flex-wrap items-center justify-between gap-2 border-b border-[color:var(--line)] px-4 py-3">
              <span className="text-sm font-semibold tracking-[0.12em] text-[color:var(--text)]">
                AGENT OS <span className="text-[color:var(--gold)]">DASHBOARD</span>
              </span>
              <span className="rounded-full border border-[color:var(--gold)] px-3 py-1 text-xs font-semibold text-[color:var(--gold-bright)]">
                Sample dashboard
              </span>
            </figcaption>
            <div className="grid min-w-0 lg:grid-cols-[11rem_minmax(0,1fr)]">
              <nav
                aria-label="Sample dashboard sections"
                className="flex flex-wrap gap-2 border-b border-[color:var(--line)] p-3 lg:flex-col lg:border-b-0 lg:border-r"
              >
                {DASH_NAV.map((item, index) => (
                  <span
                    key={item}
                    className={`rounded-lg px-3 py-2 text-sm ${
                      index === 0
                        ? "bg-[color:var(--bg-elevated)] font-semibold text-[color:var(--gold-bright)]"
                        : "text-[color:var(--text-muted)]"
                    }`}
                  >
                    {item}
                  </span>
                ))}
              </nav>
              <div className="min-w-0 p-4 md:p-5">
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-[color:var(--gold-bright)]">Agents</p>
                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
                  {DASH_AGENTS.map((agent) => (
                    <article key={agent.name} className="panel min-w-0 p-4">
                      <p className="text-sm font-semibold text-[color:var(--text)]">{agent.name}</p>
                      <p className="mt-1 text-xs text-[color:var(--text-muted)]">{agent.role}</p>
                      <p className="mt-3 text-xs font-medium text-[color:var(--gold-bright)]">{agent.status}</p>
                      <p className="mt-2 text-xs leading-relaxed text-[color:var(--text-muted)]">{agent.task}</p>
                    </article>
                  ))}
                </div>
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
                  {DASH_TILES.map((tile) => (
                    <article key={tile.label} className="panel min-w-0 p-4">
                      <p className="text-xs uppercase tracking-[0.14em] text-[color:var(--text-muted)]">{tile.label}</p>
                      <p className="mt-2 text-3xl font-semibold text-[color:var(--text)]">{tile.value}</p>
                      <p className="mt-1 text-xs leading-relaxed text-[color:var(--text-muted)]">{tile.detail}</p>
                      <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[color:var(--gold-bright)]">
                        Example data
                      </p>
                    </article>
                  ))}
                </div>
                <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
                  {DASH_CHARTS.map((chart) => (
                    <article key={chart.title} className="panel min-w-0 p-4">
                      <p className="text-sm font-semibold text-[color:var(--text)]">{chart.title}</p>
                      <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[color:var(--gold-bright)]">
                        Example data
                      </p>
                      <div className="mt-4 flex h-20 items-end gap-1.5" aria-hidden="true">
                        {chart.bars.map((height, index) => (
                          <span
                            key={`${chart.title}-${index}`}
                            className="flex-1 rounded-sm bg-[color:var(--gold)]"
                            style={{ height: `${height}px`, opacity: 0.45 + (index % 3) * 0.18 }}
                          />
                        ))}
                      </div>
                    </article>
                  ))}
                </div>
                <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
                  <article className="panel min-w-0 p-4">
                    <p className="text-sm font-semibold text-[color:var(--text)]">Recent activity</p>
                    <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[color:var(--text-muted)]">
                      {DASH_ACTIVITY.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </article>
                  <article className="panel min-w-0 p-4">
                    <p className="text-sm font-semibold text-[color:var(--text)]">Recent tasks</p>
                    <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[color:var(--text-muted)]">
                      <li>Digitize the intake workflow</li>
                      <li>Assign the first Grok Bot task</li>
                      <li>Hold the draft for board review</li>
                    </ul>
                  </article>
                </div>
              </div>
            </div>
          </figure>
        </div>
      </section>

      <section
        id="morning-update"
        className="section-pad mx-auto max-w-6xl scroll-mt-24 py-16 md:py-20"
        aria-labelledby="morning-heading"
      >
        <p className={kicker}>Morning update</p>
        <h2 id="morning-heading" className={heading}>
          Each morning, the dashboard shows what needs you
        </h2>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-[color:var(--text-muted)] md:text-lg">
          Each morning, a scheduled routine gives the owner or manager an update through a revised
          dashboard. It shows what the agents did, spend against budget, and what needs approval. The
          update is readable on a phone.
        </p>
        <figure className="panel mt-10 max-w-xl p-5 md:p-6" aria-label="Sample morning dashboard update">
          <figcaption className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-sm font-semibold text-[color:var(--text)]">Morning update</span>
            <span className="rounded-full border border-[color:var(--gold)] px-3 py-1 text-xs font-semibold text-[color:var(--gold-bright)]">
              Sample data
            </span>
          </figcaption>
          <div className="mt-5 grid grid-cols-1 gap-3">
            <article className="rounded-xl border border-[color:var(--line)] p-4">
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-[color:var(--gold-bright)]">
                What the agents did
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[color:var(--text)]">
                Grok Bot finished the intake handoff. Grok Build updated the handoff checklist.
              </p>
            </article>
            <article className="rounded-xl border border-[color:var(--line)] p-4">
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-[color:var(--gold-bright)]">
                Spend against budget
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[color:var(--text)]">
                Example spend is inside the example budget. This is sample data, not a client result.
              </p>
            </article>
            <article className="rounded-xl border border-[color:var(--line)] p-4">
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-[color:var(--gold-bright)]">
                Needs approval
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[color:var(--text)]">
                The weekly routine is waiting for board review.
              </p>
            </article>
          </div>
        </figure>
      </section>

      <section
        id="mind-map"
        className="section-pad mx-auto max-w-6xl scroll-mt-24 py-16 md:py-20"
        aria-labelledby="mind-map-heading"
      >
        <p className={kicker}>Workflows</p>
        <h2 id="mind-map-heading" className={heading}>
          How agents develop workflows
        </h2>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-[color:var(--text-muted)] md:text-lg">
          Agents do not invent the work from a blank page. They develop workflows from the process
          your company already runs.
        </p>
        <div className="mt-10 hidden md:block">
          <svg
            viewBox="0 0 920 420"
            role="img"
            aria-label="Mind map of agents developing workflows from a digitized workflow"
            aria-describedby="mind-map-branches"
            className="h-auto w-full"
          >
            <rect x="0" y="0" width="920" height="420" rx="16" fill="#000d1a" stroke="rgba(208,162,86,0.35)" />
            <line x1="460" y1="210" x2="170" y2="78" stroke="#d0a256" strokeWidth="1.5" />
            <line x1="460" y1="210" x2="750" y2="78" stroke="#d0a256" strokeWidth="1.5" />
            <line x1="460" y1="210" x2="150" y2="330" stroke="#d0a256" strokeWidth="1.5" />
            <line x1="460" y1="210" x2="770" y2="330" stroke="#d0a256" strokeWidth="1.5" />
            <line x1="460" y1="210" x2="460" y2="352" stroke="#d0a256" strokeWidth="1.5" />
            <rect x="330" y="168" width="260" height="84" rx="16" fill="#0a1628" stroke="#d0a256" />
            <text x="460" y="204" textAnchor="middle" fill="#e5b862" fontSize="13" fontFamily="ui-sans-serif, system-ui, sans-serif">
              Center
            </text>
            <text x="460" y="228" textAnchor="middle" fill="#f5f4f1" fontSize="18" fontFamily="ui-sans-serif, system-ui, sans-serif">
              Digitized workflow
            </text>
            <rect x="36" y="36" width="268" height="84" rx="14" fill="#001020" stroke="rgba(208,162,86,0.45)" />
            <text x="170" y="70" textAnchor="middle" fill="#f5f4f1" fontSize="14" fontFamily="ui-sans-serif, system-ui, sans-serif">
              Process Work captures the
            </text>
            <text x="170" y="92" textAnchor="middle" fill="#f5f4f1" fontSize="14" fontFamily="ui-sans-serif, system-ui, sans-serif">
              workflow step by step
            </text>
            <rect x="616" y="36" width="268" height="84" rx="14" fill="#001020" stroke="rgba(208,162,86,0.45)" />
            <text x="750" y="70" textAnchor="middle" fill="#f5f4f1" fontSize="14" fontFamily="ui-sans-serif, system-ui, sans-serif">
              Lead agent turns it
            </text>
            <text x="750" y="92" textAnchor="middle" fill="#f5f4f1" fontSize="14" fontFamily="ui-sans-serif, system-ui, sans-serif">
              into tasks
            </text>
            <rect x="24" y="292" width="252" height="96" rx="14" fill="#001020" stroke="rgba(208,162,86,0.45)" />
            <text x="150" y="328" textAnchor="middle" fill="#f5f4f1" fontSize="14" fontFamily="ui-sans-serif, system-ui, sans-serif">
              Working agents, Grok Bot
            </text>
            <text x="150" y="350" textAnchor="middle" fill="#f5f4f1" fontSize="14" fontFamily="ui-sans-serif, system-ui, sans-serif">
              first, build and run the steps
            </text>
            <rect x="644" y="292" width="252" height="96" rx="14" fill="#001020" stroke="rgba(208,162,86,0.45)" />
            <text x="770" y="328" textAnchor="middle" fill="#f5f4f1" fontSize="14" fontFamily="ui-sans-serif, system-ui, sans-serif">
              Board, the owner,
            </text>
            <text x="770" y="350" textAnchor="middle" fill="#f5f4f1" fontSize="14" fontFamily="ui-sans-serif, system-ui, sans-serif">
              approves
            </text>
            <rect x="334" y="318" width="252" height="72" rx="14" fill="#001020" stroke="rgba(208,162,86,0.45)" />
            <text x="460" y="360" textAnchor="middle" fill="#f5f4f1" fontSize="14" fontFamily="ui-sans-serif, system-ui, sans-serif">
              Result is logged and improved
            </text>
          </svg>
        </div>
        <div className="relative mt-10 md:hidden" aria-hidden="true">
          <div className="panel mx-auto max-w-sm border-[color:var(--gold)] p-4 text-center">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[color:var(--gold-bright)]">Center</p>
            <p className="mt-2 text-base font-semibold text-[color:var(--text)]">Digitized workflow</p>
          </div>
          <div aria-hidden="true" className="relative h-4">
            <span className="absolute left-1/2 top-0 h-4 w-px -translate-x-1/2 bg-[color:var(--gold)]" />
            <span className="absolute left-4 right-1/2 top-4 h-px bg-[color:var(--gold)]" />
          </div>
          <ol className="relative ml-4 border-l border-[color:var(--gold)] pl-5">
            {MAP_NODES.map((node) => (
              <li key={node} className="relative pt-4">
                <span
                  aria-hidden="true"
                  className="absolute left-[-1.25rem] top-8 h-px w-5 bg-[color:var(--gold)]"
                />
                <div className="panel p-4">
                  <p className="text-base leading-relaxed text-[color:var(--text)]">{node}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <ol id="mind-map-branches" className="sr-only">
          <li className="panel p-4">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[color:var(--gold-bright)]">Center</p>
            <p className="mt-2 text-base font-semibold text-[color:var(--text)]">Digitized workflow</p>
          </li>
          {MAP_NODES.map((node, index) => (
            <li key={node} className="panel p-4">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-[color:var(--gold-bright)]">
                Branch {index + 1}
              </p>
              <p className="mt-2 text-base leading-relaxed text-[color:var(--text)]">{node}</p>
            </li>
          ))}
        </ol>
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
