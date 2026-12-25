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
import { CUSTOM_APP_INTRO_CALL_URL, NAV } from "../src/lib/site.ts";

const B2B = [
  ["MinutesIntel.ai", "https://whop.com/pragvance-ai/minutesintel/"],
  ["ShowPiece.Pro", "https://whop.com/checkout/plan_xAdhI5BLVn9ur"],
  ["AI Intellectual Capital", "https://whop.com/pragvance-ai/ai-intellectual-capital/"],
  ["App N Saas Builder", "https://whop.com/pragvance-ai/app-n-saas-builder/"],
] as const;

const B2C = [
  ["AI Spin Up", "https://whop.com/checkout/plan_hCopM8aDBf6Ae"],
  ["My Briefing", "https://mybriefing.us/"],
  ["VoiceTalk.app", "https://whop.com/pragvance-ai/voicetalk/"],
  ["ID-Clare", "https://whop.com/pragvance-ai/id-clare/"],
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
  assert.equal(APPS.length, 8);
  assert.equal(APPS.filter((app) => app.tag).length, 0);
  assert.deepEqual(APPS.map((app) => app.name), [...B2B, ...B2C].map((row) => row[0]));
});

test("each /apps card is one external link covering the whole card", () => {
  const html = renderToStaticMarkup(createElement(AppsPage));
  assert.equal((html.match(/<h1\b/g) || []).length, 1);
  assert.match(html, /<h1[^>]*>\s*Apps \/ Saas\s*<\/h1>/);
  assert.equal(
    (html.match(/grid grid-cols-1 items-stretch gap-3 md:grid-cols-2 lg:grid-cols-4/g) || []).length,
    2,
  );
  assert.equal((html.match(/min-h-\[170px\]/g) || []).length, 8);
  assert.equal(html.includes("lg:grid-cols-5"), false);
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
  const minutesAt = html.indexOf(">MinutesIntel.ai<");
  const showAt = html.indexOf(">ShowPiece.Pro<");
  const capitalAt = html.indexOf(">AI Intellectual Capital<");
  const builderAt = html.indexOf(">App N Saas Builder<");
  const spinAt = html.indexOf(">AI Spin Up<");
  assert.ok(b2bAt < minutesAt && minutesAt < showAt && showAt < capitalAt && capitalAt < builderAt && builderAt < ruleAt);
  const briefAt = html.indexOf(">My Briefing<");
  const voiceAt = html.indexOf(">VoiceTalk.app<");
  const clareAt = html.indexOf(">ID-Clare<");
  assert.ok(ruleAt < b2cAt && b2cAt < spinAt && spinAt < briefAt && briefAt < voiceAt && voiceAt < clareAt);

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
    assert.equal(card.includes("<h2"), false);
    assert.match(card, /<h3/);
    if (name === "ID-Clare") {
      assert.equal(card.includes(">Start Here<"), false);
    } else {
      assert.match(card, />Start Here</);
    }
    if (name === "My Briefing") {
      assert.match(card, /My Briefing turns one spoken thought into an organized day\./);
      assert.equal(card.includes("$30/mo"), false);
      assert.equal(html.includes("Subscribe $30/mo"), false);
      assert.equal(html.includes("Subscribe for $30/mo"), false);
      assert.equal(html.includes("plan_JyVsDuRN6tMMs"), false);
    }
    assert.match(card, /p-3/);
    if (name === "MinutesIntel.ai") {
      assert.match(card, /src="\/brand\/minutesintel\/minutesintel-mark\.png"/);
      assert.equal(card.includes("/apps/minutesintel.png"), false);
      assert.equal(card.includes("minutesintel-logo.png"), false);
    }
    if (name === "AI Spin Up") {
      assert.match(card, /src="\/logos\/aispinup-logo\.webp"/);
      assert.match(card, /srcSet="\/logos\/aispinup-logo\.png"/);
      assert.match(card, /prefers-reduced-motion: reduce/);
      assert.match(card, /alt="AI Spin Up by Pragvance"/);
      assert.match(card, /loading="lazy"/);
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
    if (name === "ID-Clare") {
      assert.match(card, /aria-label="ID-Clare: Know who you are in Christ"/);
      assert.match(card, /<h3 class="sr-only">ID-Clare<\/h3>/);
      assert.match(card, /Know who you are in Christ\./);
      assert.equal(card.includes("Speak the Word"), false);
      assert.equal(card.includes("Live from truth"), false);
      assert.equal(card.includes('text-[color:var(--gold-bright)]">ID-Clare'), false);
      assert.match(card, /href="https:\/\/whop\.com\/pragvance-ai\/id-clare\/"/);
    } else if (name !== "AI Spin Up") {
      assert.match(card, new RegExp(`text-\\[color:var\\(--gold-bright\\)\\]">${name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`));
    }
  }

  assert.match(html, /"@type":"SoftwareApplication"/);
  assert.match(html, /"name":"ID-Clare"/);
  assert.match(html, /"description":"Know who you are in Christ\."/);
  assert.match(html, /"url":"https:\/\/whop\.com\/pragvance-ai\/id-clare\/"/);
  assert.match(html, /"image":"https:\/\/pragvance\.ai\/apps\/id-clare\.png"/);
  assert.equal(html.includes("Speak the Word"), false);
  assert.equal(html.includes("Live from truth"), false);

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
  assert.match(start[0], /rounded-full bg-\[color:var\(--gold\)\] px-3 py-2 text-center text-sm font-semibold text-black transition hover:bg-\[color:var\(--gold-bright\)\] electric-ring/);
  assert.equal(card.includes("Talk about your next app"), false);
  assert.equal(card.includes("/contact?interest=custom"), false);
});

test("the nav label is App / Saas and page titles stay Apps / Saas", () => {
  const nav = NAV.find((item) => item.href === "/apps");
  assert.ok(nav);
  assert.equal(nav.href, "/apps");
  assert.equal(nav.label, "App / Saas");
  assert.equal(metadata.title, "Apps / Saas Portfolio");
  assert.equal(metadata.openGraph && "title" in metadata.openGraph ? metadata.openGraph.title : "", "Apps / Saas | Pragvance");
  assert.equal(metadata.alternates && "canonical" in metadata.alternates ? metadata.alternates.canonical : "", "/apps");

  const header = renderToStaticMarkup(createElement(Header));
  const footer = renderToStaticMarkup(createElement(Footer));
  assert.match(header, /href="\/apps"[^>]*>App \/ Saas</);
  assert.equal(header.includes("SaaS B2B / B2C"), false);
  assert.equal(footer.includes("SaaS B2B / B2C"), false);
  assert.match(footer, /href="\/apps"[^>]*>App \/ Saas</);
});

test("MinutesIntel menu art is the official lockup and a square monogram crop", () => {
  const pngSize = (path: string) => {
    const buf = readFileSync(path);
    assert.equal(buf.subarray(0, 8).toString("hex"), "89504e470d0a1a0a");
    assert.equal(buf.toString("ascii", 12, 16), "IHDR");
    return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
  };
  const dir = "public/brand/minutesintel";
  assert.deepEqual(pngSize(`${dir}/minutesintel-logo.png`), { width: 980, height: 170 });
  assert.deepEqual(pngSize(`${dir}/minutesintel-mark.png`), { width: 160, height: 160 });
  assert.deepEqual(pngSize(`${dir}/minutesintel-mark-32.png`), { width: 32, height: 32 });
  assert.deepEqual(pngSize(`${dir}/minutesintel-mark-16.png`), { width: 16, height: 16 });
  assert.equal(existsSync("public/apps/minutesintel.png"), false);
  const minutes = B2B_APPS.find((app) => app.name === "MinutesIntel.ai");
  assert.equal(minutes?.logo, "/brand/minutesintel/minutesintel-mark.png");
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
