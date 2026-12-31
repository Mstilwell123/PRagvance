import { test } from "node:test";
import assert from "node:assert/strict";
import { renderToStaticMarkup } from "react-dom/server";
import AgentPage, { generateMetadata } from "../src/app/agents-a-la-carte/[slug]/page.tsx";
import { AGENTS } from "../src/lib/agents-a-la-carte.ts";
import { WHOP_CHECKOUT } from "../src/lib/billing/whop/storefront.ts";

function htmlHas(html: string, text: string): boolean {
  const escaped = text
    .replace(/&/g, "&amp;")
    .replace(/'/g, "&#x27;")
    .replace(/"/g, "&quot;");
  return html.includes(text) || html.includes(escaped) || html.includes(text.replace(/'/g, "&apos;"));
}

test("every kit detail page uses the shared signal template", async () => {
  assert.equal(AGENTS.length, 21);
  assert.equal(WHOP_CHECKOUT.agentKit, "https://whop.com/checkout/plan_OewEh9bK2kolh");

  for (const agent of AGENTS) {
    const html = renderToStaticMarkup(
      await AgentPage({ params: Promise.resolve({ slug: agent.slug }) }),
    );

    assert.equal((html.match(/<h1\b/g) || []).length, 1, `${agent.slug} h1 count`);
    assert.match(
      html,
      new RegExp(`<h1\\b[^>]*>\\s*${agent.title.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s*</h1>`),
      `${agent.slug} h1`,
    );

    const cards = html.match(/<article\b[^>]*class="[^"]*\bwb-card\b[^"]*"/g) || [];
    assert.equal(cards.length, 4, `${agent.slug} benefit cards`);
    for (const n of ["01", "02", "03", "04"]) {
      assert.match(html, new RegExp(`>${n}<`), `${agent.slug} ${n}`);
    }
    for (const category of agent.featureCategories ?? []) {
      assert.equal(htmlHas(html, category.title), true, `${agent.slug} ${category.title}`);
    }

    assert.match(html, /Get the \$99 kit/, `${agent.slug} price`);
    assert.match(
      html,
      new RegExp(`aria-label="Get the \\$99 ${agent.title.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")} kit"`),
      `${agent.slug} checkout label`,
    );
    assert.match(html, /One-time purchase · Requires your own Grok Bot account/, `${agent.slug} terms`);

    const wave = html.match(/<svg\b[^>]*class="[^"]*\bwb-wave\b[^"]*"[^>]*>/);
    assert.ok(wave, `${agent.slug} wave`);
    assert.match(wave[0], /aria-hidden="true"/, `${agent.slug} wave aria-hidden`);
    assert.equal(
      (html.match(/<path fill="none" stroke="url\(#wb-flow\)"/g) || []).length,
      46,
      `${agent.slug} wave curves`,
    );

    assert.match(html, /id="features"/, `${agent.slug} #features`);
    assert.match(html, /href="#features"/, `${agent.slug} features anchor`);
    assert.match(html, /id="offer-ladder"/, `${agent.slug} #offer-ladder`);
    assert.match(html, /href="#offer-ladder"/, `${agent.slug} offer-ladder anchor`);
    assert.match(html, /wb-portrait/, `${agent.slug} portrait fade`);
    assert.match(html, /Back to Agents a la Carte/, `${agent.slug} back link`);
    assert.match(html, /Back to all 21 kits/, `${agent.slug} return link`);
    if (agent.note) assert.equal(htmlHas(html, agent.note), true, `${agent.slug} note`);
    assert.equal(htmlHas(html, agent.summary), true, `${agent.slug} summary`);

    const meta = await generateMetadata({ params: Promise.resolve({ slug: agent.slug }) });
    assert.ok(meta.alternates?.canonical, `${agent.slug} canonical`);
    assert.ok(meta.description, `${agent.slug} description`);
    assert.ok(meta.openGraph, `${agent.slug} og`);
    assert.match(html, /"@type":"BreadcrumbList"/, `${agent.slug} json-ld`);
  }
});
