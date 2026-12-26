import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import PricingPage from "../src/app/pricing/page.tsx";
import DoneForYouPage, { metadata } from "../src/app/done-for-you/page.tsx";
import sitemap from "../src/app/sitemap.ts";

function article(html: string, id: string) {
  const match = html.match(new RegExp(`<article[^>]*aria-labelledby="${id}"[\\s\\S]*?</article>`));
  assert.ok(match, `missing article ${id}`);
  return match[0];
}

test("pricing Done-for-You card links to the landing page and keeps its terms", () => {
  const html = renderToStaticMarkup(createElement(PricingPage));
  const dfy = article(html, "p-dfy");
  assert.match(dfy, /Learn more/);
  assert.match(dfy, /href="\/done-for-you"/);
  assert.equal(dfy.includes("Pay $2,500 Deposit"), false);
  assert.equal(dfy.includes("Start Here"), false);
  assert.match(dfy, /\$4,998/);
  assert.match(dfy, /\$2,499/);
  assert.match(dfy, /2 × \$2,499/);
  assert.match(dfy, /\$500/);
  assert.equal(dfy.includes("$2,500 deposit"), false);
  assert.equal(dfy.includes("$5,000"), false);
  assert.match(dfy, /done_for_you_setup|2 × \$2,499/);

  const workforce = article(html, "p-aiw");
  assert.match(workforce, />Start Here</);
  assert.match(workforce, /href="\/aiworkforce"/);
  assert.equal(workforce.includes("Learn more"), false);

  const consultation = article(html, "p-con");
  assert.match(consultation, />Start Here</);
  const custom = article(html, "p-custom");
  assert.match(custom, /Discuss a Custom Build/);
  assert.match(custom, />Start Here</);
  const gift = article(html, "p-gift");
  assert.match(gift, /See the gift options/);
});

test("done-for-you page is indexable and presents only the client offer", () => {
  assert.equal(metadata.title, "Done For You AI Agents Setup");
  assert.match(String(metadata.description), /Done for you AI agents setup/);
  assert.match(String(metadata.description), /AI agent setup for small business/);
  assert.match(String(metadata.description), /\$4,998|2 × \$2,499/);
  assert.match(String(metadata.description), /\$500/);
  assert.match(String(metadata.description), /process mapping/i);
  assert.match(String(metadata.description), /AI workflow/);
  assert.equal(String(metadata.description).toLowerCase().includes("grok"), false);
  assert.equal(String(metadata.description).toLowerCase().includes("deposit"), false);
  assert.equal(metadata.alternates?.canonical, "https://www.pragvance.ai/done-for-you");
  assert.equal(metadata.robots && typeof metadata.robots === "object" && !Array.isArray(metadata.robots) && metadata.robots.index, true);
  assert.match(String(metadata.openGraph?.title), /Done For You AI Agents Setup \| Pragvance/);
  assert.equal(metadata.openGraph?.url, "https://www.pragvance.ai/done-for-you");
  assert.equal(metadata.openGraph?.type, "website");
  const ogImages = metadata.openGraph?.images;
  const ogUrl = Array.isArray(ogImages) ? ogImages[0] : ogImages;
  const ogHref = typeof ogUrl === "string" ? ogUrl : ogUrl && "url" in ogUrl ? String(ogUrl.url) : "";
  assert.match(ogHref, /pragvance-og\.webp/);
  assert.equal(ogHref.includes("logo-lockup"), false);
  assert.equal(ogHref.includes("pragvance-banner"), false);
  assert.equal(metadata.twitter?.card, "summary_large_image");
  assert.match(String(metadata.twitter?.title), /Done For You AI Agents Setup \| Pragvance/);
  const twImages = metadata.twitter?.images;
  const twUrl = Array.isArray(twImages) ? twImages[0] : twImages;
  const twHref = typeof twUrl === "string" ? twUrl : twUrl && "url" in twUrl ? String(twUrl.url) : "";
  assert.match(twHref, /pragvance-og\.webp/);

  const html = renderToStaticMarkup(createElement(DoneForYouPage));
  const visible = html.replace(/<script[\s\S]*?<\/script>/g, "").replaceAll("&#x27;", "'").replaceAll("&amp;", "&");
  assert.equal((html.match(/<h1\b/g) || []).length, 1);
  assert.match(html, /Done For You: your AI team, set up for you/);
  assert.match(html, /No job replacement, but job realignment\./);
  assert.equal((html.match(/Book your setup call/g) || []).length, 2);
  assert.match(html, /href="\/contact\?interest=done-for-you#contact"/);
  assert.match(html, /Example only, not a fixed menu\. Your agents are chosen for your business\./);
  assert.match(html, /Up to five agents are included in the \$4,998 setup, and each agent beyond five is a one-time \$100\./);
  assert.match(html, /2 × \$2,499/);
  assert.match(html, /<h2[^>]*>How we map your business<\/h2>/);
  assert.match(html, /We take a detailed process of how you work, then we automate the workflow with AI agents\./);
  assert.match(
    html,
    /We start with a guided interview with the people who do the work, asking how your business actually runs\. As they talk, your process map takes shape on screen, so your team can correct it on the spot\. That corrected map becomes the workflow we automate with AI agents, which your own people run\./,
  );
  const heroAt = visible.indexOf("Done For You: your AI team, set up for you");
  const mapAt = visible.indexOf("How we map your business");
  const agentsHeadingAt = visible.indexOf("Your agents");
  assert.ok(heroAt !== -1 && heroAt < mapAt && mapAt < agentsHeadingAt);
  const processSlice = visible.slice(mapAt, agentsHeadingAt);
  assert.equal(processSlice.includes("<ol"), false);
  assert.equal(processSlice.includes("Process Intake"), false);
  assert.equal(processSlice.toLowerCase().includes("scribe"), false);
  assert.match(html, /<h2[^>]*>Your agents<\/h2>/);
  assert.match(html, /<h2[^>]*>What changes for your team<\/h2>/);
  assert.match(html, /<h2[^>]*>Done for you AI agents setup<\/h2>/);
  assert.match(html, /AI agent setup for small business/);
  assert.equal(visible.includes("AI agent setup for small business"), false);
  assert.match(html, /<h2[^>]*>FAQ<\/h2>/);
  assert.match(html, /<h2[^>]*>Ready to hand off the busywork\?<\/h2>/);
  for (const name of ["Inbox", "Quotes", "Reminders", "Sales", "Knowledge"]) {
    assert.match(html, new RegExp(`<h3[^>]*>${name}</h3>`));
  }
  assert.match(visible, /Triages and routes incoming email\./);
  assert.match(visible, /Drafts price quotes from your process map\./);
  assert.match(visible, /Sends follow-ups and deadline nudges\./);
  assert.match(visible, /Qualifies new leads, books calls, and spins up landing pages\./);
  assert.match(visible, /Answers new hires with the company's own written steps\./);
  assert.match(html, /"@type":"Service"/);
  assert.match(html, /"@type":"Offer"/);
  assert.match(html, /"price":"4998"/);
  assert.match(html, /"price":"100"/);
  assert.match(html, /"price":"500"/);
  assert.match(html, /"@type":"FAQPage"/);
  assert.match(html, /"@type":"BreadcrumbList"/);
  assert.match(html, /Will this replace my staff\?/);
  assert.match(html, /What does the \$500\/month plan cover\?/);

  const banned = [
    "grok",
    "gohighlevel",
    "stripe",
    "calendly",
    "minutes intel",
    "minutesintel",
    "process intake",
    "week 4",
    "ad tracking",
    "scribe",
  ];
  const lowered = visible.toLowerCase();
  for (const word of banned) {
    assert.equal(lowered.includes(word), false, word);
  }

  const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((match) =>
    JSON.parse(match[1]) as {
      "@type"?: string;
      description?: string;
      mainEntity?: { name: string; acceptedAnswer: { text: string } }[];
    },
  );
  const serviceLd = blocks.find((block) => block["@type"] === "Service");
  assert.match(serviceLd?.description ?? "", /process mapping/i);
  assert.match(serviceLd?.description ?? "", /AI workflow/);
  const faqLd = blocks.find((block) => block["@type"] === "FAQPage");
  assert.ok(faqLd?.mainEntity);
  assert.equal(faqLd.mainEntity.length, 4);
  for (const item of faqLd.mainEntity) {
    const details = html.slice(html.indexOf(`>${item.name}<`));
    const answer = details.slice(details.indexOf("<p"), details.indexOf("</p>"));
    const answerText = answer.replace(/<[^>]+>/g, "").replaceAll("&#x27;", "'").replaceAll("&amp;", "&");
    assert.equal(answerText, item.acceptedAnswer.text);
  }

  const source = readFileSync("src/app/done-for-you/page.tsx", "utf8");
  assert.equal(source.includes("done_for_you_deposit"), false);
  assert.match(source, /done_for_you_setup/);
  assert.match(source, /CheckoutButton/);
  assert.equal(source.includes("price_"), false);
  assert.equal(source.includes("buy.stripe.com"), false);
});

test("sitemap and llms.txt include the Done-for-You page", () => {
  const urls = sitemap().map((entry) => entry.url);
  assert.equal(urls.some((url) => url.endsWith("/done-for-you")), true);
  assert.equal(urls.some((url) => url.includes("/consultation")), false);
  assert.equal(urls.some((url) => url.includes("/custom-app")), false);

  const llms = readFileSync("public/llms.txt", "utf8");
  assert.match(llms, /https:\/\/www\.pragvance\.ai\/done-for-you/);
  assert.match(llms, /2 × \$2,499/);
  assert.match(llms, /\$4,998/);
  assert.equal(llms.includes("$2,500"), false);
  assert.equal(llms.includes("skool.com"), false);
});
