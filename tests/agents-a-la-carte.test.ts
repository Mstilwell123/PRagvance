import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import HubPage, { metadata as hubMetadata } from "../src/app/agents-a-la-carte/page.tsx";
import AgentPage, {
  generateMetadata,
  generateStaticParams,
} from "../src/app/agents-a-la-carte/[slug]/page.tsx";
import Header from "../src/components/Header.tsx";
import Footer from "../src/components/Footer.tsx";
import { portraitSlugs } from "../src/components/agents/AgentPortrait.tsx";
import { HEADER_NAV, NAV } from "../src/lib/site.ts";
import sitemap from "../src/app/sitemap.ts";
import {
  AGENTS,
  ALACARTE_CANONICAL,
  ALACARTE_HEADLINE,
  ALACARTE_NAV_LABEL,
  DRAFT_APPROVAL_LABEL,
  RETIRED_SLUG_REDIRECTS,
  TIERS,
  statusLabel,
} from "../src/lib/agents-a-la-carte.ts";

const ROSTER = [
  ["app-builder", "App Builder", "draft"],
  ["chief-of-staff", "Chief of Staff", "draft"],
  ["website-builder", "Website Builder", "draft"],
  ["research-desk", "Research Desk", "draft"],
  ["sales-manager", "Sales Manager", "draft"],
  ["chief-revenue-officer", "Chief Revenue Officer", "draft"],
  ["coo", "COO", "draft"],
  ["opportunity-analyst", "Opportunity Analyst", "draft"],
  ["product-judge", "Product Judge", "draft"],
  ["board-admin", "Board Admin", "draft"],
  ["taskmaster", "TaskMaster", "draft"],
  ["filing-clerk", "Filing Clerk", "draft"],
  ["work-tracker", "Work Tracker", "draft"],
  ["vidbot", "VidBot", "draft"],
  ["social-bot", "Social Bot", "draft"],
  ["content-marketer", "Content Marketer", "draft"],
  ["subscript", "Subscript", "draft"],
  ["tiktokbot", "TikTokBot", "draft"],
  ["bot-builder", "Bot Builder", "draft"],
  ["news-curator", "MediaBot", "draft"],
  ["dashboard-builder", "Dashboard Builder", "draft"],
  ["ai-audit-bot", "AI Audit Bot", "draft"],
] as const;

const REMOVED = ["Hack Bot", "AI Video Producer", "Business Skills", "AppNanny"];

const BANNED = [
  /swarm/i,
  /\b[Cc]rows?\b/,
  /PragVance/,
  /Gandalf/,
  /Donna/,
  /Genius/,
  /\bSignal\b/,
  /onion/i,
  /shadow lab/i,
  /home improvement/i,
  /stripe\.com/i,
];

function walk(dir: string, out: string[] = []): string[] {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walk(path, out);
    else if (/\.(ts|tsx|txt)$/.test(name)) out.push(path);
  }
  return out;
}

const DRAFT_LABEL_RE = /Draft copy, pending Mark(?:'|&#x27;|&apos;)s approval/g;

function draftLabelCount(html: string): number {
  return (html.match(DRAFT_LABEL_RE) || []).length;
}

function htmlHas(html: string, text: string): boolean {
  const escaped = text
    .replace(/&/g, "&amp;")
    .replace(/'/g, "&#x27;")
    .replace(/"/g, "&quot;");
  return html.includes(text) || html.includes(escaped) || html.includes(text.replace(/'/g, "&apos;"));
}

test("the nav keeps existing links and includes Agents a la Carte", () => {
  assert.equal(NAV.some((item) => item.href === "/agents-a-la-carte" && item.label === ALACARTE_NAV_LABEL), true);
  const header = renderToStaticMarkup(createElement(Header));
  const footer = renderToStaticMarkup(createElement(Footer));
  for (const html of [header, footer]) {
    assert.match(html, /href="\/agents-a-la-carte"/);
    assert.match(html, /Agents a la Carte/);
  }
});

const HEADER_ORDER = [
  ["AI Spin Up", "https://www.aispinup.io"],
  ["Agents a la Carte", "/agents-a-la-carte"],
  ["App / Saas", "/apps"],
  ["Pricing", "/pricing"],
  ["AI Assessment", "/assessment"],
  ["Contact", "/contact"],
  ["Join AI Workforce", "https://whop.com/pragvance-ai/ai-workforce-28/"],
] as const;

test("the header and phone menu lead with AI Spin Up and place AI Assessment between Pricing and Contact", () => {
  assert.deepEqual(
    HEADER_NAV.map((item) => [item.label, item.href]),
    HEADER_ORDER.map((row) => [...row]),
  );
  assert.equal(HEADER_NAV.filter((item) => item.href === "/assessment").length, 1);
  assert.equal(HEADER_NAV.some((item) => item.href === "/aiworkforce"), false);
  assert.equal(HEADER_NAV[0].href, "https://www.aispinup.io");

  const header = renderToStaticMarkup(createElement(Header));
  const primaryStart = header.indexOf('aria-label="Primary"');
  const primary = header.slice(primaryStart, header.indexOf("</nav>", primaryStart));
  const primaryHrefs = [...primary.matchAll(/href="([^"]+)"/g)].map((match) => match[1]);
  assert.deepEqual(primaryHrefs, [...HEADER_ORDER.map((row) => row[1]), "/contact"]);
  const spin = primary.match(/<a\b[^>]*href="https:\/\/www\.aispinup\.io"[^>]*>/);
  assert.ok(spin);
  assert.match(spin[0], /target="_blank"/);
  assert.match(spin[0], /rel="noopener noreferrer"/);
  const spinClose = primary.indexOf("</a>", primary.indexOf(spin[0]));
  const spinBody = primary.slice(primary.indexOf(spin[0]), spinClose);
  assert.match(spinBody, /src="\/logos\/aispinup-mark\.webp"/);
  assert.match(spinBody, /srcSet="\/logos\/aispinup-mark\.png"/);
  assert.match(spinBody, /prefers-reduced-motion: reduce/);
  assert.equal(spinBody.includes("aispinup-mark.svg"), false);
  assert.match(spinBody, /alt=""/);
  assert.match(spinBody, /height:22px/);
  assert.match(spinBody, /AI Spin Up$/);
  assert.equal(primary.includes(">Home<"), false);
  assert.equal(primary.includes("SaaS B2B / B2C"), false);
  assert.equal(header.includes("/apps#b2b"), false);
  const join = primary.match(/<a\b[^>]*href="https:\/\/whop\.com\/pragvance-ai\/ai-workforce-28\/"[^>]*>/);
  assert.ok(join);
  assert.match(join[0], /target="_blank"/);
  assert.match(join[0], /rel="noopener noreferrer"/);
  assert.equal(join[0].includes("bg-[color:var(--gold)]"), false);
  assert.match(join[0], /text-\[color:var\(--text-muted\)\]/);
  const book = primary.match(/<a\b[^>]*href="\/contact"[^>]*>Book a Free AI Agent Call</);
  assert.ok(book);
  assert.match(book[0], /border-\[color:var\(--gold\)\]/);
  assert.equal(book[0].includes("bg-[color:var(--gold)]"), false);
  assert.equal(primary.includes("Buy Now"), false);
  assert.equal(primary.includes("aispinup.io/#pricing-h"), false);
  assert.equal(header.includes("Buy Now"), false);

  const footerHtml = renderToStaticMarkup(createElement(Footer));
  assert.equal(footerHtml.includes("SaaS B2B / B2C"), false);
  assert.equal(footerHtml.includes("Buy Now"), false);
  assert.equal(footerHtml.includes("Book a Free AI Agent Call"), false);

  const source = readFileSync("src/components/Header.tsx", "utf8");
  assert.equal((source.match(/HEADER_NAV\.map/g) || []).length, 2);
  assert.match(source, /lg:flex/);
  assert.match(source, /lg:hidden/);
  assert.match(source, /gap-x-2/);
  assert.match(source, /xl:gap-x-4/);
  assert.match(source, /px-1\.5/);
  assert.match(source, /xl:px-2\.5/);
  assert.match(source, /text-xs/);
  assert.match(source, /xl:text-sm/);
  assert.equal(source.includes("gap-x-0.5"), false);
  assert.equal(source.includes("xl:flex"), false);
  assert.equal(source.includes("xl:hidden"), false);
  assert.equal(source.includes("Buy Now"), false);
  assert.equal(source.includes("AI_SPIN_UP_PRICING_URL"), false);
  assert.equal(source.includes("Join AI Workforce —"), false);
});

test("the hub is an indexable catalog of 22 agents in one set, with the locked headline", () => {
  assert.equal(hubMetadata.title, ALACARTE_NAV_LABEL);
  assert.equal(hubMetadata.alternates?.canonical, ALACARTE_CANONICAL);
  const robots = hubMetadata.robots;
  assert.equal(robots && typeof robots === "object" && !Array.isArray(robots) && robots.index, true);
  const ogImages = hubMetadata.openGraph?.images;
  const ogUrl = Array.isArray(ogImages) ? ogImages[0] : ogImages;
  const ogHref = typeof ogUrl === "string" ? ogUrl : ogUrl && "url" in ogUrl ? String(ogUrl.url) : "";
  assert.match(ogHref, /pragvance-og\.webp/);

  const html = renderToStaticMarkup(createElement(HubPage));
  assert.equal((html.match(/<h1\b/g) || []).length, 1);
  assert.equal(html.includes(ALACARTE_HEADLINE), true);
  assert.match(html, /Agents à la Carte/);
  assert.match(html, /Each kit is a one-time \$99 Grok Bot agent you install on your own account\./);
  assert.equal(html.includes("Placeholder button"), false);
  assert.equal(html.includes("The 22 agent kits"), true);
  assert.equal(html.includes("Draft preview"), false);
  assert.match(html, /\$99 one-time kit/);
  assert.match(html, /AI Workforce by Pragvance/);
  assert.match(html, /Done-for-You Complete Setup/);
  assert.match(html, /https:\/\/whop.com\/pragvance-ai\/ai-workforce-28\//);
  assert.match(html, /href="\/done-for-you"/);
  assert.match(html, /\$4,998|2 × \$2,499/);
  assert.equal(html.includes("skool.com"), false);
  assert.match(html, /\$199 one-time/);
  assert.equal(html.includes("$199–$249"), false);
  assert.equal(html.includes("A single price has not been set yet."), false);
  assert.match(html, /Get the \$99 kit/);
  assert.match(html, /Book the \$199 live setup call/);
  assert.equal(html.includes("Checkout opens soon"), false);
  assert.equal(html.includes("checkout not open"), false);
  assert.equal(html.includes("not connected to Stripe"), false);
  assert.equal(html.includes("Checkout isn't open yet"), false);
  assert.equal(html.includes("stripe.com"), false);
  assert.equal(html.includes("/api/checkout"), false);
  assert.equal(html.includes("Coming Soon"), false);
  assert.equal(html.includes("Join the waitlist"), false);
  assert.equal(html.includes("not for sale yet"), false);
  assert.equal(html.includes("Draft preview — not published."), false);
  assert.equal(draftLabelCount(html), 0);
  assert.match(html, /Stop managing your AI team. Get one ranked list of what needs your yes/);
  assert.match(html, /Step-by-step OBS Studio help, so every recording and stream looks and sounds right/);
  assert.match(html, /Turn your app idea into a working first version you can open, try, and approve/);
  assert.match(html, /Your all-in-one AI video studio — from live OBS recording to motion-polished vertical shorts/);
  assert.match(html, /One clear dashboard for where the business stands, who is doing what, and what to do next/);
  assert.match(html, /Detail page link/);
  assert.match(html, /publish-ready YouTube Shorts, Reels, TikToks, and landing-page videos/);
  assert.equal(html.includes("Role to be decided"), false);
  assert.equal(html.includes("Monday brief"), false);
  assert.equal(html.includes("Coming Soon"), false);
  assert.equal(html.includes(DRAFT_APPROVAL_LABEL), false);
  assert.match(html, /More agents/);
  assert.match(html, /Not assigned to a branch/);
  assert.equal(html.includes("Donna"), false);
  assert.equal(html.toLowerCase().includes("replace your team"), false);
  assert.match(html, /"@type":"ItemList"/);
  assert.match(html, /"numberOfItems":22/);
  assert.match(html, /"@type":"Product"/);
  assert.match(html, /"price":"99"/);
  assert.equal(html.includes('"price":"199"'), false);
  assert.equal(html.includes('"price":"249"'), false);
  assert.equal(html.includes('"price":"5000"'), false);
  for (const [, title] of ROSTER) {
    assert.ok(html.includes(title), title);
  }
  for (const name of REMOVED) {
    assert.equal(html.includes(name), false, name);
  }
  assert.equal((html.match(/View this agent/g) || []).length, 0);
  assert.equal((html.match(/Detail page link/g) || []).length, 22);
});

function extractAgentCards(html: string): string[] {
  const cards: string[] = [];
  const marker = '<div data-agent-card=""';
  let from = 0;
  while (from < html.length) {
    const start = html.indexOf(marker, from);
    if (start < 0) break;
    let depth = 0;
    let i = start;
    while (i < html.length) {
      if (html.startsWith("<div", i)) {
        depth += 1;
        i = html.indexOf(">", i) + 1;
        continue;
      }
      if (html.startsWith("</div>", i)) {
        depth -= 1;
        i += "</div>".length;
        if (depth === 0) {
          cards.push(html.slice(start, i));
          from = i;
          break;
        }
        continue;
      }
      i += 1;
    }
  }
  return cards;
}

test("each hub card stretches one link over the card and the checkbox does not navigate", async () => {
  const html = renderToStaticMarkup(createElement(HubPage));
  assert.equal(html.includes("MarketMind"), false);
  assert.equal(html.includes("marketmind"), false);
  const cards = extractAgentCards(html);
  assert.equal(cards.length, 22);
  for (const agent of AGENTS) {
    const href = `/agents-a-la-carte/${agent.slug}`;
    const card = cards.find((item) => item.includes(`href="${href}"`));
    assert.ok(card, agent.slug);
    assert.match(card, /^<div data-agent-card="" class="[^"]*\brelative\b/);
    assert.match(card, /\bcursor-pointer\b/);
    const overlay = card.match(/<a\b[^>]*data-card-link=""[^>]*>/);
    assert.ok(overlay, agent.slug);
    assert.match(overlay[0], new RegExp(`href="${href}"`));
    assert.match(overlay[0], /\bafter:absolute\b/);
    assert.match(overlay[0], /\bafter:inset-0\b/);
    assert.match(overlay[0], /\bafter:z-10\b/);
    const button = card.match(/<button\b[^>]*>/);
    assert.ok(button, agent.slug);
    assert.match(button[0], /type="button"/);
    assert.match(button[0], /\brelative\b/);
    assert.match(button[0], /\bz-20\b/);
    const linkAt = card.indexOf('data-card-link=""');
    const linkOpen = card.lastIndexOf("<a", linkAt);
    const linkClose = card.indexOf("</a>", linkAt);
    const buttonAt = card.indexOf("<button");
    assert.ok(buttonAt < linkOpen || buttonAt > linkClose, `${agent.slug} checkbox is outside the link`);
    assert.match(card, new RegExp(`<a\\b[^>]*href="${href}"[^>]*>\\s*Detail page link`));
    assert.match(card, /rounded-full/);
    assert.match(card, /data-detail-page-link=""/);
    assert.equal(card.includes("View this agent"), false);
    assert.ok(agent.cardBlurb, agent.slug);
    assert.equal(htmlHas(card, agent.cardBlurb), true, agent.slug);
    if (agent.slug === "news-curator") {
      assert.match(card, /Your all-in-one AI video studio — from live OBS recording to motion-polished vertical shorts/);
      assert.equal(card.includes("publish-ready YouTube Shorts"), false);
      assert.equal(card.includes("Studio &amp; Recording"), false);
    }
    if (agent.slug === "ai-audit-bot") {
      assert.match(card, /AI Audit Bot/);
      assert.match(card, /ai-audit-bot\.png/);
      assert.match(card, /<img\b[^>]*alt="AI Audit Bot"/);
      assert.equal(card.includes("illustration"), false);
    }
    assert.match(card, /\brelative z-20 mt-auto\b/);
  }
  const css = readFileSync("src/app/globals.css", "utf8");
  assert.match(css, /\[data-agent-card\]:has\(\.agent-card-link:focus-visible\)\s*\{[^}]*outline:\s*2px solid var\(--focus\)/);
  assert.match(css, /\.agent-card-link:focus-visible\s*\{[^}]*outline:\s*none/);

  const { JSDOM } = await import("jsdom");
  const dom = new JSDOM('<!doctype html><html><body><div id="root"></div></body></html>', {
    url: "http://localhost/agents-a-la-carte",
    pretendToBeVisual: true,
  });
  const previous = {
    window: globalThis.window,
    document: globalThis.document,
    HTMLElement: globalThis.HTMLElement,
    Node: globalThis.Node,
    self: globalThis.self,
  };
  for (const [key, value] of Object.entries({
    window: dom.window,
    document: dom.window.document,
    HTMLElement: dom.window.HTMLElement,
    Node: dom.window.Node,
    self: dom.window,
    IS_REACT_ACT_ENVIRONMENT: true,
  })) {
    Object.defineProperty(globalThis, key, { value, configurable: true, writable: true });
  }
  try {
    const React = await import("react");
    const { createRoot } = await import("react-dom/client");
    const { default: AgentCatalog } = await import("../src/components/agents/AgentCatalog.tsx");
    const container = dom.window.document.getElementById("root");
    assert.ok(container);
    const root = createRoot(container);
    await React.act(async () => {
      root.render(React.createElement(AgentCatalog));
    });
    for (const agent of AGENTS) {
      const href = `/agents-a-la-carte/${agent.slug}`;
      const overlay = container.querySelector(`a[data-card-link][href="${href}"]`);
      assert.ok(overlay, agent.slug);
      const card = overlay.closest("[data-agent-card]");
      assert.ok(card, agent.slug);
      const button = card.querySelector("button");
      assert.ok(button, agent.slug);
      assert.equal(button.getAttribute("aria-pressed"), "false", agent.slug);
      let anchorClicks = 0;
      for (const anchor of card.querySelectorAll("a")) {
        anchor.addEventListener("click", (event) => {
          anchorClicks += 1;
          event.preventDefault();
        });
      }
      const before = dom.window.location.href;
      await React.act(async () => {
        button.click();
      });
      assert.equal(anchorClicks, 0, agent.slug);
      assert.equal(dom.window.location.href, before, agent.slug);
      assert.equal(button.getAttribute("aria-pressed"), "true", agent.slug);
      assert.match(container.textContent ?? "", /1 selected/);
      assert.match(container.textContent ?? "", /Total \$99/);
      await React.act(async () => {
        button.click();
      });
      assert.equal(anchorClicks, 0, agent.slug);
      assert.equal(button.getAttribute("aria-pressed"), "false", agent.slug);
      assert.match(container.textContent ?? "", /0 selected/);
      assert.match(container.textContent ?? "", /Total \$0/);
    }
    await React.act(async () => {
      root.unmount();
    });
  } finally {
    for (const [key, value] of Object.entries(previous)) {
      Object.defineProperty(globalThis, key, { value, configurable: true, writable: true });
    }
    dom.window.close();
  }
});

async function withAgentCatalog(
  run: (ctx: {
    React: typeof import("react");
    container: HTMLElement;
    select: (slug: string) => Promise<void>;
  }) => Promise<void>,
) {
  const { JSDOM } = await import("jsdom");
  const dom = new JSDOM('<!doctype html><html><body><div id="root"></div></body></html>', {
    url: "http://localhost/agents-a-la-carte",
    pretendToBeVisual: true,
  });
  const previous = {
    window: globalThis.window,
    document: globalThis.document,
    HTMLElement: globalThis.HTMLElement,
    Node: globalThis.Node,
    self: globalThis.self,
  };
  for (const [key, value] of Object.entries({
    window: dom.window,
    document: dom.window.document,
    HTMLElement: dom.window.HTMLElement,
    Node: dom.window.Node,
    self: dom.window,
    IS_REACT_ACT_ENVIRONMENT: true,
  })) {
    Object.defineProperty(globalThis, key, { value, configurable: true, writable: true });
  }
  try {
    const React = await import("react");
    const { createRoot } = await import("react-dom/client");
    const { default: AgentCatalog } = await import("../src/components/agents/AgentCatalog.tsx");
    const container = dom.window.document.getElementById("root");
    assert.ok(container);
    const root = createRoot(container);
    await React.act(async () => {
      root.render(React.createElement(AgentCatalog));
    });
    const select = async (slug: string) => {
      const overlay = container.querySelector(`a[data-card-link][href="/agents-a-la-carte/${slug}"]`);
      assert.ok(overlay, slug);
      const card = overlay.closest("[data-agent-card]");
      assert.ok(card, slug);
      const button = card.querySelector("button");
      assert.ok(button, slug);
      await React.act(async () => {
        button.click();
      });
    };
    await run({ React, container, select });
    await React.act(async () => {
      root.unmount();
    });
  } finally {
    for (const [key, value] of Object.entries(previous)) {
      Object.defineProperty(globalThis, key, { value, configurable: true, writable: true });
    }
    dom.window.close();
  }
}

function stickyBar(container: HTMLElement): HTMLElement {
  const bar = container.querySelector("[data-kit-selection-bar]");
  assert.ok(bar, "sticky kit selection bar");
  return bar as HTMLElement;
}

function assertStickyBarLists(container: HTMLElement, agents: readonly { slug: string; title: string }[]) {
  const bar = stickyBar(container);
  const text = bar.textContent ?? "";
  assert.equal(/\+\s*\d+\s*more/i.test(text), false, "sticky bar must not truncate names with +N more");
  const chips = [...bar.querySelectorAll("[data-selected-kit]")];
  assert.equal(chips.length, agents.length);
  for (const agent of agents) {
    assert.equal(text.includes(agent.title), true, agent.title);
    const chip = bar.querySelector(`[data-selected-kit="${agent.slug}"]`);
    assert.ok(chip, agent.slug);
    assert.equal((chip.textContent ?? "").includes(agent.title), true, agent.slug);
    const remove = chip.querySelector("button");
    assert.ok(remove, `${agent.slug} remove`);
    assert.match(remove.getAttribute("aria-label") ?? "", new RegExp(`Remove ${agent.title}`));
  }
}

test("the sticky selection bar lists every selected agent name for 1, 5, and 22 kits", async () => {
  await withAgentCatalog(async ({ React, container, select }) => {
    const one = AGENTS[13];
    await select(one.slug);
    assert.match(container.textContent ?? "", /1 selected/);
    assertStickyBarLists(container, [one]);

    const five = AGENTS.slice(0, 5);
    await select(one.slug);
    for (const agent of five) await select(agent.slug);
    assert.match(container.textContent ?? "", /5 selected/);
    assertStickyBarLists(container, five);

    for (const agent of five) await select(agent.slug);
    for (const agent of AGENTS) await select(agent.slug);
    assert.match(container.textContent ?? "", /22 selected/);
    assertStickyBarLists(container, AGENTS);

    const firstChip = stickyBar(container).querySelector(`[data-selected-kit="${AGENTS[0].slug}"] button`);
    assert.ok(firstChip);
    await React.act(async () => {
      firstChip.click();
    });
    assert.match(container.textContent ?? "", /21 selected/);
    assertStickyBarLists(
      container,
      AGENTS.filter((agent) => agent.slug !== AGENTS[0].slug),
    );
    assert.equal((stickyBar(container).textContent ?? "").includes(AGENTS[0].title), false);

    const clear = [...stickyBar(container).querySelectorAll("button")].find((button) => button.textContent === "Clear");
    assert.ok(clear);
    await React.act(async () => {
      clear.click();
    });
    assert.match(container.textContent ?? "", /0 selected/);
    assert.equal(stickyBar(container).querySelectorAll("[data-selected-kit]").length, 0);
  });
});

test("the roster is the current 22, with VidBot in Hack Bot's old slot", () => {
  assert.equal(AGENTS.length, 22);
  assert.deepEqual(
    AGENTS.map((agent) => [agent.slug, agent.title, agent.status]),
    ROSTER.map((row) => [...row]),
  );
  assert.equal(AGENTS[13].slug, "vidbot");
  assert.match(AGENTS[13].summary, /OBS Studio/);
  assert.equal(AGENTS[13].summary.includes("minutes, not hours"), false);
  assert.equal(AGENTS.every((agent) => Boolean(TIERS[agent.tier])), true);
  assert.equal(AGENTS.every((agent) => agent.featureCategories?.length === 4), true);
  assert.equal(
    AGENTS.every((agent) => agent.featureCategories?.every((category) => category.items.length === 3)),
    true,
  );
  assert.equal(AGENTS.every((agent) => Boolean(agent.cardBlurb && agent.note)), true);
  const tierOf = (slug: string) => AGENTS.find((agent) => agent.slug === slug)?.tier;
  for (const slug of ["chief-of-staff", "coo", "board-admin", "work-tracker"]) assert.equal(tierOf(slug), "coordination", slug);
  for (const slug of ["app-builder", "website-builder", "bot-builder", "dashboard-builder"]) assert.equal(tierOf(slug), "builder", slug);
  for (const slug of ["sales-manager", "chief-revenue-officer", "social-bot", "content-marketer", "tiktokbot", "news-curator"]) assert.equal(tierOf(slug), "growth", slug);
  for (const slug of ["research-desk", "opportunity-analyst", "product-judge", "taskmaster", "filing-clerk", "subscript", "vidbot"]) assert.equal(tierOf(slug), "specialist", slug);
  assert.equal(AGENTS[0].summary.includes("working first version"), true);
  assert.equal(Boolean(AGENTS[0].outcomes), false);
  assert.equal(Boolean(AGENTS[19].outcomes), true);
  assert.equal(AGENTS.filter((agent) => agent.outcomes && agent.outcomes.length > 0).length, 21);
  assert.equal(AGENTS[20].slug, "dashboard-builder");
  assert.equal(AGENTS[21].slug, "ai-audit-bot");
  assert.equal(AGENTS[21].title, "AI Audit Bot");
  assert.equal(AGENTS[21].heroCategory, "AI SEARCH VISIBILITY");
  assert.equal(AGENTS[21].photo, "/agents/faces/ai-audit-bot.png");
  assert.match(AGENTS[21].summary, /free AI search visibility audit/);
  assert.equal(AGENTS[20].outcomes?.length, 9);
  assert.match(AGENTS[20].summary, /drowning in tabs/);
  assert.match(AGENTS[20].cardDescription ?? "", /plain-English dashboard/);
  assert.match(AGENTS[20].featureCategories?.[1]?.items[2]?.body ?? "", /weekly P&L and sales margin rollup/);
  assert.equal(
    AGENTS.find((agent) => agent.slug === "news-curator")?.featureCategories?.[3]?.items[2]?.title,
    "Bring your own stack & scale",
  );
  assert.match(
    AGENTS.find((agent) => agent.slug === "news-curator")?.featureCategories?.[3]?.items[2]?.body ?? "",
    /HeyGen, Higgsfield, Opus Clip, HyperFrames, Figma, or Google Drive/,
  );
  assert.equal(
    AGENTS.find((agent) => agent.slug === "news-curator")?.offerPathLabel,
    "Your path from one kit to a full AI media department",
  );
  assert.equal(
    AGENTS.filter((agent) => agent.slug !== "news-curator").every((agent) => !agent.offerPathLabel),
    true,
  );
  assert.equal(AGENTS.find((agent) => agent.slug === "bot-builder")?.summary.includes("Agent Architect"), false);
  assert.equal(AGENTS.find((agent) => agent.slug === "social-bot")?.title, "Social Bot");
  assert.equal(AGENTS.find((agent) => agent.slug === "subscript")?.title, "Subscript");
  assert.equal(AGENTS.find((agent) => agent.slug === "tiktokbot")?.title, "TikTokBot");
  assert.equal(AGENTS.find((agent) => agent.slug === "coo")?.title, "COO");
  assert.equal(AGENTS.find((agent) => agent.slug === "social-bot")?.status, "draft");
  assert.equal(AGENTS.find((agent) => agent.slug === "content-marketer")?.status, "draft");
  assert.equal(AGENTS.find((agent) => agent.slug === "subscript")?.status, "draft");
  assert.equal(AGENTS.find((agent) => agent.slug === "tiktokbot")?.status, "draft");
  assert.equal(AGENTS[0].status, "draft");
  assert.equal(AGENTS[19].status, "draft");
  assert.equal(AGENTS[20].status, "draft");
  assert.equal(AGENTS.find((agent) => agent.slug === "chief-of-staff")?.parent, undefined);
  assert.equal(AGENTS.find((agent) => agent.slug === "coo")?.parent, "chief-of-staff");
  assert.equal(AGENTS.find((agent) => agent.slug === "bot-builder")?.parent, "chief-of-staff");
  assert.equal(AGENTS.find((agent) => agent.slug === "opportunity-analyst")?.parent, "chief-of-staff");
  assert.equal(AGENTS.filter((agent) => agent.parent).length, 3);
  assert.equal(AGENTS.filter((agent) => agent.status === "draft").length, 22);
  assert.deepEqual(
    generateStaticParams().map((item) => item.slug),
    ROSTER.map((row) => row[0]),
  );
  assert.deepEqual(portraitSlugs().sort(), ROSTER.map((row) => row[0]).sort());
});

test("detail pages use the public summaries as Draft copy pending approval", async () => {
  const vidbot = renderToStaticMarkup(
    await AgentPage({ params: Promise.resolve({ slug: "vidbot" }) }),
  );
  assert.match(vidbot, /<h1\b[^>]*>\s*VidBot\s*<\/h1>/);
  assert.equal(draftLabelCount(vidbot), 0);
  assert.equal(vidbot.includes("minutes, not hours"), false);
  assert.equal(vidbot.includes("the fix gets made for you"), false);
  assert.match(vidbot, /Step-by-step OBS Studio help, so every recording and stream looks and sounds right/);
  assert.match(vidbot, /OBS Setup Help/);
  assert.match(vidbot, /Picture &amp; Sound Checks/);
  assert.match(vidbot, /Safe Recordings/);
  assert.match(vidbot, /Shorts &amp; Screen Privacy/);
  assert.match(vidbot, />01</);
  assert.match(vidbot, />04</);
  assert.equal(/Who it(?:'|&#x27;|&apos;)s for/.test(vidbot), false);
  assert.match(vidbot, /Start with the VidBot kit/);
  assert.match(vidbot, /Hand VidBot one job/);
  assert.match(vidbot, /AI Workforce by Pragvance/);
  assert.match(vidbot, /\$4,998|2 × \$2,499/);
  assert.equal(vidbot.includes("skool.com"), false);
  assert.match(vidbot, /\$199 one-time/);
  assert.equal(vidbot.includes("$199–$249"), false);
  assert.equal(vidbot.includes("stripe.com"), false);
  assert.equal(vidbot.includes("Week-1"), false);
  assert.equal(vidbot.includes("An OBS Studio how-to helper."), false);
  assert.match(vidbot, /Your path from one kit to a full AI department/);
  assert.match(vidbot, /See your path from one kit to a full AI department/);
  assert.equal(vidbot.includes("full AI media department"), false);
  assert.match(vidbot, /Get the \$99 kit/);
  assert.match(vidbot, /Book the \$199 live setup call/);
  assert.equal(vidbot.includes("checkout not open"), false);

  const news = renderToStaticMarkup(
    await AgentPage({ params: Promise.resolve({ slug: "news-curator" }) }),
  );
  assert.match(news, /MediaBot/);
  assert.equal(news.includes("News Curator"), false);
  assert.equal((news.match(/<h1\b/g) || []).length, 1);
  assert.match(news, /<h1\b[^>]*>\s*MediaBot\s*<\/h1>/);
  assert.match(news, /Your all-in-one AI video studio — from live OBS recording to motion-polished vertical shorts/);
  assert.equal(news.includes("MediaBot turns raw screen recordings, talking-head takes"), false);
  assert.equal(news.includes("What MediaBot Does"), false);
  assert.match(news, /Studio &amp; Recording/);
  assert.match(news, /Clipping &amp; Vertical Formatting/);
  assert.match(news, /Motion Graphics &amp; Captions/);
  assert.match(news, /Privacy, Safety &amp; Scaling/);
  assert.match(news, /Live OBS Studio coaching/);
  assert.match(news, /Fast mic &amp; camera pre-flight/);
  assert.match(news, /Crash-proof recordings/);
  assert.match(news, /Timestamped highlights/);
  assert.match(news, /Phone-ready 9:16 cuts/);
  assert.match(news, /Multi-platform output/);
  assert.match(news, /Animated hooks &amp; titles/);
  assert.match(news, /Scene-by-scene captions/);
  assert.match(news, /Visual contact sheets/);
  assert.match(news, /Screen-privacy guardrails/);
  assert.match(news, /Non-destructive versions/);
  assert.match(news, /Bring your own stack &amp; scale/);
  assert.match(news, /HeyGen, Higgsfield, Opus Clip, HyperFrames, Figma, or Google Drive/);
  assert.equal(news.includes("Solo today, team tomorrow"), false);
  assert.match(news, /Drafts and review-ready MP4s only/);
  assert.match(news, /never publishes, spends credits, uploads files, or deletes recordings without your explicit yes/);
  assert.equal(news.includes("Turn your business news into a short, branded video update"), false);
  assert.equal(news.includes("The MediaBot role is still being decided"), false);
  assert.equal(news.includes("the same $99 kit terms apply"), false);
  assert.match(news, /Put MediaBot to work on your marketing and sales/);
  assert.match(news, /Your path from one kit to a full AI media department/);
  assert.match(news, /See your path from one kit to a full AI media department/);
  assert.equal(news.includes("Your path from one kit to a full AI department"), false);
  assert.equal(news.includes("See your path from one kit to a full AI department"), false);
  assert.equal(draftLabelCount(news), 0);
  assert.equal(news.toLowerCase().includes("newscast"), false);
  assert.equal(news.includes("Sorts articles"), false);
  assert.equal(news.includes("Week-1"), false);

  const mediaMeta = await generateMetadata({ params: Promise.resolve({ slug: "news-curator" }) });
  assert.equal(
    mediaMeta.title && typeof mediaMeta.title === "object" && "absolute" in mediaMeta.title
      ? mediaMeta.title.absolute
      : mediaMeta.title,
    "MediaBot | Agents a la Carte",
  );
  assert.match(String(mediaMeta.description), /publish-ready YouTube Shorts/);
  assert.equal(mediaMeta.alternates?.canonical, "https://www.pragvance.ai/agents-a-la-carte/news-curator");

  const app = renderToStaticMarkup(
    await AgentPage({ params: Promise.resolve({ slug: "app-builder" }) }),
  );
  assert.match(app, /App Builder/);
  assert.equal(draftLabelCount(app), 0);
  assert.match(app, /Start building with App Builder/);
  assert.match(app, /Turn your app idea into a working first version you can open, try, and approve/);
  assert.match(app, /Plan the First Slice/);
  assert.match(app, /You Approve Every Launch/);
  assert.match(app, /First-slice brief/);
  assert.equal(app.includes("Week-1"), false);
  assert.equal(app.includes("click path"), false);
  assert.equal(app.includes("Description verified"), false);
  assert.equal(/Who it(?:'|&#x27;|&apos;)s for/.test(app), false);
  assert.match(app, /Your path from one kit to a full AI department/);
  assert.equal(app.includes("full AI media department"), false);

  const appMeta = await generateMetadata({ params: Promise.resolve({ slug: "app-builder" }) });
  assert.match(String(appMeta.description), /Turns a product idea into a first-slice brief/);

  const staff = renderToStaticMarkup(
    await AgentPage({ params: Promise.resolve({ slug: "chief-of-staff" }) }),
  );
  assert.equal((staff.match(/<h1\b/g) || []).length, 1);
  assert.match(staff, /<h1\b[^>]*>\s*Chief of Staff\s*<\/h1>/);
  assert.equal(draftLabelCount(staff), 0);
  assert.match(staff, /Stop managing your AI team. Get one ranked list of what needs your yes/);
  assert.match(staff, /Route &amp; Assign/);
  assert.match(staff, /Your Decisions List/);
  assert.match(staff, /Morning &amp; Evening Digests/);
  assert.match(staff, /Control &amp; Standalone Mode/);
  assert.match(staff, />01</);
  assert.match(staff, />04</);
  assert.match(staff, /Drafts and decision lists only/);
  assert.equal(staff.includes("Keeps your AI team pointed at the same goals"), false);
  assert.equal(staff.includes("<h2"), true);
  assert.match(staff, /Real-life scenarios/);
  assert.match(staff, /<h2\b[^>]*>\s*Sound familiar\?\s*<\/h2>/);
  assert.match(staff, /Have you ever forgotten which AI agent you assigned to a job\?/);
  assert.match(staff, /Your chief of staff never forgets\. He(?:'|&#x27;|&apos;)ll redirect you to the right agent\./);
  assert.match(staff, /I really like when my chief of staff gives me an update at the end of the day, and in the morning I get a briefing of what is on my to-do list\./);
  assert.match(staff, /Your chief of staff remembers and sees it all\./);
  assert.match(staff, /What(?:'|&#x27;|&apos;)s done today\? What(?:'|&#x27;|&apos;)s still waiting on you\?/);
  assert.match(staff, /Tired of keeping every AI on the same page\?/);
  assert.equal(staff.includes("Do you ever forget"), false);
  assert.equal((staff.match(/<h1\b/g) || []).length, 1);
  assert.equal(staff.includes("You chase agents less"), false);
  assert.equal(staff.includes("nothing goes out"), false);
  assert.equal(staff.includes("no work done twice"), false);
  assert.match(staff, /Who it(?:'|&#x27;|&apos;)s for:/);
  assert.equal(staff.includes("depends on the agents and tools you already run"), false);
  assert.match(staff, /Add Chief of Staff to the agents you already run/);
  assert.match(staff, /three or more AI agents/);
  assert.match(staff, /He keeps your other agents working together/);
  assert.equal(staff.includes("Checkout isn't open yet"), false);
  assert.match(staff, /Get the \$99 kit/);
  assert.match(staff, /Book the \$199 live setup call/);
  assert.equal(staff.includes("replace your team"), false);
  assert.match(staff, /href="\/agents-a-la-carte\/coo"/);
  assert.match(staff, /href="\/agents-a-la-carte\/website-builder"/);
  assert.equal(staff.includes("News Curator"), false);
  assert.match(staff, /"@type":"Service"/);
  assert.match(staff, /"price":"99"/);
  assert.equal(staff.includes("aggregateRating"), false);
  assert.equal(staff.includes("FAQPage"), false);
  assert.match(staff, /Back to all 22 kits/);
  assert.equal(staff.includes("Monday brief"), false);
  assert.equal(staff.includes("CSV"), false);

  const cosMeta = await generateMetadata({ params: Promise.resolve({ slug: "chief-of-staff" }) });
  assert.equal(cosMeta.alternates?.canonical, "https://pragvance.ai/agents-a-la-carte/chief-of-staff");
  assert.equal(String(cosMeta.description).includes("Checkout isn't open yet"), false);
  assert.match(String(cosMeta.description), /\$99 one-time install/);
  assert.equal(String(cosMeta.description).includes("each request gets an owner"), false);
  const cosRobots = cosMeta.robots;
  assert.equal(cosRobots && typeof cosRobots === "object" && !Array.isArray(cosRobots) && cosRobots.index, true);

  const social = renderToStaticMarkup(
    await AgentPage({ params: Promise.resolve({ slug: "social-bot" }) }),
  );
  assert.equal(draftLabelCount(social), 0);
  assert.match(social, /Your approved content prepared and scheduled for LinkedIn, YouTube, and TikTok, on time/);
  assert.match(social, /Platform Fit/);
  assert.match(social, /Your Green Light/);
  assert.equal(social.includes("Coming Soon"), false);
  assert.equal(social.includes("Join the waitlist"), false);
  assert.equal(social.includes("not for sale yet"), false);
  // Page title stays on the roster name until Mark decides.
  assert.match(social, /<h1\b[^>]*>\s*Social Bot\s*<\/h1>/);
  assert.equal(social.includes("Social Media Manager"), false);

  const sub = renderToStaticMarkup(
    await AgentPage({ params: Promise.resolve({ slug: "subscript" }) }),
  );
  assert.match(sub, /<h1\b[^>]*>\s*Subscript\s*<\/h1>/);
  assert.match(sub, /Every recurring charge in one list, with warnings before renewals charge you/);
  assert.equal(sub.includes("Subscription & Bill Auditor"), false);
  assert.match(sub, /Find Every Charge/);
  assert.match(sub, /Lists, warnings, and cancel drafts only/);

  const dashboard = renderToStaticMarkup(
    await AgentPage({ params: Promise.resolve({ slug: "dashboard-builder" }) }),
  );
  assert.match(dashboard, /<h1\b[^>]*>\s*Dashboard Builder\s*<\/h1>/);
  assert.match(dashboard, /Most owners aren(?:'|&#x27;|&apos;)t short on data/);
  assert.match(dashboard, /drowning in tabs/);
  assert.match(dashboard, /Guided Setup &amp; Safe Preview/);
  assert.match(dashboard, /Four-Tab Executive Layout/);
  assert.match(dashboard, /Workflow &amp; Team Visibility/);
  assert.match(dashboard, /Privacy &amp; Trust Guardrails/);
  assert.match(dashboard, /Needs you, In progress, and Done/);
  assert.match(dashboard, /weekly P&amp;L and sales margin rollup/);
  assert.match(dashboard, /spreadsheet or CSV fallback/);
  assert.match(dashboard, /Never invents numbers or replaces a failed source with zero/);
  assert.match(dashboard, /Read-only dashboards and drafts only/);
  assert.match(dashboard, /Start building with Dashboard Builder/);
  assert.match(dashboard, /Back to all 22 kits/);
  assert.equal(dashboard.includes("Claude"), false);
  assert.equal(dashboard.includes("Donna"), false);

  const dashboardMeta = await generateMetadata({ params: Promise.resolve({ slug: "dashboard-builder" }) });
  assert.equal(
    dashboardMeta.title && typeof dashboardMeta.title === "object" && "absolute" in dashboardMeta.title
      ? dashboardMeta.title.absolute
      : dashboardMeta.title,
    "Dashboard Builder | Agents a la Carte",
  );
  assert.match(String(dashboardMeta.description), /drowning in tabs/);
  assert.equal(dashboardMeta.alternates?.canonical, "https://www.pragvance.ai/agents-a-la-carte/dashboard-builder");

  const tiktok = renderToStaticMarkup(
    await AgentPage({ params: Promise.resolve({ slug: "tiktokbot" }) }),
  );
  assert.match(tiktok, /<h1\b[^>]*>\s*TikTokBot\s*<\/h1>/);
  assert.match(tiktok, /TikTok hooks, a clear next post for each offer, and a monthly read on results/);
  assert.match(tiktok, /Hooks &amp; Scripts/);
  assert.equal(tiktok.includes("Short-Form Video Marketer"), false);

  const coo = renderToStaticMarkup(
    await AgentPage({ params: Promise.resolve({ slug: "coo" }) }),
  );
  assert.match(coo, /<h1\b[^>]*>\s*COO\s*<\/h1>/);
  assert.match(coo, /Know what actually got finished, checked against what you asked for, and hear when it stalls/);
  assert.match(coo, /Clear Orders/);
  assert.equal(coo.includes("actually gets finished"), false);

  const cro = renderToStaticMarkup(
    await AgentPage({ params: Promise.resolve({ slug: "chief-revenue-officer" }) }),
  );
  assert.match(cro, /See the gap to your monthly revenue target and the one fix that closes it fastest/);
  assert.match(cro, /like booking a call if you use one/);
  assert.match(cro, /Put Chief Revenue Officer to work on your marketing and sales/);
  assert.match(cro, /Your path from one kit to a full AI department/);
  assert.equal(cro.includes("full AI media department"), false);

  const meta = await generateMetadata({ params: Promise.resolve({ slug: "vidbot" }) });
  assert.equal(
    meta.title && typeof meta.title === "object" && "absolute" in meta.title
      ? meta.title.absolute
      : meta.title,
    "VidBot | Agents a la Carte",
  );
  assert.equal(meta.alternates?.canonical, "https://www.pragvance.ai/agents-a-la-carte/vidbot");
  assert.match(String(meta.description), /Look and sound professional on every OBS Studio recording/);
  const robots = meta.robots;
  assert.equal(robots && typeof robots === "object" && !Array.isArray(robots) && robots.index, true);

  await assert.rejects(() => AgentPage({ params: Promise.resolve({ slug: "hack-bot" }) }));
  await assert.rejects(() => AgentPage({ params: Promise.resolve({ slug: "not-an-agent" }) }));
});

test("retired slugs redirect, and public copy stays commercially safe", () => {
  const config = readFileSync("next.config.ts", "utf8");
  for (const { from, to } of RETIRED_SLUG_REDIRECTS) {
    assert.ok(config.includes(`/agents-a-la-carte/${from}`), from);
    assert.ok(config.includes(`/agents-a-la-carte/${to}`), to);
  }
  assert.ok(config.includes("/agents-a-la-carte/hack-bot"));
  assert.ok(config.includes("/agents-a-la-carte/vidbot"));

  const files = [
    ...walk("src/app/agents-a-la-carte"),
    ...walk("src/components/agents"),
    "src/lib/agents-a-la-carte.ts",
  ];
  const hits: string[] = [];
  for (const file of files) {
    const text = readFileSync(file, "utf8");
    for (const pattern of BANNED) {
      if (pattern.test(text)) hits.push(`${file} :: ${pattern}`);
    }
    for (const name of REMOVED) {
      if (name === "Hack Bot" && file.endsWith("agents-a-la-carte.ts")) continue;
      if (text.includes(name) && !file.includes("agents-a-la-carte.ts")) {
        hits.push(`${file} :: ${name}`);
      }
    }
  }
  assert.deepEqual(hits, []);

  const urls = sitemap().map((entry) => entry.url);
  assert.equal(urls.some((url) => url.endsWith("/agents-a-la-carte")), true);
  assert.equal(urls.some((url) => url.endsWith("/done-for-you")), true);
  for (const agent of AGENTS) {
    assert.equal(urls.some((url) => url.endsWith(`/agents-a-la-carte/${agent.slug}`)), true, agent.slug);
  }

  const llms = readFileSync("public/llms.txt", "utf8");
  assert.match(llms, /www\.pragvance\.ai\/agents-a-la-carte/);
  assert.match(llms, /MediaBot: Your all-in-one AI video studio — from live OBS recording to motion-polished vertical shorts/);
  assert.match(llms, /agents-a-la-carte\/news-curator/);
  assert.match(llms, /Dashboard Builder:/);
  assert.match(llms, /agents-a-la-carte\/dashboard-builder/);
  assert.match(llms, /Twenty-two kits are listed as one set/);
  assert.match(llms, /AI Audit Bot:/);
  assert.match(llms, /agents-a-la-carte\/ai-audit-bot/);
  assert.equal(llms.includes("MarketMind"), false);
  assert.equal(llms.includes("marketmind"), false);
  assert.equal(llms.includes("Coming Soon"), false);
  assert.match(llms, /Practical AI\. Built to advance your business\./);
  assert.equal(statusLabel("draft"), DRAFT_APPROVAL_LABEL);
  assert.equal(statusLabel("role-pending"), "Role to be decided");
});

test("every kit detail page renders four categorized feature cards", async () => {
  for (const agent of AGENTS) {
    const html = renderToStaticMarkup(
      await AgentPage({ params: Promise.resolve({ slug: agent.slug }) }),
    );
    assert.equal(agent.featureCategories?.length, 4, agent.slug);
    assert.match(html, new RegExp(`<h1\\b[^>]*>\\s*${agent.title}\\s*</h1>`));
    if (agent.slug === "ai-audit-bot") {
      assert.equal(html.includes("<wbr"), false);
      assert.equal(html.includes("MarketMind"), false);
      assert.equal(html.includes("marketmind"), false);
      assert.match(html, /ai-audit-bot\.png/);
      assert.match(html, /<img\b[^>]*alt="AI Audit Bot"/);
      assert.equal(html.includes("illustration"), false);
    }
    for (const [index, category] of (agent.featureCategories ?? []).entries()) {
      assert.equal(htmlHas(html, category.title), true, `${agent.slug} ${category.title}`);
      assert.match(html, new RegExp(`>${String(index + 1).padStart(2, "0")}<`));
      for (const item of category.items) {
        assert.equal(htmlHas(html, item.title), true, `${agent.slug} ${item.title}`);
      }
    }
    if (agent.note) assert.equal(htmlHas(html, agent.note), true, agent.slug);
    if (agent.slug === "news-curator") {
      assert.match(html, /full AI media department/);
      assert.equal(html.includes("Your path from one kit to a full AI department"), false);
    } else {
      assert.match(html, /full AI department/);
      assert.equal(html.includes("full AI media department"), false);
    }
    const meta = await generateMetadata({ params: Promise.resolve({ slug: agent.slug }) });
    assert.ok(meta.alternates?.canonical, agent.slug);
    assert.ok(meta.description, agent.slug);
  }
});

test("website builder detail uses the signal layout without changing other kits", async () => {
  const html = renderToStaticMarkup(
    await AgentPage({ params: Promise.resolve({ slug: "website-builder" }) }),
  );
  assert.equal((html.match(/<h1\b/g) || []).length, 1);
  assert.match(html, /<h1\b[^>]*>\s*Website Builder\s*<\/h1>/);
  assert.match(html, /A premium website built to be found by buyers on Google and in AI answers/);
  assert.match(html, /Get the \$99 kit/);
  assert.match(html, /href="#features"/);
  assert.match(html, /Explore the kit/);
  assert.match(html, /One-time purchase · Requires your own Grok Bot account/);
  assert.match(html, /id="features"/);
  assert.match(html, /aria-hidden="true"/);
  assert.equal((html.match(/<path fill="none" stroke="url\(#wb-flow\)"/g) || []).length, 46);
  assert.match(html, /Premium Design/);
  assert.match(html, /Built to Be Found/);
  assert.match(html, /Clean, Correct Builds/);
  assert.match(html, /You Approve Every Change/);
  assert.match(html, />01</);
  assert.match(html, />04</);
  assert.match(html, /Draft previews only/);
  assert.match(html, /href="#offer-ladder"/);
  assert.match(html, /Back to all 22 kits/);
  assert.match(html, /\$99 one-time kit/);
  assert.match(html, /from \$50\/mo/);
  assert.match(html, /\$4,998|2 × \$2,499/);
  assert.match(html, /\$199 one-time/);
  assert.match(html, /"@type":"BreadcrumbList"/);
  assert.equal(html.includes("rounded-[28px]"), false);
  assert.match(html, /wb-portrait/);

  const meta = await generateMetadata({ params: Promise.resolve({ slug: "website-builder" }) });
  assert.equal(
    meta.title && typeof meta.title === "object" && "absolute" in meta.title
      ? meta.title.absolute
      : meta.title,
    "Website Builder | Agents a la Carte",
  );
  assert.equal(meta.alternates?.canonical, "https://www.pragvance.ai/agents-a-la-carte/website-builder");
  assert.ok(meta.description);
  assert.ok(meta.openGraph);

  const vidbot = renderToStaticMarkup(
    await AgentPage({ params: Promise.resolve({ slug: "vidbot" }) }),
  );
  assert.equal(vidbot.includes("Explore the kit"), false);
  assert.equal(vidbot.includes("wb-portrait"), false);
  assert.match(vidbot, /See your path from one kit to a full AI department/);
});

test("ai audit bot detail uses the same kit hero layout as website builder", async () => {
  const html = renderToStaticMarkup(
    await AgentPage({ params: Promise.resolve({ slug: "ai-audit-bot" }) }),
  );
  assert.equal((html.match(/<h1\b/g) || []).length, 1);
  assert.match(html, /<h1\b[^>]*>\s*AI Audit Bot\s*<\/h1>/);
  assert.equal(html.includes("<wbr"), false);
  assert.equal(html.includes("MarketMind"), false);
  assert.equal(html.includes("marketmind"), false);
  assert.match(html, /ai-audit-bot\.png/);
  assert.match(html, /<img\b[^>]*alt="AI Audit Bot"/);
  assert.equal(html.includes("illustration"), false);
  assert.match(html, /AI SEARCH VISIBILITY/);
  assert.match(html, /free AI search visibility audit/);
  assert.match(html, /Get the \$99 kit/);
  assert.match(html, /href="#features"/);
  assert.match(html, /Explore the kit/);
  assert.match(html, /One-time purchase · Requires your own Grok Bot account/);
  assert.match(html, /id="features"/);
  assert.equal((html.match(/<path fill="none" stroke="url\(#wb-flow\)"/g) || []).length, 46);
  assert.match(html, /Free AI Visibility Audit/);
  assert.match(html, /Three Fixes That Matter/);
  assert.match(html, /Drafts Ready to Ship/);
  assert.match(html, /You Approve Every Change/);
  assert.match(html, />01</);
  assert.match(html, />04</);
  assert.match(html, /Draft briefs only/);
  assert.match(html, /href="#offer-ladder"/);
  assert.match(html, /Back to all 22 kits/);
  assert.match(html, /\$99 one-time kit/);
  assert.match(html, /"@type":"BreadcrumbList"/);
  assert.match(html, /wb-portrait/);
  assert.equal(html.includes("Donna"), false);
  assert.equal(html.includes("Genius"), false);

  const meta = await generateMetadata({ params: Promise.resolve({ slug: "ai-audit-bot" }) });
  assert.equal(
    meta.title && typeof meta.title === "object" && "absolute" in meta.title
      ? meta.title.absolute
      : meta.title,
    "AI Audit Bot | Agents a la Carte",
  );
  assert.equal(meta.alternates?.canonical, "https://www.pragvance.ai/agents-a-la-carte/ai-audit-bot");
  assert.match(String(meta.description), /free AI search visibility audit/);
  assert.ok(meta.openGraph);

  const dashboard = renderToStaticMarkup(
    await AgentPage({ params: Promise.resolve({ slug: "dashboard-builder" }) }),
  );
  assert.equal(dashboard.includes("Explore the kit"), false);
  assert.equal(dashboard.includes("wb-portrait"), false);
});
