import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import AppsPage, { metadata } from "../src/app/apps/page.tsx";
import Header from "../src/components/Header.tsx";
import Footer from "../src/components/Footer.tsx";
import { APPS, B2B_APPS, B2C_APPS } from "../src/lib/apps.ts";
import JsonLd from "../src/components/JsonLd.tsx";
import sitemap from "../src/app/sitemap.ts";
import robots from "../src/app/robots.ts";
import { AI_INTELLECTUAL_CAPITAL_URL, CUSTOM_APP_INTRO_CALL_URL, FAQ, NAV, SITE } from "../src/lib/site.ts";

const B2B = [
  ["AI Spin Up", "https://aispinup.io"],
  ["MinutesIntel.ai", "https://www.minutesintel.ai/"],
  ["ShowPiece.Pro", "https://showpiece.pro/"],
  ["AI Intellectual Capital", AI_INTELLECTUAL_CAPITAL_URL],
  ["App N Saas Builder", "https://www.appnsaasbuilder.com/"],
] as const;

const B2C = [
  ["My Briefing", "https://mybriefing.us/"],
  ["VoiceTalk.app", "https://voicetalk.app/"],
  ["ID-Clare", "https://id-clare.vercel.app/"],
] as const;

test("/apps lists B2B then B2C in Mark's order", () => {
  assert.deepEqual(
    B2B_APPS.map((app) => [app.name, app.url]),
    B2B.map((row) => [...row]),
  );
  assert.deepEqual(
    B2C_APPS.map((app) => [app.name, app.url]),
    B2C.map((row) => [...row]),
  );
  assert.equal(B2B_APPS.length, 5);
  assert.equal(B2C_APPS.length, 3);
  assert.equal(APPS.length, 8);
  assert.equal(APPS.filter((app) => app.tag).length, 0);
  assert.deepEqual(APPS.map((app) => app.name), [...B2B, ...B2C].map((row) => row[0]));
});

test("each /apps card is one external link covering the whole card", () => {
  const html = renderToStaticMarkup(createElement(AppsPage));
  assert.equal((html.match(/<h1\b/g) || []).length, 1);
  assert.match(html, /<h1[^>]*>\s*Apps \/ Saas\s*<\/h1>/);
  assert.match(html, /class="b2b-grid grid grid-cols-1 items-stretch gap-3"/);
  assert.match(html, /class="grid grid-cols-1 items-stretch gap-3 md:grid-cols-3"/);
  assert.equal((html.match(/min-h-\[170px\]/g) || []).length, 8);
  assert.equal(html.includes("lg:grid-cols-4"), false);
  assert.equal(html.includes("lg:col-span-"), false);
  assert.equal(html.includes("!border-2"), false);
  assert.match(html, /<section id="b2b" class="mt-10 scroll-mt-24" aria-labelledby="b2b-heading">/);
  assert.match(html, /<section id="b2c" class="scroll-mt-24" aria-labelledby="b2c-heading">/);
  assert.match(html, /<h2 id="b2b-heading" class="text-4xl font-bold tracking-tight md:text-5xl text-\[color:var\(--text\)\]">\s*B2B\s*<\/h2>/);
  assert.match(html, /<h2 id="b2c-heading" class="text-4xl font-bold tracking-tight md:text-5xl text-\[color:var\(--gold-bright\)\]">\s*B2C\s*<\/h2>/);
  assert.equal(html.includes("lg:col-start-"), false);
  assert.match(html, /Business to business/);
  assert.match(html, /<hr class="my-12 h-\[2px\] w-full border-0 bg-\[rgba\(208,162,86,0\.6\)\]"/);
  assert.equal(html.includes("uppercase"), false);
  assert.match(html, /<h2[^>]*>\s*B2C\s*<\/h2>/);
  assert.match(html, /Business to consumer/);
  assert.match(html, /"name":"Apps \/ Saas"/);

  const b2bAt = html.indexOf(">B2B<");
  const ruleAt = html.indexOf("<hr");
  const b2cAt = html.indexOf(">B2C<");
  assert.ok(b2bAt < ruleAt && ruleAt < b2cAt);

  const namesInOrder = [...B2B, ...B2C].map((row) => row[0]);
  let cursor = 0;
  for (const name of namesInOrder) {
    const at = html.indexOf(`>${name}<`, cursor);
    assert.ok(at > cursor, name);
    cursor = at;
  }
  const spinAt = html.indexOf(">AI Spin Up<");
  const minutesAt = html.indexOf(">MinutesIntel.ai<");
  const showAt = html.indexOf(">ShowPiece.Pro<");
  const capitalAt = html.indexOf(">AI Intellectual Capital<");
  const builderAt = html.indexOf(">App N Saas Builder<");
  assert.ok(b2bAt < spinAt && spinAt < minutesAt && minutesAt < showAt && showAt < capitalAt && capitalAt < builderAt && builderAt < ruleAt);
  const briefAt = html.indexOf(">My Briefing<");
  const voiceAt = html.indexOf(">VoiceTalk.app<");
  const clareAt = html.indexOf(">ID-Clare<");
  assert.ok(ruleAt < b2cAt && b2cAt < briefAt && briefAt < voiceAt && voiceAt < clareAt);

  for (const [name, url] of [...B2B, ...B2C]) {
    const heading = html.indexOf(`>${name}<`);
    const open = html.lastIndexOf("<a ", heading);
    const close = html.indexOf("</a>", heading);
    const card = html.slice(open, close);
    assert.match(card, new RegExp(`href="${url.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}"`));
    assert.match(card, /target="_blank"/);
    assert.match(card, /rel="noopener noreferrer"/);
    assert.match(card, /cursor-pointer/);
    assert.match(card, /group /);
    assert.match(card, /motion-safe:group-hover:scale-105/);
    assert.match(card, /motion-safe:hover:-translate-y-0\.5/);
    assert.match(card, /focus-visible:outline/);
    assert.equal((card.match(/<a\b/g) || []).length, 1);
    assert.match(card, />Start Here</);
    assert.equal(card.includes("<h2"), false);
    assert.match(card, /<h3/);
    assert.match(card, /p-3/);
    if (name === "AI Spin Up") {
      assert.match(card, /src="\/logos\/aispinup-logo\.webp"/);
      assert.match(card, /srcSet="\/logos\/aispinup-logo\.png"/);
      assert.match(card, /prefers-reduced-motion: reduce/);
      assert.match(card, /alt="AI Spin Up by Pragvance"/);
      assert.equal(card.includes("loading=\"lazy\""), false);
      assert.match(card, /fetchPriority="high"|fetchpriority="high"/);
      assert.equal(card.includes("max-h-"), false);
      assert.match(card, /width="507"/);
      assert.match(card, /height="335"/);
      assert.match(card, /max-w-\[240px\]/);
      assert.match(card, /rounded-xl/);
      assert.match(card, /<h3 class="sr-only">AI Spin Up<\/h3>/);
      assert.match(card, /AI agents that support your team, not replace it\./);
      assert.equal(card.includes("h-14 w-14"), false);
      assert.equal(card.includes("lg:col-span-"), false);
      assert.equal(card.includes("text-[color:var(--gold-bright)]\">AI Spin Up"), false);
    } else {
      assert.match(card, /h-14 w-14/);
      assert.match(card, new RegExp(`alt="${name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}"`));
    }
    if (name === "AI Intellectual Capital") {
      assert.equal(card.includes(">Saas<"), false);
      assert.match(card, /Training and certification for working with Grok Bot\./);
    } else {
      assert.equal(card.includes(">Saas<"), false);
    }
    if (name === "App N Saas Builder") {
      assert.match(card, /Know how close your app is to shipping\./);
      assert.match(card, /h-14 w-14/);
      assert.equal(card.includes("lg:col-span-"), false);
      assert.equal(card.includes("!border-2"), false);
    }
  }

  assert.equal(html.includes("AppDemo"), false);
  assert.equal(html.includes("MinutePush"), false);
  assert.equal(html.includes('href="/apps"'), false);
});

test("the Custom build Start Here link books the intro call", () => {
  assert.equal(CUSTOM_APP_INTRO_CALL_URL, "https://calendly.com/pragvance/custom-app-intro-call");
  const html = renderToStaticMarkup(createElement(AppsPage));
  const heading = html.indexOf(">Custom build<");
  const card = html.slice(heading, html.indexOf("</article>", heading));
  const start = card.match(/<a\b[^>]*aria-label="Start Here: Custom App \/ Saas"[^>]*>/);
  assert.ok(start);
  assert.match(start[0], new RegExp(`href="${CUSTOM_APP_INTRO_CALL_URL.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}"`));
  assert.match(start[0], /target="_blank"/);
  assert.match(start[0], /rel="noopener noreferrer"/);
  assert.match(start[0], /gold-ink mt-4 inline-flex whitespace-nowrap rounded-full bg-\[color:var\(--gold\)\] px-3 py-2 text-center text-sm font-semibold text-black transition hover:bg-\[color:var\(--gold-bright\)\] electric-ring/);
  assert.equal(card.includes("Talk about your next app"), false);
  assert.equal(card.includes("/contact?interest=custom"), false);
});

test("the nav label is App / Saas and page titles stay Apps / Saas", () => {
  const nav = NAV.find((item) => item.href === "/apps");
  assert.ok(nav);
  assert.equal(nav.href, "/apps");
  assert.equal(nav.label, "App / Saas");
  assert.equal(metadata.title, "Apps / Saas Portfolio");
  assert.equal(metadata.openGraph && "title" in metadata.openGraph ? metadata.openGraph.title : "", "Apps / Saas Portfolio | Pragvance");
  assert.equal(metadata.openGraph && "type" in metadata.openGraph ? metadata.openGraph.type : "", "website");
  assert.equal(metadata.openGraph && "siteName" in metadata.openGraph ? metadata.openGraph.siteName : "", "Pragvance");
  assert.equal(metadata.twitter && "title" in metadata.twitter ? metadata.twitter.title : "", "Apps / Saas Portfolio | Pragvance");
  const ogImages = metadata.openGraph && "images" in metadata.openGraph ? metadata.openGraph.images : undefined;
  const ogUrl = Array.isArray(ogImages) ? ogImages[0] : ogImages;
  const ogHref = typeof ogUrl === "string" ? ogUrl : ogUrl && typeof ogUrl === "object" && "url" in ogUrl ? String(ogUrl.url) : "";
  assert.equal(ogHref, "/og.png");
  assert.equal(metadata.alternates && "canonical" in metadata.alternates ? metadata.alternates.canonical : "", "/apps");

  const header = renderToStaticMarkup(createElement(Header));
  const footer = renderToStaticMarkup(createElement(Footer));
  assert.match(header, /href="\/apps"[^>]*>App \/ Saas</);
  assert.equal(header.includes("SaaS B2B / B2C"), false);
  assert.equal(footer.includes("SaaS B2B / B2C"), false);
  assert.match(footer, /href="\/apps"[^>]*>App \/ Saas</);
});

test("the visible FAQ matches the FAQPage JSON-LD from the same list", () => {
  const html = renderToStaticMarkup(createElement(AppsPage));
  assert.equal((html.match(/<h1\b/g) || []).length, 1);
  assert.match(html, /<h2 id="faq-heading"[^>]*>\s*FAQ\s*<\/h2>/);
  assert.match(html, /<details/);
  assert.match(html, /<summary/);
  const visible = html
    .replace(/&amp;/g, "&")
    .replace(/&apos;|&#x27;/g, "'")
    .replace(/&quot;/g, '"');
  for (const item of FAQ) {
    assert.equal(visible.includes(item.q), true, item.q);
    assert.equal(visible.includes(item.a), true, item.a);
  }

  const ldHtml = renderToStaticMarkup(createElement(JsonLd));
  const blocks = [...ldHtml.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(
    (match) => JSON.parse(match[1]) as { "@type"?: string; logo?: string; mainEntity?: { name: string; acceptedAnswer: { text: string } }[] },
  );
  const faqLd = blocks.find((block) => block["@type"] === "FAQPage");
  assert.ok(faqLd?.mainEntity);
  assert.deepEqual(
    faqLd.mainEntity.map((item) => [item.name, item.acceptedAnswer.text]),
    FAQ.map((item) => [item.q, item.a]),
  );
  const org = blocks.find((block) => block["@type"] === "Organization");
  assert.equal(org?.logo, `${SITE.url}${SITE.logo}`);
  assert.equal(String(org?.logo).includes("logo-lockup"), false);
});

test("public URLs use the www host and the sitemap omits lastmod", () => {
  assert.equal(SITE.url, "https://www.pragvance.ai");
  const robotsTxt = robots();
  assert.equal(robotsTxt.sitemap, "https://www.pragvance.ai/sitemap.xml");
  assert.equal(robotsTxt.host, "https://www.pragvance.ai");
  const entries = sitemap();
  assert.ok(entries.length > 0);
  for (const entry of entries) {
    assert.equal(entry.url.startsWith("https://www.pragvance.ai"), true, entry.url);
    assert.equal("lastModified" in entry, false, entry.url);
  }
  const crumbs = renderToStaticMarkup(
    createElement(AppsPage),
  );
  assert.match(crumbs, /"item":"https:\/\/www\.pragvance\.ai\/"/);
  assert.match(crumbs, /"item":"https:\/\/www\.pragvance\.ai\/apps"/);
  assert.equal(crumbs.includes("https://pragvance.ai"), false);
});

test("AppDemo.live and MinutePushPro are gone from this repo", () => {
  assert.equal(existsSync("public/apps/appdemo-live.png"), false);
  assert.equal(existsSync("public/apps/minutepushpro.png"), false);

  const skip = new Set(["node_modules", ".next", ".git", "package-lock.json", "apps-page.test.ts"]);
  const files: string[] = [];
  const walk = (dir: string) => {
    for (const name of readdirSync(dir)) {
      if (skip.has(name)) continue;
      const path = join(dir, name);
      const info = statSync(path);
      if (info.isDirectory()) walk(path);
      else if (/\.(ts|tsx|js|jsx|md|txt|json|css|html|svg)$/.test(name)) files.push(path);
    }
  };
  walk(".");

  const banned = /appdemo|app demo|minutepush|minute push|minutespush|minute-push-pro/i;
  const hits = files.filter((path) => banned.test(readFileSync(path, "utf8")));
  assert.deepEqual(hits, []);
});
