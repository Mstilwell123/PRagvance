import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import Faq from "../src/components/Faq.tsx";
import Footer from "../src/components/Footer.tsx";
import JsonLd from "../src/components/JsonLd.tsx";
import sitemap from "../src/app/sitemap.ts";
import robots from "../src/app/robots.ts";
import { FAQ, HEADER_NAV, PUBLIC_PROFILES, SAME_AS, SITE } from "../src/lib/site.ts";

function walk(dir: string): string[] {
  const out: string[] = [];
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) out.push(...walk(path));
    else out.push(path);
  }
  return out;
}

test("homepage title, H1 copy, Done-for-You section, and FAQ schema stay aligned", () => {
  assert.equal(SITE.url, "https://www.pragvance.ai");
  const home = readFileSync(join(process.cwd(), "src/app/page.tsx"), "utf8");
  const layout = readFileSync(join(process.cwd(), "src/app/layout.tsx"), "utf8");
  assert.match(home, /Pragvance — AI Agents and Automation for Small Businesses/);
  assert.match(layout, /Pragvance — AI Agents and Automation for Small Businesses/);
  assert.match(home, /HOME_DESCRIPTION/);
  assert.ok(
    "Pragvance helps small businesses build AI agent teams with Grok Bot. AI Workforce training from $50/month, or Done-for-You setup."
      .length <= 155,
  );
  assert.match(home, /url: SITE\.url/);
  const hero = readFileSync(join(process.cwd(), "src/components/AiAgentsHero.tsx"), "utf8");
  assert.match(home, /AI agents for customer inquiries and lead follow-up/);
  assert.match(
    home,
    /Pragvance maps how your team handles inquiries and prepares agents around that process/,
  );
  assert.match(home, /Nothing goes to your customers without your approval/);
  assert.match(home, /href="\/done-for-you"/);
  assert.match(home, /href="\/agentos"/);
  assert.match(home, /Practical AI\. Built to advance your business\./);
  assert.match(hero, /AI agents that take repetitive work off your small business/);
  assert.match(hero, /SITE\.tagline/);

  const faqHtml = renderToStaticMarkup(createElement(Faq));
  const added = FAQ.find((item) => item.q === "Can you set up AI agents for my small business?");
  assert.ok(added);
  assert.equal(
    added?.a,
    "Yes. Done-for-You setup is $4,998, plus $500/month for support. If you prefer to build the agents yourself, AI Workforce training starts at $50/month.",
  );
  const faqLdMatch = faqHtml.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  assert.ok(faqLdMatch);
  const faqLd = JSON.parse(faqLdMatch[1]) as {
    mainEntity: { name: string; acceptedAnswer: { text: string } }[];
  };
  assert.equal(faqLd.mainEntity.length, FAQ.length);
  for (const [index, item] of FAQ.entries()) {
    assert.equal(faqLd.mainEntity[index]?.name, item.q);
    assert.equal(faqLd.mainEntity[index]?.acceptedAnswer.text, item.a);
    assert.match(faqHtml, new RegExp(item.q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
  }
});

test("public profiles drive Organization sameAs and footer links", () => {
  assert.deepEqual([...SAME_AS], PUBLIC_PROFILES.map((profile) => profile.href));
  assert.equal(SAME_AS.includes("https://whop.com/pragvance-ai"), true);
  assert.equal(SAME_AS.some((url) => /linkedin|clutch|crunchbase|x\.com|twitter\.com/i.test(url)), false);

  const json = renderToStaticMarkup(createElement(JsonLd));
  assert.match(json, /"sameAs":\["https:\/\/whop.com\/pragvance-ai"\]/);
  assert.match(json, /"url":"https:\/\/www\.pragvance\.ai"/);

  const footer = renderToStaticMarkup(createElement(Footer));
  assert.match(footer, /https:\/\/whop.com\/pragvance-ai/);
  assert.match(footer, /href="\/about"/);
  assert.match(footer, /href="\/agentos"/);
});

test("canonical, sitemap, robots, and llms.txt use the www host", () => {
  const urls = sitemap().map((entry) => entry.url);
  assert.ok(urls.length > 0);
  for (const url of urls) {
    assert.equal(url.startsWith("https://www.pragvance.ai"), true, url);
    assert.equal(url.includes("vercel.app"), false, url);
  }

  const robotDoc = robots();
  assert.equal(robotDoc.sitemap, "https://www.pragvance.ai/sitemap.xml");
  assert.equal(robotDoc.host, "https://www.pragvance.ai");

  const llms = readFileSync("public/llms.txt", "utf8");
  assert.equal(/https:\/\/pragvance\.ai/.test(llms), false);
  assert.equal(llms.includes("not public yet"), false);
  assert.equal(llms.includes("Agents a la Carte (draft"), false);
  assert.match(llms, /Agents a la Carte: \$99/);
  assert.equal(llms.includes("$99/month") || llms.includes("$990"), false);
  assert.equal(llms.toLowerCase().includes("skool"), false);

  const files = [
    ...walk(join(process.cwd(), "src")),
    join(process.cwd(), "public/llms.txt"),
  ].filter((file) => /\.(ts|tsx|txt)$/.test(file));
  const apex = /https:\/\/pragvance\.ai(?![\w.-])/;
  const hits: string[] = [];
  for (const file of files) {
    const text = readFileSync(file, "utf8");
    if (!apex.test(text)) continue;
    if (/canonical|sitemap|openGraph|json-ld|JSON-LD|alternates/.test(text) || file.endsWith("llms.txt") || file.endsWith("sitemap.ts") || file.endsWith("robots.ts") || file.endsWith("JsonLd.tsx") || file.endsWith("site.ts")) {
      hits.push(file);
    }
  }
  assert.deepEqual(hits, []);

  assert.deepEqual(
    HEADER_NAV.map((item) => item.label),
    ["Agents a la Carte", "App / Saas", "AI Audit", "Pricing", "AI Assessment", "Join AI Workforce"],
  );
});

test("listings drafts stay unpublished and README no longer cites Skool pricing", () => {
  const drafts = readFileSync("docs/listings-drafts.md", "utf8");
  assert.match(drafts, /DRAFTS — nothing sent/);
  assert.match(drafts, /Pragvance \(PRAGVANCE LLC\) is based in Oregon/);
  assert.match(drafts, /https:\/\/www\.pragvance\.ai\/pricing/);
  assert.match(drafts, /krazimo\.com\/best-ai-automation-agencies-small-business/);

  const readme = readFileSync("README.md", "utf8");
  assert.equal(readme.includes("skool.com"), false);
  assert.equal(readme.includes("$99/mo"), false);
  assert.match(readme, /\$50\/month/);
});
