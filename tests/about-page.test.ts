import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import AboutPage, { metadata } from "../src/app/about/page.tsx";
import sitemap from "../src/app/sitemap.ts";
import { NAV } from "../src/lib/site.ts";

test("about page has one H1, unique metadata, and known company facts", () => {
  assert.equal(metadata.title, "About Pragvance");
  assert.ok(String(metadata.title).length <= 60);
  assert.ok(String(metadata.description).length <= 155);
  assert.match(String(metadata.description), /PRAGVANCE LLC/);
  assert.match(String(metadata.description), /Oregon/);
  assert.match(String(metadata.description), /Mark Stilwell/);
  assert.equal(metadata.alternates?.canonical, "https://www.pragvance.ai/about");
  assert.equal(metadata.openGraph?.url, "https://www.pragvance.ai/about");

  const html = renderToStaticMarkup(createElement(AboutPage));
  const visible = html.replace(/<script[\s\S]*?<\/script>/g, "");
  assert.equal((html.match(/<h1\b/g) || []).length, 1);
  assert.match(html, /About Pragvance/);
  assert.match(visible, /PRAGVANCE LLC/);
  assert.match(visible, /Oregon/);
  assert.match(visible, /Mark Stilwell/);
  assert.match(visible, /Grok Bot/);
  assert.match(visible, /\$50\/month/);
  assert.match(visible, /\$4,998/);
  assert.match(visible, /\$500\/month/);
  assert.match(visible, /Agents a la Carte/);
  assert.match(visible, /AI Audit/);
  assert.match(visible, /See AI Workforce/);
  assert.match(visible, /See Done-for-You/);
  assert.match(visible, /support@pragvance\.ai/);
  assert.match(html, /"@type":"AboutPage"/);
  assert.match(html, /"@type":"Organization"/);
  assert.equal(visible.toLowerCase().includes("testimonial"), false);
  assert.equal(/\b\d{4}\b/.test(visible.replace(/\$4,998/g, "")), false);

  const urls = sitemap().map((entry) => entry.url);
  assert.equal(urls.includes("https://www.pragvance.ai/about"), true);
  assert.equal(NAV.some((item) => item.href === "/about"), true);

  const llms = readFileSync("public/llms.txt", "utf8");
  assert.match(llms, /https:\/\/www\.pragvance\.ai\/about/);
});
