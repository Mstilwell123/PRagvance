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
  assert.equal(metadata.alternates?.canonical, "https://pragvance.ai/agentos");
  assert.equal(
    metadata.robots && typeof metadata.robots === "object" && !Array.isArray(metadata.robots) && metadata.robots.index,
    true,
  );
  assert.match(String(metadata.openGraph?.title), /Agent OS — Set Up an AI Agent Team \| Pragvance/);
  assert.equal(metadata.openGraph?.url, "https://pragvance.ai/agentos");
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
  assert.match(html, /Claude, Codex, Cursor, and OpenClaw/);
  assert.match(html, /roles and reporting lines/);
  assert.match(html, /acts as the board/);
  assert.match(html, /approving strategy, hires, and budgets/);
  assert.match(html, /wake on a schedule or when work is assigned/);
  assert.match(html, /pause automatically when they hit/);
  assert.match(html, /Every task, tool call, and decision is logged/);
  assert.match(html, /One deployment can run many separate companies/);
  assert.match(html, /[Bb]ring your own AI keys/);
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
  assert.equal(faqLd.mainEntity.length, 5);
  for (const item of faqLd.mainEntity) {
    const details = html.slice(html.indexOf(`>${item.name}<`));
    const answer = details.slice(details.indexOf("<p"), details.indexOf("</p>"));
    const answerText = answer.replace(/<[^>]+>/g, "").replaceAll("&#x27;", "'").replaceAll("&amp;", "&");
    assert.equal(answerText, item.acceptedAnswer.text);
  }

  const source = readFileSync("src/app/agentos/page.tsx", "utf8");
  assert.equal(source.toLowerCase().includes("paperclip"), false);
  assert.equal(source.includes("whop"), false);
  assert.equal(source.includes("calendly"), false);
});

test("sitemap and llms.txt include Agent OS, and main nav does not", () => {
  const urls = sitemap().map((entry) => entry.url);
  assert.equal(urls.some((url) => url.endsWith("/agentos")), true);

  const llms = readFileSync("public/llms.txt", "utf8");
  assert.match(llms, /https:\/\/pragvance\.ai\/agentos/);

  assert.equal(NAV.some((item) => item.href === "/agentos"), false);
  assert.equal(HEADER_NAV.some((item) => item.href === "/agentos"), false);
});
