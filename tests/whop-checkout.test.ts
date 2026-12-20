import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { AGENTS } from "../src/lib/agents-a-la-carte.ts";
import { WHOP_API_VERSION_DATE } from "../src/lib/billing/whop/catalog.ts";
import { handleWhopCheckout, handleWhopGiftCheckout } from "../src/lib/billing/whop/checkout.server.ts";
import { handleGiftCheckout } from "../src/lib/checkout/gift.server.ts";
import type { WhopFetch } from "../src/lib/billing/whop/client.server.ts";

const WHOP_VARIANT_TITLE_MAX = 80;
const WHOP_VARIANT_DESCRIPTION_MAX = 1000;

function kitVariant(body: Record<string, unknown>): Record<string, unknown> {
  const variant = body.variant as Record<string, unknown> | undefined;
  assert.ok(variant, "named kit checkout must send an inline Whop variant");
  return variant;
}

function assertKitCheckoutListsNames(
  body: Record<string, unknown>,
  agents: readonly { slug: string; title: string }[],
) {
  assert.equal(body.variant_id, undefined);
  const variant = kitVariant(body);
  const title = String(variant.title ?? "");
  const description = String(variant.description ?? "");
  assert.ok(title.length > 0 && title.length <= WHOP_VARIANT_TITLE_MAX, `title length ${title.length}`);
  assert.ok(description.length > 0 && description.length <= WHOP_VARIANT_DESCRIPTION_MAX, `description length ${description.length}`);
  assert.equal(variant.initial_price, agents.length * 99);
  assert.equal(variant.billing_type, "one_time");
  assert.equal(variant.currency, "usd");
  const visible = `${title}\n${description}`;
  for (const agent of agents) {
    assert.equal(visible.includes(agent.title), true, `${agent.title} missing from Whop checkout copy`);
    assert.equal(description.includes(agent.title), true, `${agent.title} missing from Whop checkout description`);
  }
  const metadata = body.metadata as Record<string, string>;
  assert.equal(metadata.product, "agent_kit");
  assert.equal(metadata.kit_count, String(agents.length));
  assert.equal(metadata.agent_slugs, agents.map((agent) => agent.slug).join(","));
  assert.equal(metadata.agent_names, agents.map((agent) => agent.title).join(", "));
}

const REF = "33333333-3333-4333-8333-333333333333";

function env(over: Record<string, string> = {}): NodeJS.ProcessEnv {
  return {
    CHECKOUT_ENABLED: "true",
    WHOP_API_KEY: "whop_test_key",
    WHOP_ACCOUNT_ID: "biz_test",
    WHOP_ENVIRONMENT: "sandbox",
    ...over,
  } as NodeJS.ProcessEnv;
}

function capture(response: unknown): { fetchImpl: WhopFetch; calls: { url: string; headers: Record<string, string>; body: Record<string, unknown> }[] } {
  const calls: { url: string; headers: Record<string, string>; body: Record<string, unknown> }[] = [];
  const fetchImpl: WhopFetch = async (url, init) => {
    calls.push({ url, headers: init.headers, body: JSON.parse(init.body) as Record<string, unknown> });
    return { ok: true, status: 200, json: async () => response };
  };
  return { fetchImpl, calls };
}

test("checkout posts a configuration and returns purchase_url", async () => {
  const { fetchImpl, calls } = capture({ id: "ch_test", purchase_url: "https://sandbox.whop.com/checkout/ch_test/" });
  const result = await handleWhopCheckout(
    { product: "consulting_1hr", plan_id: "plan_evil", amount: 1, user: "buyer@example.com" },
    { env: env(), siteUrl: () => "https://pragvance.ai", fetchImpl, checkoutRef: REF },
  );
  assert.equal(result.status, 200);
  assert.equal(result.body.url, "https://sandbox.whop.com/checkout/ch_test/");
  assert.equal(calls.length, 1);
  assert.equal(calls[0].url, "https://sandbox-api.whop.com/api/v1/checkout_configurations");
  assert.equal(calls[0].headers.Authorization, "Bearer whop_test_key");
  assert.equal(calls[0].headers["Api-Version-Date"], WHOP_API_VERSION_DATE);
  assert.equal(calls[0].body.variant_id, "plan_fVREIRdvFE1hX");
  assert.equal(calls[0].body.account_id, "biz_test");
  assert.equal(calls[0].body.redirect_url, `https://pragvance.ai/access/book?session_id=whop_${REF}`);
  const metadata = calls[0].body.metadata as Record<string, string>;
  assert.equal(metadata.app, "pragvance");
  assert.equal(metadata.user, "buyer@example.com");
  assert.equal(metadata.product, "consulting_1hr");
  assert.equal(JSON.stringify(calls[0].body).includes("plan_evil"), false);
});

test("production plan ids and the stripe flag are independent of the client", async () => {
  const { fetchImpl, calls } = capture({ id: "ch_live", purchase_url: "https://whop.com/checkout/ch_live/" });
  const result = await handleWhopCheckout(
    { product: "done_for_you_deposit" },
    { env: env({ WHOP_ENVIRONMENT: "production" }), siteUrl: () => "https://pragvance.ai", fetchImpl, checkoutRef: REF },
  );
  assert.equal(result.status, 200);
  assert.equal(calls[0].url, "https://api.whop.com/api/v1/checkout_configurations");
  assert.equal(calls[0].body.variant_id, "plan_kDY5YPWiK1gkl");
});

test("hourly consult drafts an invoice for the hour quantity and does not send it", async () => {
  const { fetchImpl, calls } = capture({ id: "pay_hours", status: "draft" });
  const result = await handleWhopCheckout(
    { product: "hourly_consult", quantity: 3, email: "hours@example.com" },
    { env: env(), siteUrl: () => "https://pragvance.ai", fetchImpl, checkoutRef: REF },
  );
  assert.equal(result.status, 200);
  assert.equal(result.body.invoice_id, "pay_hours");
  assert.equal(result.body.status, "draft");
  assert.equal(result.body.url, undefined);
  assert.equal(calls.length, 1);
  assert.equal(calls[0].url, "https://sandbox-api.whop.com/api/v1/invoices");
  assert.equal(calls[0].url.endsWith("/send"), false);
  assert.deepEqual(calls[0].body.items, [{ variant_id: "plan_x6MpCy6eOh94M", quantity: 3 }]);
  assert.equal(calls[0].body.email_address, "hours@example.com");

  const bad = await handleWhopCheckout(
    { product: "hourly_consult", quantity: 0, email: "hours@example.com" },
    { env: env(), siteUrl: () => "https://pragvance.ai", fetchImpl, checkoutRef: REF },
  );
  assert.equal(bad.status, 400);
  assert.equal(calls.length, 1);
});

test("gift checkout uses installment plans and skips a tier with no whop plan", async () => {
  const { fetchImpl, calls } = capture({ id: "ch_gift", purchase_url: "https://sandbox.whop.com/checkout/ch_gift/" });
  const giftEnv = env({ STRIPE_CHECKOUT_ENABLED: "true", STRIPE_GIFT_INSTALLMENTS_ENABLED: "true" });
  const starter = await handleWhopGiftCheckout(
    { tier: "headstart", path: "direct", plan: "installment" },
    { env: giftEnv, siteUrl: () => "https://pragvance.ai", fetchImpl, checkoutRef: REF },
  );
  assert.equal(starter.status, 200);
  assert.equal(calls[0].body.variant_id, "plan_mrv35s2gJ9yBf");
  const metadata = calls[0].body.metadata as Record<string, string>;
  assert.equal(metadata.product, "gift_headstart_installment");
  assert.equal(metadata.kind, "education_gift");
  assert.equal(metadata.app, "pragvance");

  const full = await handleWhopGiftCheckout(
    { tier: "headstart", path: "direct", plan: "full" },
    { env: giftEnv, siteUrl: () => "https://pragvance.ai", fetchImpl, checkoutRef: REF },
  );
  assert.equal(full.status, 503);
  assert.equal(calls.length, 1);

  const builder = await handleWhopGiftCheckout(
    { tier: "builder", path: "direct", plan: "installment" },
    { env: env({ WHOP_ENVIRONMENT: "production", STRIPE_CHECKOUT_ENABLED: "true", STRIPE_GIFT_INSTALLMENTS_ENABLED: "true" }), siteUrl: () => "https://pragvance.ai", fetchImpl, checkoutRef: REF },
  );
  assert.equal(builder.status, 200);
  assert.equal(calls[1].body.variant_id, "plan_lvfAF0HUq7sKE");
  assert.equal((calls[1].body.metadata as Record<string, string>).product, "gift_builder_installment");
});

test("whop gift installments stay open when the stripe installment flag is unset or false", async () => {
  const { fetchImpl, calls } = capture({ id: "ch_gift_live", purchase_url: "https://whop.com/checkout/ch_gift_live/" });
  const headstart = await handleWhopGiftCheckout(
    { tier: "headstart", path: "direct", plan: "installment" },
    {
      env: env({ WHOP_ENVIRONMENT: "production", STRIPE_CHECKOUT_ENABLED: "true" }),
      siteUrl: () => "https://pragvance.ai",
      fetchImpl,
      checkoutRef: REF,
    },
  );
  assert.equal(headstart.status, 200);
  assert.equal(calls[0].body.variant_id, "plan_xo76pYINK02gl");

  const builder = await handleWhopGiftCheckout(
    { tier: "builder", path: "direct", plan: "installment" },
    {
      env: env({ WHOP_ENVIRONMENT: "production", STRIPE_CHECKOUT_ENABLED: "true", STRIPE_GIFT_INSTALLMENTS_ENABLED: "false" }),
      siteUrl: () => "https://pragvance.ai",
      fetchImpl,
      checkoutRef: REF,
    },
  );
  assert.equal(builder.status, 200);
  assert.equal(calls[1].body.variant_id, "plan_lvfAF0HUq7sKE");
  assert.equal(calls[0].url, "https://api.whop.com/api/v1/checkout_configurations");
});

test("gift starter checkout uses the production Whop starter plan", async () => {
  const { fetchImpl, calls } = capture({ id: "ch_starter", purchase_url: "https://whop.com/checkout/ch_starter/" });
  const starter = await handleWhopGiftCheckout(
    { tier: "starter", path: "direct", plan: "full" },
    {
      env: env({ WHOP_ENVIRONMENT: "production", STRIPE_CHECKOUT_ENABLED: "true" }),
      siteUrl: () => "https://pragvance.ai",
      fetchImpl,
      checkoutRef: REF,
    },
  );
  assert.equal(starter.status, 200);
  assert.equal(calls[0].body.variant_id, "plan_IDtO3Dk8VZuBJ");
  assert.equal((calls[0].body.metadata as Record<string, string>).product, "gift_starter");
});

test("production done-for-you setup split-pay uses the verified plan", async () => {
  const { fetchImpl, calls } = capture({ id: "ch_dfy", purchase_url: "https://whop.com/checkout/ch_dfy/" });
  const sandbox = await handleWhopCheckout(
    { product: "done_for_you_setup" },
    { env: env(), siteUrl: () => "https://pragvance.ai", fetchImpl, checkoutRef: REF },
  );
  assert.equal(sandbox.status, 503);
  assert.equal(calls.length, 0);

  const live = await handleWhopCheckout(
    { product: "done_for_you_setup" },
    { env: env({ WHOP_ENVIRONMENT: "production" }), siteUrl: () => "https://pragvance.ai", fetchImpl, checkoutRef: REF },
  );
  assert.equal(live.status, 200);
  assert.equal(calls[0].url, "https://api.whop.com/api/v1/checkout_configurations");
  assert.equal(calls[0].body.variant_id, "plan_g2rTWSgmaRAHB");
  const metadata = calls[0].body.metadata as Record<string, string>;
  assert.equal(metadata.product, "done_for_you_setup");
  assert.equal(metadata.app, "pragvance");
});

test("stripe gift installments stay gated and stripe routes stay in place", async () => {
  let created = 0;
  const blocked = await handleGiftCheckout(
    { tier: "headstart", path: "direct", plan: "installment" },
    {
      env: {
        STRIPE_CHECKOUT_ENABLED: "true",
        STRIPE_PRICE_HEADSTART_INSTALLMENT: "price_headstart_installment_test",
      } as NodeJS.ProcessEnv,
      siteUrl: () => "https://pragvance.ai",
      secretKey: () => "sk_test_dummy_not_a_real_key",
      createSession: async () => {
        created += 1;
        return { url: "https://checkout.stripe.test/should-not-run" };
      },
    },
  );
  assert.equal(blocked.status, 403);
  assert.equal(blocked.body.error, "Installments are not enabled");
  assert.equal(created, 0);

  const explicitOff = await handleGiftCheckout(
    { tier: "builder", path: "direct", plan: "installment" },
    {
      env: {
        STRIPE_CHECKOUT_ENABLED: "true",
        STRIPE_GIFT_INSTALLMENTS_ENABLED: "false",
        STRIPE_PRICE_BUILDER_INSTALLMENT: "price_builder_installment_test",
      } as NodeJS.ProcessEnv,
      siteUrl: () => "https://pragvance.ai",
      secretKey: () => "sk_test_dummy_not_a_real_key",
      createSession: async () => {
        created += 1;
        return { url: "https://checkout.stripe.test/should-not-run" };
      },
    },
  );
  assert.equal(explicitOff.status, 403);
  assert.equal(created, 0);

  const stripeHook = readFileSync(join(process.cwd(), "src/app/api/webhooks/stripe/route.ts"), "utf8");
  const alias = readFileSync(join(process.cwd(), "src/app/api/webhook/stripe/route.ts"), "utf8");
  const gift = readFileSync(join(process.cwd(), "src/lib/checkout/gift.server.ts"), "utf8");
  assert.match(stripeHook, /handleWebhook/);
  assert.match(alias, /webhooks\/stripe/);
  assert.match(gift, /STRIPE_GIFT_INSTALLMENTS_ENABLED/);
  assert.match(gift, /Installments are not enabled/);
});

test("production à la carte and My Briefing checkouts use the verified plans and kit metadata", async () => {
  const { fetchImpl, calls } = capture({ id: "ch_kit", purchase_url: "https://whop.com/checkout/ch_kit/" });
  const live = env({ WHOP_ENVIRONMENT: "production" });

  const sandboxKit = await handleWhopCheckout(
    { product: "agent_kit", agent_slug: "vidbot" },
    { env: env(), siteUrl: () => "https://pragvance.ai", fetchImpl, checkoutRef: REF },
  );
  assert.equal(sandboxKit.status, 200);
  assert.equal(calls.length, 1);
  assert.equal(calls[0].url, "https://sandbox-api.whop.com/api/v1/checkout_configurations");
  assert.equal(kitVariant(calls[0].body).initial_price, 99);
  assert.equal(String(kitVariant(calls[0].body).title).includes("VidBot"), true);
  assert.equal(String(kitVariant(calls[0].body).description).includes("VidBot"), true);

  const kit = await handleWhopCheckout(
    { product: "agent_kit", agent_slug: "vidbot", plan_id: "plan_evil", amount: 1 },
    { env: live, siteUrl: () => "https://pragvance.ai", fetchImpl, checkoutRef: REF },
  );
  assert.equal(kit.status, 200);
  assert.equal(calls[1].body.variant_id, undefined);
  assert.equal(kitVariant(calls[1].body).product_id, "prod_KYagnW8WeBs0W");
  assert.equal(kitVariant(calls[1].body).initial_price, 99);
  assert.equal(String(kitVariant(calls[1].body).title).includes("VidBot"), true);
  assert.equal(String(kitVariant(calls[1].body).description).includes("VidBot"), true);
  assert.equal(calls[1].body.redirect_url, `https://pragvance.ai/access/kits?session_id=whop_${REF}`);
  const kitMeta = calls[1].body.metadata as Record<string, string>;
  assert.equal(kitMeta.product, "agent_kit");
  assert.equal(kitMeta.agent_slug, "vidbot");
  assert.equal(kitMeta.agent_name, "VidBot");
  assert.equal(JSON.stringify(calls[1].body).includes("plan_evil"), false);

  const unknownSlug = await handleWhopCheckout(
    { product: "agent_kit", agent_slug: "not-an-agent" },
    { env: live, siteUrl: () => "https://pragvance.ai", fetchImpl, checkoutRef: REF },
  );
  assert.equal(unknownSlug.status, 200);
  assert.equal(calls[2].body.variant_id, "plan_OewEh9bK2kolh");
  assert.equal((calls[2].body.metadata as Record<string, string>).agent_slug, undefined);

  const setup = await handleWhopCheckout(
    { product: "agent_setup_call", agent_slug: "chief-of-staff" },
    { env: live, siteUrl: () => "https://pragvance.ai", fetchImpl, checkoutRef: REF },
  );
  assert.equal(setup.status, 200);
  assert.equal(calls[3].body.variant_id, "plan_GulNVKf5Z9evq");
  assert.equal((calls[3].body.metadata as Record<string, string>).product, "agent_setup_call");
  assert.equal((calls[3].body.metadata as Record<string, string>).agent_slug, "chief-of-staff");
  assert.equal((calls[3].body.metadata as Record<string, string>).agent_name, "Chief of Staff");
  assert.equal(calls[3].body.redirect_url, "https://pragvance.ai/agents-a-la-carte?checkout=success");

  const briefing = await handleWhopCheckout(
    { product: "my_briefing" },
    { env: live, siteUrl: () => "https://pragvance.ai", fetchImpl, checkoutRef: REF },
  );
  assert.equal(briefing.status, 200);
  assert.equal(calls[4].body.variant_id, "plan_JyVsDuRN6tMMs");
  assert.equal(calls[4].body.redirect_url, "https://pragvance.ai/apps?checkout=success");
  assert.equal((calls[4].body.metadata as Record<string, string>).product, "my_briefing");
});

test("one selected agent_slugs kit uses an inline $99 variant named for that agent", async () => {
  const { fetchImpl, calls } = capture({ id: "ch_one", purchase_url: "https://whop.com/checkout/ch_one/" });
  const live = env({ WHOP_ENVIRONMENT: "production" });
  const result = await handleWhopCheckout(
    { product: "agent_kit", agent_slugs: ["vidbot"], plan_id: "plan_evil", amount: 1, initial_price: 1 },
    { env: live, siteUrl: () => "https://pragvance.ai", fetchImpl, checkoutRef: REF },
  );
  assert.equal(result.status, 200);
  assert.equal(result.body.url, "https://whop.com/checkout/ch_one/");
  assert.equal(calls.length, 1);
  assertKitCheckoutListsNames(calls[0].body, [{ slug: "vidbot", title: "VidBot" }]);
  assert.equal(kitVariant(calls[0].body).product_id, "prod_KYagnW8WeBs0W");
  assert.equal(calls[0].body.redirect_url, `https://pragvance.ai/access/kits?session_id=whop_${REF}`);
  const metadata = calls[0].body.metadata as Record<string, string>;
  assert.equal(metadata.agent_slug, "vidbot");
  assert.equal(metadata.agent_name, "VidBot");
  assert.equal(JSON.stringify(calls[0].body).includes("plan_evil"), false);
  assert.equal(JSON.stringify(calls[0].body).includes('"initial_price":1'), false);
});

test("four selected kits use an inline hidden one-time variant priced on the server", async () => {
  const { fetchImpl, calls } = capture({ id: "ch_bundle", purchase_url: "https://whop.com/checkout/ch_bundle/" });
  const live = env({ WHOP_ENVIRONMENT: "production" });
  const result = await handleWhopCheckout(
    {
      product: "agent_kit",
      agent_slugs: ["app-builder", "chief-of-staff", "website-builder", "research-desk"],
      plan_id: "plan_evil",
      amount: 1,
      initial_price: 1,
      total: 1,
    },
    { env: live, siteUrl: () => "https://pragvance.ai", fetchImpl, checkoutRef: REF },
  );
  assert.equal(result.status, 200);
  assert.equal(result.body.url, "https://whop.com/checkout/ch_bundle/");
  assert.equal(calls.length, 1);
  assert.equal(calls[0].body.variant_id, undefined);
  const variant = calls[0].body.variant as Record<string, unknown>;
  assert.equal(variant.account_id, "biz_test");
  assert.equal(variant.product_id, "prod_KYagnW8WeBs0W");
  assertKitCheckoutListsNames(calls[0].body, [
    { slug: "app-builder", title: "App Builder" },
    { slug: "chief-of-staff", title: "Chief of Staff" },
    { slug: "website-builder", title: "Website Builder" },
    { slug: "research-desk", title: "Research Desk" },
  ]);
  assert.equal(variant.billing_type, "one_time");
  assert.equal(variant.initial_price, 396);
  assert.equal(variant.currency, "usd");
  assert.equal(variant.visibility, "hidden");
  assert.equal(variant.release_method, "buy_now");
  const metadata = calls[0].body.metadata as Record<string, string>;
  assert.equal(metadata.product, "agent_kit");
  assert.equal(metadata.kit_count, "4");
  assert.equal(metadata.agent_slugs, "app-builder,chief-of-staff,website-builder,research-desk");
  assert.equal(metadata.agent_names, "App Builder, Chief of Staff, Website Builder, Research Desk");
  assert.equal(JSON.stringify(calls[0].body).includes("plan_evil"), false);
  assert.equal(JSON.stringify(calls[0].body).includes('"initial_price":1'), false);
});

test("agent_slugs are deduplicated, unknown slugs are dropped, and empty selections return 400", async () => {
  const { fetchImpl, calls } = capture({ id: "ch_dedupe", purchase_url: "https://whop.com/checkout/ch_dedupe/" });
  const live = env({ WHOP_ENVIRONMENT: "production" });

  const deduped = await handleWhopCheckout(
    {
      product: "agent_kit",
      agent_slugs: ["vidbot", "not-an-agent", "vidbot", "  social-bot  ", "", 12, "social-bot"],
    },
    { env: live, siteUrl: () => "https://pragvance.ai", fetchImpl, checkoutRef: REF },
  );
  assert.equal(deduped.status, 200);
  assert.equal(calls.length, 1);
  assert.equal(calls[0].body.variant_id, undefined);
  const variant = calls[0].body.variant as Record<string, unknown>;
  assert.equal(variant.initial_price, 198);
  assertKitCheckoutListsNames(calls[0].body, [
    { slug: "vidbot", title: "VidBot" },
    { slug: "social-bot", title: "Social Bot" },
  ]);
  const metadata = calls[0].body.metadata as Record<string, string>;
  assert.equal(metadata.kit_count, "2");
  assert.equal(metadata.agent_slugs, "vidbot,social-bot");
  assert.equal(metadata.agent_names, "VidBot, Social Bot");

  const empty = await handleWhopCheckout(
    { product: "agent_kit", agent_slugs: [] },
    { env: live, siteUrl: () => "https://pragvance.ai", fetchImpl, checkoutRef: REF },
  );
  assert.equal(empty.status, 400);
  assert.equal(empty.body.error, "Select at least one valid agent kit");

  const invalid = await handleWhopCheckout(
    { product: "agent_kit", agent_slugs: ["not-an-agent", "also-missing"] },
    { env: live, siteUrl: () => "https://pragvance.ai", fetchImpl, checkoutRef: REF },
  );
  assert.equal(invalid.status, 400);
  assert.equal(invalid.body.error, "Select at least one valid agent kit");
  assert.equal(calls.length, 1);

  const legacy = await handleWhopCheckout(
    { product: "agent_kit", agent_slug: "vidbot" },
    { env: live, siteUrl: () => "https://pragvance.ai", fetchImpl, checkoutRef: REF },
  );
  assert.equal(legacy.status, 200);
  assert.equal(calls[1].body.variant_id, undefined);
  assert.equal(kitVariant(calls[1].body).initial_price, 99);
  assert.equal(String(kitVariant(calls[1].body).title).includes("VidBot"), true);
  assert.equal(String(kitVariant(calls[1].body).description).includes("VidBot"), true);
  assert.equal((calls[1].body.metadata as Record<string, string>).agent_slug, "vidbot");
  assert.equal((calls[1].body.metadata as Record<string, string>).kit_count, undefined);

  const bare = await handleWhopCheckout(
    { product: "agent_kit" },
    { env: live, siteUrl: () => "https://pragvance.ai", fetchImpl, checkoutRef: REF },
  );
  assert.equal(bare.status, 200);
  assert.equal(calls[2].body.variant_id, "plan_OewEh9bK2kolh");
  assert.equal((calls[2].body.metadata as Record<string, string>).agent_slug, undefined);
});

test("1, 5, and 20 selected kits enumerate every agent name within Whop title and description limits", async () => {
  const { fetchImpl, calls } = capture({ id: "ch_named", purchase_url: "https://whop.com/checkout/ch_named/" });
  const live = env({ WHOP_ENVIRONMENT: "production" });
  const five = AGENTS.slice(0, 5);
  const cases = [
    AGENTS.filter((agent) => agent.slug === "vidbot"),
    five,
    [...AGENTS],
  ];
  for (const agents of cases) {
    const result = await handleWhopCheckout(
      { product: "agent_kit", agent_slugs: agents.map((agent) => agent.slug), amount: 1, initial_price: 1 },
      { env: live, siteUrl: () => "https://pragvance.ai", fetchImpl, checkoutRef: REF },
    );
    assert.equal(result.status, 200);
    const body = calls[calls.length - 1].body;
    assertKitCheckoutListsNames(body, agents);
    const variant = kitVariant(body);
    if (agents.length === 20) {
      assert.equal(String(variant.title), "Pragvance Agent Kits (20)");
      assert.equal(String(variant.description).includes(agents.map((agent) => agent.title).join(", ")), true);
    }
    if (agents.length === 1) {
      assert.equal(String(variant.title).includes("VidBot"), true);
    }
  }
  assert.equal(calls.length, 3);
  assert.equal(kitVariant(calls[0].body).initial_price, 99);
  assert.equal(kitVariant(calls[1].body).initial_price, 495);
  assert.equal(kitVariant(calls[2].body).initial_price, 1980);
});

test("checkout stays off until CHECKOUT_ENABLED and Whop env are set", async () => {
  const { fetchImpl, calls } = capture({ id: "ch_no", purchase_url: "https://sandbox.whop.com/checkout/ch_no/" });
  const disabled = await handleWhopCheckout({ product: "consulting_1hr" }, { env: env({ CHECKOUT_ENABLED: "false" }), siteUrl: () => "https://pragvance.ai", fetchImpl });
  assert.equal(disabled.status, 403);
  const unconfigured = await handleWhopCheckout(
    { product: "consulting_1hr" },
    { env: env({ WHOP_API_KEY: "" }), siteUrl: () => "https://pragvance.ai", fetchImpl },
  );
  assert.equal(unconfigured.status, 503);
  assert.equal((await handleWhopCheckout({ product: "nope" }, { env: env(), siteUrl: () => "https://pragvance.ai", fetchImpl })).status, 400);
  assert.equal(calls.length, 0);
});
