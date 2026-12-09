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
  assert.match(dfy, /\$5,000/);
  assert.match(dfy, /\$500/);
  assert.match(dfy, /\$2,500 deposit/);
  assert.match(dfy, /\$2,500 at handover in week 4/);
  assert.equal(dfy.includes("on completion"), false);
  assert.match(dfy, /The \$2,500 deposit is non-refundable/);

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

test("done-for-you page is indexable and uses only the approved offer", () => {
  assert.equal(metadata.title, "Done-for-You AI Agent Setup");
  assert.match(String(metadata.description), /\$5,000/);
  assert.match(String(metadata.description), /at handover in week 4/);
  assert.equal(String(metadata.description).toLowerCase().includes("draft"), false);
  assert.equal(metadata.alternates?.canonical, "https://www.pragvance.ai/done-for-you");
  assert.equal(metadata.robots && typeof metadata.robots === "object" && !Array.isArray(metadata.robots) && metadata.robots.index, true);
  assert.match(String(metadata.openGraph?.title), /Done-for-You AI Agent Setup \| Pragvance/);
  assert.equal(metadata.openGraph?.url, "https://www.pragvance.ai/done-for-you");
  const ogImages = metadata.openGraph?.images;
  const ogUrl = Array.isArray(ogImages) ? ogImages[0] : ogImages;
  const ogHref = typeof ogUrl === "string" ? ogUrl : ogUrl && "url" in ogUrl ? String(ogUrl.url) : "";
  assert.match(ogHref, /pragvance-banner-1280\.webp/);
  assert.equal(ogHref.includes("logo-lockup"), false);

  const html = renderToStaticMarkup(createElement(DoneForYouPage));
  assert.equal((html.match(/<h1\b/g) || []).length, 1);
  assert.match(html, /We build your AI department\. You run your business\./);
  assert.equal(html.toLowerCase().includes("draft preview"), false);
  assert.equal(html.includes("[CONFIRM]"), false);
  assert.equal(html.includes("Start Here"), false);
  assert.equal(html.includes("Buy Now"), false);
  assert.equal(html.includes("tel:"), false);
  assert.equal((html.match(/Pay \$2,500 Deposit/g) || []).length, 2);
  assert.match(html, /\$5,000/);
  assert.match(html, /\$500/);
  assert.match(html, /non-refundable/);
  assert.match(html, /at handover in week 4/);
  assert.equal(html.includes("on completion"), false);
  assert.match(html, /"@type":"BreadcrumbList"/);
  assert.match(html, /You build/);
  assert.match(html, /We build/);
  assert.match(html, /Quoted/);
  assert.match(html, /"@type":"Service"/);
  assert.match(html, /"@type":"Offer"/);
  assert.match(html, /"price":"5000"/);
  assert.match(html, /"price":"500"/);
  assert.match(html, /"@type":"FAQPage"/);
  assert.match(html, /support@pragvance\.ai/);
  assert.match(html, /Up to 5 agents, tools, and a handover/);
  assert.equal(html.includes("tools, ad tracking"), false);
  assert.match(html, /Ad Tracking run by our <span class="whitespace-nowrap">agent <span class="text-sm font-semibold text-\[color:var\(--gold\)\]">\$99\/month<\/span><\/span>/);
  assert.match(html, /\$99\/month/);
  assert.equal((html.match(/\$99\/month/g) || []).length, 1);
  assert.equal(html.includes("$149"), false);
  assert.equal(html.includes("$100"), false);
  assert.equal(html.includes("$199"), false);
  assert.match(html, /Nothing for you to set up/);
  assert.match(html, /Know exactly which ad brought you each buyer/);
  assert.match(html, /agent does the ad tracking for you/);
  assert.match(html, /You can opt in, and Pragvance sets it up and runs it/);
  assert.equal(html.includes("part of the done-for-you service"), false);
  assert.equal(html.includes("With every done-for-you client"), false);
  assert.equal(html.includes("Lead-source tracking"), false);
  assert.equal(html.includes("buyers-by-source"), false);
  assert.match(html, /How we track it/);
  assert.match(html, /What you get every week/);
  assert.match(html, /Can you tell which ad brought in a buyer\?/);
  assert.match(html, /GoHighLevel, Stripe and Calendly/);
  assert.equal(html.toLowerCase().includes("no extra cost"), false);

  const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((match) =>
    JSON.parse(match[1]) as { "@type"?: string; mainEntity?: { name: string; acceptedAnswer: { text: string } }[] },
  );
  const faqLd = blocks.find((block) => block["@type"] === "FAQPage");
  assert.ok(faqLd?.mainEntity);
  for (const item of faqLd.mainEntity) {
    const details = html.slice(html.indexOf(`>${item.name}<`));
    const answer = details.slice(details.indexOf("<p"), details.indexOf("</p>"));
    const visible = answer.replace(/<[^>]+>/g, "").replaceAll("&#x27;", "'").replaceAll("&amp;", "&");
    assert.equal(visible, item.acceptedAnswer.text);
  }

  const source = readFileSync("src/app/done-for-you/page.tsx", "utf8");
  assert.match(source, /product="done_for_you_deposit"/);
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
  assert.match(llms, /\$5,000 one-time setup plus \$500\/month support/);
  assert.match(llms, /at handover in week 4/);
});
