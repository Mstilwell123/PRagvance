import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import AgentOsPage, { metadata } from "../src/app/agentos/page.tsx";
import sitemap from "../src/app/sitemap.ts";
import { HEADER_NAV, NAV } from "../src/lib/site.ts";

test("agentos page is indexable and describes the Pragvance service", () => {
  assert.equal(metadata.title, "Agent OS — Set Up an AI Agent Team");
  assert.match(String(metadata.description), /Agent OS/);
  assert.match(String(metadata.description), /setting up an AI agent team/);
  assert.match(String(metadata.description), /Pragvance sets up and runs your AI agent team/);
  assert.equal(metadata.alternates?.canonical, "https://www.pragvance.ai/agentos");
  assert.equal(
    metadata.robots && typeof metadata.robots === "object" && !Array.isArray(metadata.robots) && metadata.robots.index,
    true,
  );
  assert.match(String(metadata.openGraph?.title), /Agent OS — Set Up an AI Agent Team \| Pragvance/);
  assert.equal(metadata.openGraph?.url, "https://www.pragvance.ai/agentos");
  assert.equal(metadata.openGraph?.type, "website");
  const ogImages = metadata.openGraph?.images;
  const ogUrl = Array.isArray(ogImages) ? ogImages[0] : ogImages;
  const ogHref = typeof ogUrl === "string" ? ogUrl : ogUrl && "url" in ogUrl ? String(ogUrl.url) : "";
  assert.match(ogHref, /pragvance-og\.webp/);
  assert.equal(metadata.twitter?.card, "summary_large_image");
  assert.match(String(metadata.twitter?.title), /Agent OS — Set Up an AI Agent Team \| Pragvance/);
  const twImages = metadata.twitter?.images;
  const twUrl = Array.isArray(twImages) ? twImages[0] : twImages;
  const twHref = typeof twUrl === "string" ? twUrl : twUrl && "url" in twUrl ? String(twUrl.url) : "";
  assert.match(twHref, /pragvance-og\.webp/);

  const html = renderToStaticMarkup(createElement(AgentOsPage));
  const visible = html.replace(/<script[\s\S]*?<\/script>/g, "").replaceAll("&#x27;", "'").replaceAll("&amp;", "&");
  assert.equal((html.match(/<h1\b/g) || []).length, 1);
  assert.match(html, /Agent OS: run your AI agents like a company/);
  assert.match(html, /Pragvance sets up and runs your AI agent team/);
  assert.match(html, /Pragvance sets up and runs the client(?:'|&#x27;)s AI agent team/);
  assert.match(html, /dashboard that runs a team of AI agents like a company/);
  assert.match(html, /Grok Bot, Grok Build, and Cursor/);
  assert.match(
    html,
    /Start with Grok Bot, and bring your own AI agent through Grok Bot when you already have one\. Each agent goes into a structure with jobs and reporting lines\. Bring your own AI comes with a disclaimer \(TBD\)\./,
  );
  assert.equal(html.includes("Claude"), false);
  assert.equal(html.includes("Codex"), false);
  assert.equal(html.includes("OpenClaw"), false);
  assert.equal(html.includes("Hermes"), false);
  const step2 = html.slice(html.indexOf("Hire agents into roles"), html.indexOf("Sit on the board"));
  assert.match(step2, /Start with Grok Bot/);
  assert.match(step2, /bring your own AI agent through Grok Bot/);
  assert.match(step2, /disclaimer \(TBD\)/);
  assert.match(html, /id="works-with"/);
  assert.match(html, /Works with the AI agents you already use/);
  assert.match(html, /Bring your own AI agent through Grok Bot\./);
  assert.match(html, /Grok Bot will use Grok Build\./);
  assert.ok(
    html.indexOf("Grok Bot will use Grok Build.") <
      html.indexOf("Each client uses their own Grok Bot account and, through Cursor, builds with Grok Build."),
  );
  assert.match(
    html,
    /Each client uses their own Grok Bot account and, through Cursor, builds with Grok Build\./,
  );
  assert.equal(html.includes("We prefer Cursor, Claude, or Codex."), false);
  const worksWith = html.slice(html.indexOf('id="works-with"'), html.indexOf('id="structure"'));
  const agentOrder = ["Grok Bot", "Grok Build", "Cursor"];
  let cursor = 0;
  for (const name of agentOrder) {
    const at = worksWith.indexOf(`>${name}<`, cursor);
    assert.ok(at > cursor, name);
    cursor = at;
  }
  assert.equal((worksWith.match(/<li\b/g) || []).length, 3);
  assert.equal(worksWith.includes(">Claude<"), false);
  assert.equal(worksWith.includes(">Codex<"), false);
  assert.equal(worksWith.includes("Claude Code"), false);
  assert.equal(worksWith.includes("OpenClaw"), false);
  assert.equal(worksWith.includes("Hermes"), false);
  assert.equal(worksWith.includes("<img"), false);
  assert.ok(html.indexOf("Sit on the board") < html.indexOf('id="works-with"'));
  assert.ok(html.indexOf('id="works-with"') < html.indexOf('id="structure"'));
  assert.match(html, /roles and reporting lines/);
  assert.match(html, /id="org-chart"/);
  assert.match(html, /Example org chart of an Agent OS agent team/);
  assert.match(html, /Example only/);
  assert.match(html, /Human owner/);
  assert.match(html, /Lead agent/);
  assert.match(html, />Grok Bot</);
  assert.match(html, />Marketing</);
  assert.match(html, />Operations</);
  assert.match(html, />Support</);
  const orgAt = html.indexOf('id="org-chart"');
  const structureAt = html.indexOf('id="structure"');
  const runsAt = html.indexOf('id="how-it-runs"');
  assert.ok(structureAt < orgAt && orgAt < runsAt);
  assert.match(html, /acts as the board/);
  assert.match(html, /approving strategy, hires, and budgets/);
  assert.match(html, /wake on a schedule or when work is assigned/);
  assert.match(html, /pause automatically when they hit/);
  assert.match(html, /Every task, tool call, and decision is logged/);
  assert.match(html, /One deployment can run many separate companies/);
  assert.match(html, /[Bb]ring your own AI keys/);
  assert.match(html, /id="before-after"/);
  assert.match(html, /<h2[^>]*>What changes when the agent team has a place to work<\/h2>/);
  assert.match(html, /Without Agent OS/);
  assert.match(html, /With Agent OS/);
  assert.match(html, /Sessions persist/);
  assert.match(html, /Context flows from the company goal down to each task/);
  assert.match(html, /Pragvance digitizes the workflow first with Process Work/);
  assert.match(html, /You run a team, not a pile of scripts/);
  assert.match(html, /pauses automatically at the budget/);
  assert.match(html, /Routines create assigned tasks on a schedule/);
  assert.match(html, /The agent works on it until it is done, and the work is reviewed/);
  assert.match(html, /id="right-for-you"/);
  assert.match(html, /<h2[^>]*>Agent OS is right for you if<\/h2>/);
  assert.match(html, /You want a team of AI agents working toward one business goal/);
  assert.match(html, /You want to start with Grok Bot, or bring your own AI agent through Grok Bot, and keep the team coordinated\./);
  assert.match(html, />Research</);
  assert.match(html, /You lose track of what each AI tool is doing/);
  assert.match(html, /working around the clock/);
  assert.match(html, /You want to watch costs and set budgets/);
  assert.match(html, /feel like using a task manager/);
  assert.match(html, /check on your agents from your phone/);
  const runsAtForFit = html.indexOf('id="how-it-runs"');
  const beforeAt = html.indexOf('id="before-after"');
  const fitAt = html.indexOf('id="right-for-you"');
  assert.ok(runsAtForFit < beforeAt && beforeAt < fitAt && fitAt < html.indexOf('id="setup"'));
  assert.match(html, /id="setup"/);
  assert.match(html, /role="note"[^>]*aria-label="Set up"|aria-label="Set up"[^>]*role="note"/);
  assert.match(html, />Set up</);
  assert.match(
    html,
    /Setup includes our Process Work\. We digitize your workflow, step by step, so your agents know exactly how to accomplish the work\. We take a detailed process of how you work, then we automate the workflow with AI agents\./,
  );
  assert.equal(/\bscribe\b/i.test(html), false);
  assert.match(html, /id="dashboard"/);
  assert.match(html, /<h2[^>]*>A sample Agent OS dashboard<\/h2>/);
  assert.match(html, /Sample dashboard/);
  assert.match(html, /Example data/);
  assert.match(html, /Grok Bot/);
  const agentsBlock = html.slice(html.indexOf(">Agents<"), html.indexOf("Agents enabled"));
  assert.ok(agentsBlock.indexOf("Grok Bot") < agentsBlock.indexOf("Grok Build"));
  assert.match(html, /Grok Bot saved a draft brief for review/);
  const dashboardHtml = html.slice(html.indexOf('id="dashboard"'), html.indexOf('id="morning-update"'));
  assert.equal(dashboardHtml.includes("Run activity"), false);
  assert.equal(dashboardHtml.includes("Tasks by status"), false);
  assert.equal(dashboardHtml.includes("Success rate"), false);
  assert.match(dashboardHtml, /Recent activity/);
  assert.match(dashboardHtml, /Recent tasks/);
  assert.match(html, /id="morning-update"/);
  assert.match(html, /Each morning, a scheduled routine gives the owner or manager an update/);
  assert.match(html, /what the agents did, spend against budget, and what needs approval/);
  assert.match(html, /readable on a phone/);
  assert.match(html, /Sample data/);
  assert.match(html, /Before any agent is set up, we map how your business actually works/);
  assert.match(html, /ready-made team for their type of business/);
  assert.match(html, /many separate client companies/);
  assert.match(html, /AI operating system for that business team/);
  assert.match(html, /AI agent team/);
  for (const item of ["Dashboard", "Tasks", "Routines", "Goals", "Agents", "Org", "Board"]) {
    assert.match(html, new RegExp(`>${item}<`));
  }
  assert.match(html, /id="mind-map"/);
  assert.match(html, /<h2[^>]*>How agents develop workflows<\/h2>/);
  assert.match(html, /Digitized workflow/);
  assert.match(html, /Process Work captures the workflow step by step/);
  assert.match(html, /Lead agent turns it into tasks/);
  assert.match(html, /Working agents, Grok Bot first, build and run the steps/);
  assert.match(html, /Board, the owner, approves/);
  assert.match(html, /Result is logged and improved/);
  assert.match(html, /id="mind-map-branches"/);
  assert.match(html, /aria-describedby="mind-map-branches"/);
  assert.match(html, /border-l border-\[color:var\(--gold\)\]/);
  assert.match(html, /md:hidden/);
  const setupAt = html.indexOf('id="setup"');
  const dashboardAt = html.indexOf('id="dashboard"');
  const morningAt = html.indexOf('id="morning-update"');
  const mapAt = html.indexOf('id="mind-map"');
  const pillarsAt = html.indexOf('id="pillars"');
  assert.ok(setupAt < dashboardAt && dashboardAt < morningAt && morningAt < mapAt && mapAt < pillarsAt);
  assert.match(html, /<h2[^>]*>Four things have to work<\/h2>/);
  assert.match(html, /the tasks, the org, the training, and the/);
  assert.match(html, /Task manager for agents/);
  assert.match(html, /Declare the intent\. Agents do the work\. You verify the output\./);
  assert.match(html, /Approvals and review gates/);
  assert.match(html, /proactive coworkers/);
  assert.match(html, /auditable/);
  assert.match(html, /diffs, screenshots, and tests/);
  assert.match(html, /Org chart for agents/);
  assert.match(html, /Roles, permissions, and boundaries for humans and agents/);
  assert.match(html, /mixed human and agent org chart/);
  assert.match(html, /Scoped secrets and company boundaries/);
  assert.match(html, /Agent training/);
  assert.match(html, /Design, train, and evaluate the AI employees/);
  assert.match(html, /skill studio/i);
  assert.match(html, /Evals and saved test runs/);
  assert.match(html, /Performance reviews for agents/);
  assert.match(html, /Skill version history and restore/);
  assert.match(html, /Reusable team templates/);
  assert.match(html, /The operating system/);
  assert.match(html, /cross-provider runtime/);
  assert.match(html, /any model and any agent/);
  assert.match(html, /Sandboxing/);
  assert.match(html, /MCP servers/);
  assert.match(html, /role-based access, and cost controls/);
  assert.match(html, /internal trace collection/);
  assert.match(html, /opt-in tracing/);
  assert.match(html, /<h2[^>]*>What Agent OS is not<\/h2>/);
  assert.match(html, /Not just a chatbot/);
  assert.match(html, /Conversations stay attached to tasks, plans, decisions, and outputs/);
  assert.match(html, /Not an agent framework/);
  assert.match(html, /how to run a company made of them/);
  assert.match(html, /Not just a workflow builder/);
  assert.match(html, /roles, goals, budgets, and governance/);
  assert.match(html, /Not a prompt manager/);
  assert.match(html, /Agent OS manages the organization they work in/);
  assert.match(html, /Not limited to one agent/);
  assert.match(html, /shared skills, delegation, and review/);
  assert.match(html, /Not only for code review/);
  assert.match(html, /research, operations, content, and other work/);
  assert.match(html, /href="\/contact"/);
  assert.match(html, /Book a Free AI Agent Call/);
  assert.match(html, /<h2[^>]*>FAQ<\/h2>/);
  assert.match(html, /"@type":"Service"/);
  assert.match(html, /"@type":"WebPage"/);
  assert.match(html, /"@type":"FAQPage"/);
  assert.match(html, /"@type":"BreadcrumbList"/);

  const banned = ["paperclip", "telemetry", "node.js", "nodejs", "license", "licensing"];
  const lowered = visible.toLowerCase();
  for (const word of banned) {
    assert.equal(lowered.includes(word), false, word);
  }
  assert.equal(lowered.includes("$"), false);
  assert.equal(/\b\d+%/.test(visible), false);

  const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((match) =>
    JSON.parse(match[1]) as {
      "@type"?: string;
      description?: string;
      mainEntity?: { name: string; acceptedAnswer: { text: string } }[];
    },
  );
  const serviceLd = blocks.find((block) => block["@type"] === "Service");
  assert.match(serviceLd?.description ?? "", /Agent OS/);
  const faqLd = blocks.find((block) => block["@type"] === "FAQPage");
  assert.ok(faqLd?.mainEntity);
  assert.equal(faqLd.mainEntity.length, 6);
  for (const item of faqLd.mainEntity) {
    const details = html.slice(html.indexOf(`>${item.name}<`));
    const answer = details.slice(details.indexOf("<p"), details.indexOf("</p>"));
    const answerText = answer.replace(/<[^>]+>/g, "").replaceAll("&#x27;", "'").replaceAll("&amp;", "&");
    assert.equal(answerText, item.acceptedAnswer.text);
  }

  const source = readFileSync("src/app/agentos/page.tsx", "utf8");
  assert.equal(source.toLowerCase().includes("paperclip"), false);
  assert.equal(JSON.stringify(metadata).toLowerCase().includes("paperclip"), false);
  assert.equal(source.includes("whop"), false);
  assert.equal(source.includes("calendly"), false);
});

test("sitemap and llms.txt include Agent OS, footer lists it, and main nav stays unchanged", () => {
  const urls = sitemap().map((entry) => entry.url);
  assert.equal(urls.some((url) => url.endsWith("/agentos")), true);

  const llms = readFileSync("public/llms.txt", "utf8");
  assert.match(llms, /https:\/\/www\.pragvance\.ai\/agentos/);
  const robots = readFileSync("src/app/robots.ts", "utf8");
  assert.match(robots, /allow: "\/"/);
  assert.equal(robots.includes("/agentos"), false);

  assert.equal(NAV.some((item) => item.href === "/agentos"), true);
  assert.equal(HEADER_NAV.some((item) => item.href === "/agentos"), false);
  assert.deepEqual(
    HEADER_NAV.map((item) => item.label),
    ["Agents a la Carte", "App / Saas", "AI Audit", "Pricing", "AI Assessment", "Join AI Workforce"],
  );
});
