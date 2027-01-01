import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import AiAuditPage, { metadata } from "../src/app/ai-audit/page.tsx";
import Header from "../src/components/Header.tsx";
import sitemap from "../src/app/sitemap.ts";
import { HEADER_NAV } from "../src/lib/site.ts";
import { validateLead } from "../src/lib/lead.ts";
import { contactLeadUpsert } from "../src/lib/crm.server.ts";

function visible(html: string) {
  return html.replace(/<script[\s\S]*?<\/script>/g, "").replaceAll("&#x27;", "'").replaceAll("&amp;", "&");
}

test("ai-audit page renders one H1, the lead form, and the Sample dashboard", () => {
  const html = renderToStaticMarkup(createElement(AiAuditPage));
  const body = visible(html);

  assert.equal((html.match(/<h1\b/g) || []).length, 1);
  assert.match(html, /AI Visibility and Foundation Audit/);
  assert.match(html, /ChatGPT/);
  assert.match(html, /Google AI Overviews/);
  assert.match(html, /Perplexity/);
  assert.match(html, /Google Business Profile/);
  assert.match(html, /reviews/i);
  assert.match(html, /listings/i);
  assert.match(html, /service pages/i);
  assert.match(html, /range/i);
  assert.match(html, /top 3 fixes/i);

  for (const field of ["business", "website", "city", "service", "email"]) {
    assert.match(html, new RegExp(`name="${field}"`), field);
  }
  assert.match(html, /<form\b/);
  assert.match(html, /Submit and we(?:'|&#x27;)ll prepare your audit and email it to you\./);
  assert.equal(html.includes("We do not show a score on this page."), false);
  assert.match(html, /This audit looks at answer-engine \(AEO\) visibility and the local foundation those answers rely on\. It does not guarantee rankings\./);
  assert.equal(html.includes("AEO fine print:"), false);
  assert.equal(/instant score/i.test(body), false);

  const hookAt = body.search(/AI Visibility and Foundation Audit/);
  const dashboardAt = body.indexOf("Your audit dashboard");
  const paidAt = body.search(/Get AI Audit on Whop|AI Audit membership/);
  assert.ok(hookAt !== -1 && dashboardAt !== -1 && paidAt !== -1);
  assert.ok(hookAt < dashboardAt && dashboardAt < paidAt, "dashboard sits after the hook and before paid AI Audit");

  const dashboard = body.slice(dashboardAt, paidAt);
  assert.match(dashboard, /Sample/);
  assert.match(dashboard, /Your business/);
  assert.match(dashboard, /Competitor A/);
  assert.match(dashboard, /Competitor B/);
  assert.match(dashboard, /Competitor C/);
  assert.match(dashboard, /ChatGPT/);
  assert.match(dashboard, /Google AI Overviews/);
  assert.match(dashboard, /Perplexity/);
  assert.match(dashboard, /range/i);
  assert.match(dashboard, /fix/i);
  assert.equal(/\b\d+(\.\d+)?%/.test(dashboard), false);
  assert.equal(dashboard.includes("overflow-x-auto"), false);
  assert.equal(dashboard.includes("overflow-x-scroll"), false);

  assert.match(html, /Coming soon/);
  assert.match(html, /disabled/);
  assert.match(html, /href="\/done-for-you"/);
  assert.match(html, /\$4,998|2 × \$2,499/);
  assert.match(html, /\$500/);
  assert.match(html, /href="\/contact\?interest=done-for-you#contact"|Book your setup call|Book a Free AI Agent Call/);

  assert.equal(body.toLowerCase().includes("agentic audit"), false);
  assert.equal(/\bswarm\b/i.test(body), false);
  assert.equal(body.includes("MarketMind"), false);
  assert.equal(html.includes("MarketMind"), false);
  assert.equal(body.includes("AI Audit Bot"), false);
  assert.equal(html.includes("AI Audit Bot"), false);
  assert.match(body, /Get AI Audit on Whop|AI Audit membership/);
  assert.equal(body.toLowerCase().includes("home improvement"), false);
  assert.equal(body.toLowerCase().includes("construction"), false);
  assert.equal(body.toLowerCase().includes("testimonial"), false);
  assert.equal(/we guarantee|#1 ranking|rank you first/i.test(body), false);

  const aeoInBody = body.replace(/<p[^>]*class="[^"]*fine-print[^"]*"[\s\S]*?<\/p>/g, "");
  assert.equal(/\bAEO\b/.test(aeoInBody), false);
});

test("ai-audit SEO, FAQ JSON-LD, sitemap, and llms.txt", () => {
  const title = typeof metadata.title === "string" ? metadata.title : JSON.stringify(metadata.title);
  assert.match(title, /AI Visibility and Foundation Audit|AI Audit/);
  assert.match(String(metadata.description), /AI Visibility and Foundation Audit|ChatGPT|AI answers/);
  assert.match(String(metadata.description) + title, /AEO/);
  assert.equal(JSON.stringify(metadata).includes("MarketMind"), false);
  assert.equal(JSON.stringify(metadata).includes("AI Audit Bot"), false);
  const canonical = metadata.alternates?.canonical;
  assert.ok(canonical === "/ai-audit" || canonical === "https://pragvance.ai/ai-audit" || canonical === "https://www.pragvance.ai/ai-audit");
  assert.ok(metadata.openGraph);
  assert.match(String(metadata.openGraph?.url), /ai-audit/);

  const html = renderToStaticMarkup(createElement(AiAuditPage));
  assert.match(html, /"@type":"FAQPage"/);
  assert.match(html, /"@type":"WebPage"/);
  assert.match(html, /"@type":"Service"/);
  assert.match(html, /no ranking guarantee|cannot promise|does not guarantee/i);

  const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((match) =>
    JSON.parse(match[1]) as {
      "@type"?: string;
      mainEntity?: { name: string; acceptedAnswer: { text: string } }[];
    },
  );
  const faqLd = blocks.find((block) => block["@type"] === "FAQPage");
  assert.ok(faqLd?.mainEntity);
  assert.ok(faqLd.mainEntity.length >= 4);
  const faqText = faqLd.mainEntity.map((item) => `${item.name} ${item.acceptedAnswer.text}`).join("\n");
  assert.match(faqText, /check/i);
  assert.match(faqText, /rank/i);
  assert.match(faqText, /Done-for-You|Done for You/);
  assert.match(faqText, /data|email|privacy/i);

  const urls = sitemap().map((entry) => entry.url);
  assert.equal(urls.some((url) => url.endsWith("/ai-audit")), true);

  const llms = readFileSync("public/llms.txt", "utf8");
  assert.match(llms, /\/ai-audit/);
});

test("main nav includes AI Audit linking to /ai-audit", () => {
  assert.equal(HEADER_NAV.some((item) => item.label === "AI Audit" && item.href === "/ai-audit"), true);
  assert.deepEqual(
    HEADER_NAV.map((item) => item.label),
    ["Agents a la Carte", "App / Saas", "AI Audit", "Pricing", "AI Assessment", "Join AI Workforce"],
  );

  const header = renderToStaticMarkup(createElement(Header));
  assert.match(header, /href="\/ai-audit"/);
  assert.match(header, />AI Audit</);
  const source = readFileSync("src/components/Header.tsx", "utf8");
  assert.equal((source.match(/HEADER_NAV\.map/g) || []).length, 2);
});

test("ai-audit lead posts through the existing contact lead path with source ai-audit", () => {
  const source = readFileSync("src/components/ai-audit/AiAuditForm.tsx", "utf8");
  assert.match(source, /\/api\/lead/);
  assert.match(source, /ai-audit/);
  assert.equal(source.includes("/api/assessment-lead"), false);

  const good = {
    name: "Your Business",
    email: "owner@example.com",
    offer: "General",
    building: "Main service in City",
    message: "Website: https://example.com",
    source: "ai-audit",
  };
  const parsed = validateLead(good);
  assert.equal(parsed.ok, true);
  if (parsed.ok) assert.equal(parsed.lead.source, "ai-audit");

  const upsert = contactLeadUpsert(
    {
      name: "Your Business",
      email: "owner@example.com",
      offer: "General",
      building: "Main service",
      message: "Audit request",
      utm: {},
      source: "ai-audit",
    },
    "loc",
  );
  assert.equal(upsert.source, "ai-audit");
});
