import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import PricingPage from "../src/app/pricing/page.tsx";
import AiWorkforcePage from "../src/app/aiworkforce/page.tsx";
import ConsultationPage from "../src/app/consultation/page.tsx";
import AppsPage from "../src/app/apps/page.tsx";
import GiftEducationPage from "../src/components/gift/GiftEducationPage.tsx";
import Footer from "../src/components/Footer.tsx";
import Header from "../src/components/Header.tsx";
import { APPS } from "../src/lib/apps.ts";
import { PRICING } from "../src/lib/pricing.ts";
import {
  AI_WORKFORCE_FOUNDERS_CHECKOUT_URL,
  AI_WORKFORCE_STANDARD_CHECKOUT_URL,
  AI_WORKFORCE_URL,
  HEADER_NAV,
  SITE,
} from "../src/lib/site.ts";
import { WHOP_CHECKOUT } from "../src/lib/billing/whop/storefront.ts";
import HubPage from "../src/app/agents-a-la-carte/page.tsx";
import AgentPage from "../src/app/agents-a-la-carte/[slug]/page.tsx";

function walk(dir: string): string[] {
  const out: string[] = [];
  for (const name of readdirSync(dir)) {
    if (name === "node_modules" || name === ".next") continue;
    const path = join(dir, name);
    if (statSync(path).isDirectory()) out.push(...walk(path));
    else if (/\.(ts|tsx|txt|md)$/.test(name)) out.push(path);
  }
  return out;
}

test("customer-facing source has no Skool or Stripe checkout links", () => {
  const files = [...walk(join(process.cwd(), "src")), join(process.cwd(), "public/llms.txt")];
  const banned = [/skool\.com/i, /buy\.stripe\.com/i, /checkout\.stripe\.com/i, /https?:\/\/[^\s"'`]*stripe\.com/i];
  const hits: string[] = [];
  for (const file of files) {
    const text = readFileSync(file, "utf8");
    for (const pattern of banned) {
      if (pattern.test(text)) hits.push(`${file} :: ${pattern}`);
    }
  }
  assert.deepEqual(hits, []);
});

test("AI Workforce destinations are the live Whop product and checkout links", () => {
  assert.equal(SITE.workforceUrl, AI_WORKFORCE_URL);
  assert.equal(AI_WORKFORCE_URL, "https://whop.com/pragvance-ai/ai-workforce-28/");
  assert.equal(AI_WORKFORCE_FOUNDERS_CHECKOUT_URL, "https://whop.com/checkout/ch_W1lzuGEJwBQEynU/");
  assert.equal(AI_WORKFORCE_STANDARD_CHECKOUT_URL, "https://whop.com/checkout/ch_EpSj9uLOWPB4zXP/");
  assert.equal(HEADER_NAV.some((item) => item.href === AI_WORKFORCE_URL && item.label === "Join AI Workforce"), true);
  assert.equal(PRICING.aiWorkforce.amount, "$50");
  assert.match(PRICING.aiWorkforce.short, /\$50/);

  const pages = [
    renderToStaticMarkup(createElement(PricingPage)),
    renderToStaticMarkup(createElement(AiWorkforcePage)),
    renderToStaticMarkup(createElement(ConsultationPage)),
    renderToStaticMarkup(createElement(Footer)),
    renderToStaticMarkup(createElement(Header)),
  ];
  for (const html of pages) {
    assert.equal(html.includes("skool.com"), false);
    assert.equal(html.toLowerCase().includes("stripe checkout"), false);
  }
  const home = readFileSync(join(process.cwd(), "src/app/page.tsx"), "utf8");
  const hero = readFileSync(join(process.cwd(), "src/components/HeroCarousel.tsx"), "utf8");
  const ctas = readFileSync(join(process.cwd(), "src/components/CtaButtons.tsx"), "utf8");
  assert.equal(home.includes("skool.com"), false);
  assert.equal(hero.includes("skool.com"), false);
  assert.equal(ctas.includes("skool.com"), false);
  assert.match(home, /SITE\.workforceUrl|whop\.com\/pragvance-ai\/ai-workforce-28/);
  assert.match(hero, /AI_WORKFORCE_URL|whop\.com\/pragvance-ai\/ai-workforce-28/);
  assert.match(ctas, /SITE\.workforceUrl|whop\.com\/pragvance-ai\/ai-workforce-28/);
  const workforce = renderToStaticMarkup(createElement(AiWorkforcePage));
  assert.match(workforce, /https:\/\/whop\.com\/pragvance-ai\/ai-workforce-28\//);
  assert.match(workforce, /https:\/\/whop\.com\/checkout\/ch_W1lzuGEJwBQEynU\//);
  assert.match(workforce, /https:\/\/whop\.com\/checkout\/ch_EpSj9uLOWPB4zXP\//);
  assert.match(workforce, /\$50/);
  assert.match(workforce, /\$100/);
});

test("pricing and consultation checkout copy is Whop, and Done-for-You uses split-pay", () => {
  const pricing = renderToStaticMarkup(createElement(PricingPage));
  assert.match(pricing, /\$2,499/);
  assert.match(pricing, /2 × \$2,499/);
  assert.match(pricing, /\$4,998/);
  assert.equal(pricing.includes("$2,500 deposit"), false);
  assert.equal(pricing.includes("$5,000"), false);
  assert.match(pricing, /done_for_you_setup|2 × \$2,499/);
  assert.equal(pricing.includes("Skool community"), false);

  const consultation = renderToStaticMarkup(createElement(ConsultationPage));
  assert.match(consultation, /secure checkout|Whop/);
  assert.equal(consultation.includes("through Stripe"), false);
  assert.match(consultation, /https:\/\/whop\.com\/pragvance-ai\/ai-workforce-28\//);
});

test("gift page presents Whop split-pay under the $2,500 checkout limit", () => {
  const html = renderToStaticMarkup(
    createElement(GiftEducationPage, {
      checkoutOn: true,
      installmentsOn: true,
      rail: "whop",
    }),
  );
  assert.equal(html.includes("Stripe Checkout"), false);
  assert.match(html, /secure checkout|Whop/);
  assert.match(html, /3 payments of \$1,000/);
  assert.match(html, /3 payments of \$1,700/);
  assert.match(html, /\$497/);
});

test("apps cards with a Whop plan open that Whop destination", () => {
  const html = renderToStaticMarkup(createElement(AppsPage));
  assert.equal(html.includes("stripe.com"), false);
  assert.equal(html.includes("skool.com"), false);
  const expected: Record<string, string> = {
    "MinutesIntel.ai": WHOP_CHECKOUT.minutesintel,
    "ShowPiece.Pro": WHOP_CHECKOUT.showpiece,
    "AI Intellectual Capital": WHOP_CHECKOUT.intellectualCapital,
    "App N Saas Builder": WHOP_CHECKOUT.appNSaasBuilder,
    "AI Spin Up": WHOP_CHECKOUT.spinUpLaunch,
    "VoiceTalk.app": WHOP_CHECKOUT.voicetalk,
    "ID-Clare": WHOP_CHECKOUT.idClare,
  };
  assert.equal(WHOP_CHECKOUT.agentKit, "https://whop.com/checkout/plan_OewEh9bK2kolh");
  assert.equal(WHOP_CHECKOUT.agentSetupCall, "https://whop.com/checkout/plan_GulNVKf5Z9evq");
  assert.equal(WHOP_CHECKOUT.myBriefing, "https://whop.com/checkout/plan_JyVsDuRN6tMMs");
  for (const app of APPS) {
    if (app.name === "My Briefing") {
      assert.equal(app.url.startsWith("https://mybriefing.us"), true);
      assert.match(html, /https:\/\/mybriefing\.us\//);
      assert.match(html, /My Briefing turns one spoken thought into an organized day\./);
      assert.equal(html.includes("Subscribe $30/mo"), false);
      assert.equal(html.includes("Subscribe for $30/mo"), false);
      assert.equal(html.includes("$30/mo"), false);
      assert.equal(html.includes("plan_JyVsDuRN6tMMs"), false);
      continue;
    }
    assert.equal(app.url, expected[app.name], app.name);
    assert.match(html, new RegExp(app.url.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
  }
});

test("à la carte kit and setup-call CTAs use /api/checkout with Whop fallbacks", async () => {
  const kitCta = readFileSync(join(process.cwd(), "src/components/agents/KitCheckoutCta.tsx"), "utf8");
  const setupCta = readFileSync(join(process.cwd(), "src/components/agents/SetupCallCheckoutCta.tsx"), "utf8");
  const button = readFileSync(join(process.cwd(), "src/components/CheckoutButton.tsx"), "utf8");
  assert.match(kitCta, /product="agent_kit"/);
  assert.match(kitCta, /WHOP_CHECKOUT\.agentKit/);
  assert.match(kitCta, /agentSlug/);
  assert.match(setupCta, /product="agent_setup_call"/);
  assert.match(setupCta, /WHOP_CHECKOUT\.agentSetupCall/);
  assert.match(button, /\/api\/checkout/);
  assert.match(button, /agent_slug/);

  const hub = renderToStaticMarkup(createElement(HubPage));
  assert.match(hub, /Get the \$99 kit/);
  assert.match(hub, /Book the \$199 live setup call/);
  assert.equal(hub.includes("$199–$249"), false);

  const vidbot = renderToStaticMarkup(await AgentPage({ params: Promise.resolve({ slug: "vidbot" }) }));
  assert.match(vidbot, /Get the \$99 kit/);
  assert.match(vidbot, /Book the \$199 live setup call/);
  assert.match(vidbot, /aria-label="Get the \$99 VidBot kit"/);
});
