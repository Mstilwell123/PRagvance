import { test } from "node:test";
import assert from "node:assert/strict";
import { AGENTS, agentBySlug } from "../src/lib/agents-a-la-carte.ts";
import { KIT_DELIVERY_MANIFEST, resolveKitDelivery } from "../src/lib/agents/kit-delivery.ts";
import {
  createOrGetKitOrder,
  getKitOrderBySessionId,
  getKitOrderByToken,
  kitSlugsFromMetadata,
} from "../src/lib/checkout/kit-orders.server.ts";
import { notifyKitFulfillment } from "../src/lib/checkout/kit-notify.server.ts";
import { processWhopEvent } from "../src/lib/billing/whop/events.server.ts";
import { GET as getKitOrder } from "../src/app/api/kits/order/route.ts";
import { _resetJsonMemory, _resetKvCollections, _resetMemory } from "../src/lib/kv.server.ts";

const REF_ONE = "55555555-5555-4555-8555-555555555555";
const REF_FOUR = "66666666-6666-4666-8666-666666666666";
const SESSION_ONE = `whop_${REF_ONE}`;
const SESSION_FOUR = `whop_${REF_FOUR}`;

function resetStores() {
  _resetMemory();
  _resetJsonMemory();
  _resetKvCollections();
}

function paidKitEvent(input: {
  ref: string;
  paymentId: string;
  email?: string;
  name?: string;
  amount?: string;
  metadata?: Record<string, string>;
}) {
  return {
    id: `msg_${input.paymentId}`,
    type: "payment.succeeded",
    timestamp: "2026-12-19T18:00:00.000Z",
    data: {
      id: input.paymentId,
      customer_email: input.email ?? "buyer@example.com",
      user: { name: input.name ?? "Kit Buyer" },
      total: { amount: input.amount ?? "99.00", currency: "usd" },
      metadata: {
        app: "pragvance",
        user: input.email ?? "buyer@example.com",
        product: "agent_kit",
        checkout_ref: input.ref,
        ...input.metadata,
      },
      updated_at: "2026-12-19T18:00:00.000Z",
    },
  };
}

test("every AGENTS slug has a delivery manifest entry with setup steps and a first-run prompt", () => {
  assert.equal(AGENTS.length, 20);
  assert.equal(KIT_DELIVERY_MANIFEST.length, 20);
  const slugs = new Set(KIT_DELIVERY_MANIFEST.map((entry) => entry.slug));
  assert.equal(slugs.size, 20);
  for (const agent of AGENTS) {
    const entry = KIT_DELIVERY_MANIFEST.find((item) => item.slug === agent.slug);
    assert.ok(entry, `missing manifest for ${agent.slug}`);
    assert.equal(entry.templateShareUrl, null);
    assert.ok(entry.setupSteps.length >= 4 && entry.setupSteps.length <= 5, `${agent.slug} needs 4–5 setup steps`);
    for (const step of entry.setupSteps) assert.ok(step.trim().length > 0, `${agent.slug} has an empty setup step`);
    assert.ok(entry.firstRunPrompt.trim().length > 0, `${agent.slug} needs a first-run prompt`);
    const resolved = resolveKitDelivery(agent.slug, {});
    assert.equal(resolved?.agent.slug, agent.slug);
    assert.equal(resolved?.ready, false);
    assert.equal(resolved?.templateShareUrl, null);
  }
  assert.equal(resolveKitDelivery("not-an-agent", {}), null);
});

test("AGENT_KIT_TEMPLATE_URLS_JSON overrides https links and rejects unsafe URLs", () => {
  const https = resolveKitDelivery("vidbot", {
    AGENT_KIT_TEMPLATE_URLS_JSON: JSON.stringify({
      vidbot: "https://grok.com/bot/templates/vidbot",
      taskmaster: "http://example.com/insecure",
      subscript: "javascript:alert(1)",
      "not-an-agent": "https://grok.com/bot/templates/nope",
    }),
  });
  assert.equal(https?.templateShareUrl, "https://grok.com/bot/templates/vidbot");
  assert.equal(https?.ready, true);

  const rejected = resolveKitDelivery("taskmaster", {
    AGENT_KIT_TEMPLATE_URLS_JSON: JSON.stringify({
      taskmaster: "http://example.com/insecure",
    }),
  });
  assert.equal(rejected?.templateShareUrl, null);
  assert.equal(rejected?.ready, false);

  const broken = resolveKitDelivery("vidbot", { AGENT_KIT_TEMPLATE_URLS_JSON: "{not-json" });
  assert.equal(broken?.templateShareUrl, null);

  const fromManifest = resolveKitDelivery("vidbot", {
    AGENT_KIT_TEMPLATE_URLS_JSON: JSON.stringify({ vidbot: "https://evil.example/steal" }),
  });
  assert.equal(fromManifest?.templateShareUrl, "https://evil.example/steal");
});

test("kit slug parsing keeps known agents, drops unknowns, and deduplicates", () => {
  assert.deepEqual(kitSlugsFromMetadata({ agent_slug: "vidbot" }), ["vidbot"]);
  assert.deepEqual(
    kitSlugsFromMetadata({
      agent_slugs: "vidbot,not-an-agent,vidbot, social-bot, ",
      agent_slug: "taskmaster",
    }),
    ["vidbot", "social-bot", "taskmaster"],
  );
  assert.deepEqual(kitSlugsFromMetadata({ agent_slugs: "nope,also-missing" }), []);
  assert.equal(agentBySlug("vidbot")?.title, "VidBot");
});

test("payment.succeeded for one kit stores a KitOrder, mints a token, and notifies once", async () => {
  resetStores();
  const prevInfo = console.info;
  const logs: string[] = [];
  console.info = (...args: unknown[]) => {
    logs.push(args.map(String).join(" "));
  };
  try {
    const event = paidKitEvent({
      ref: REF_ONE,
      paymentId: "pay_kit_one",
      metadata: { agent_slug: "vidbot", agent_name: "VidBot" },
    });
    await processWhopEvent(event, { NEXT_PUBLIC_SITE_URL: "https://pragvance.ai" } as NodeJS.ProcessEnv);
    const order = await getKitOrderBySessionId(SESSION_ONE);
    assert.ok(order);
    assert.equal(order.status, "paid");
    assert.deepEqual(order.agentSlugs, ["vidbot"]);
    assert.equal(order.buyerEmail, "buyer@example.com");
    assert.equal(order.buyerName, "Kit Buyer");
    assert.equal(order.paymentId, "pay_kit_one");
    assert.equal(order.amountTotal, 9900);
    assert.equal(order.currency, "usd");
    assert.match(order.accessToken, /^[0-9a-f-]{36}$/i);
    assert.ok(order.emailSentAt);
    const byToken = await getKitOrderByToken(order.accessToken);
    assert.equal(byToken?.sessionId, SESSION_ONE);

    const again = await createOrGetKitOrder({
      sessionId: SESSION_ONE,
      buyerEmail: "other@example.com",
      buyerName: "Other",
      agentSlugs: ["taskmaster"],
      amountTotal: 1,
      currency: "usd",
      paymentId: "pay_kit_one",
    });
    assert.equal(again.accessToken, order.accessToken);
    assert.deepEqual(again.agentSlugs, ["vidbot"]);

    await processWhopEvent(event, { NEXT_PUBLIC_SITE_URL: "https://pragvance.ai" } as NodeJS.ProcessEnv);
    const afterDup = await getKitOrderBySessionId(SESSION_ONE);
    assert.equal(afterDup?.accessToken, order.accessToken);
    assert.equal(afterDup?.emailSentAt, order.emailSentAt);
    const kitLogs = logs.filter((line) => line.includes("[kit]"));
    assert.equal(kitLogs.length, 1);
  } finally {
    console.info = prevInfo;
  }
});

test("payment.succeeded for four kits stores every purchased slug", async () => {
  resetStores();
  const prevInfo = console.info;
  console.info = () => {};
  try {
    await processWhopEvent(
      paidKitEvent({
        ref: REF_FOUR,
        paymentId: "pay_kit_four",
        amount: "396.00",
        metadata: {
          kit_count: "4",
          agent_slugs: "app-builder,chief-of-staff,website-builder,research-desk",
          agent_names: "App Builder, Chief of Staff, Website Builder, Research Desk",
        },
      }),
      { NEXT_PUBLIC_SITE_URL: "https://pragvance.ai" } as NodeJS.ProcessEnv,
    );
    const order = await getKitOrderBySessionId(SESSION_FOUR);
    assert.ok(order);
    assert.deepEqual(order.agentSlugs, ["app-builder", "chief-of-staff", "website-builder", "research-desk"]);
    assert.equal(order.amountTotal, 39600);
    assert.ok(order.emailSentAt);
  } finally {
    console.info = prevInfo;
  }
});

test("notifyKitFulfillment sends a branded buyer email once and skips missing mailer without throwing", async () => {
  resetStores();
  const order = await createOrGetKitOrder({
    sessionId: SESSION_ONE,
    buyerEmail: "buyer@example.com",
    buyerName: "Kit Buyer",
    agentSlugs: ["vidbot", "taskmaster"],
    amountTotal: 19800,
    currency: "usd",
    paymentId: "pay_kit_mail",
  });
  const sent: { to?: string; subject?: string; text?: string }[] = [];
  const first = await notifyKitFulfillment(order, "https://pragvance.ai", {}, async (message) => {
    sent.push(message);
  });
  assert.equal(first, "sent");
  assert.equal(sent.length, 1);
  assert.equal(sent[0]?.to, "buyer@example.com");
  assert.equal(sent[0]?.subject, "Your Pragvance Agent Kits are ready");
  assert.match(sent[0]?.text ?? "", /VidBot/);
  assert.match(sent[0]?.text ?? "", /TaskMaster/);
  assert.match(sent[0]?.text ?? "", new RegExp(`/access/kits/${order.accessToken}`));
  assert.match(sent[0]?.text ?? "", /30-day/);
  assert.match(sent[0]?.text ?? "", /\$199/);

  const stored = await getKitOrderBySessionId(SESSION_ONE);
  assert.ok(stored?.emailSentAt);
  const second = await notifyKitFulfillment(stored!, "https://pragvance.ai", {}, async (message) => {
    sent.push(message);
  });
  assert.equal(second, "duplicate");
  assert.equal(sent.length, 1);

  resetStores();
  const lone = await createOrGetKitOrder({
    sessionId: SESSION_FOUR,
    buyerEmail: "solo@example.com",
    buyerName: null,
    agentSlugs: ["vidbot"],
    amountTotal: 9900,
    currency: "usd",
    paymentId: "pay_kit_solo",
  });
  const prevInfo = console.info;
  console.info = () => {};
  try {
    const logged = await notifyKitFulfillment(lone, "https://pragvance.ai", {});
    assert.equal(logged, "logged");
  } finally {
    console.info = prevInfo;
  }
});

test("a refund that arrives before payment.succeeded does not deliver kit access", async () => {
  resetStores();
  const prevInfo = console.info;
  const logs: string[] = [];
  console.info = (...args: unknown[]) => {
    logs.push(args.map(String).join(" "));
  };
  try {
    await processWhopEvent({
      id: "msg_kit_refund_first",
      type: "refund.created",
      timestamp: "2026-12-19T18:00:00.000Z",
      data: { id: "rf_kit_first", payment_id: "pay_kit_late", created_at: "2026-12-19T18:00:00.000Z" },
    });
    await processWhopEvent(
      paidKitEvent({
        ref: REF_ONE,
        paymentId: "pay_kit_late",
        metadata: { agent_slug: "vidbot" },
      }),
      {} as NodeJS.ProcessEnv,
    );
    const order = await getKitOrderBySessionId(SESSION_ONE);
    assert.equal(order?.status, "refunded");
    assert.equal(order?.emailSentAt, null);
    assert.equal((await getKitOrderByToken(order!.accessToken))?.status, "refunded");
    assert.equal(logs.filter((line) => line.includes("[kit]")).length, 0);
  } finally {
    console.info = prevInfo;
  }
});

test("refund.created revokes the kit order and the private token", async () => {
  resetStores();
  const prevInfo = console.info;
  console.info = () => {};
  try {
    await processWhopEvent(
      paidKitEvent({
        ref: REF_ONE,
        paymentId: "pay_kit_refund",
        metadata: { agent_slug: "vidbot" },
      }),
      {} as NodeJS.ProcessEnv,
    );
    const paid = await getKitOrderBySessionId(SESSION_ONE);
    assert.equal(paid?.status, "paid");
    await processWhopEvent({
      id: "msg_kit_refund",
      type: "refund.created",
      timestamp: "2026-12-19T19:00:00.000Z",
      data: { id: "rf_kit_1", payment_id: "pay_kit_refund", created_at: "2026-12-19T19:00:00.000Z" },
    });
    const refunded = await getKitOrderBySessionId(SESSION_ONE);
    assert.equal(refunded?.status, "refunded");
    assert.equal((await getKitOrderByToken(paid!.accessToken))?.status, "refunded");
  } finally {
    console.info = prevInfo;
  }
});

test("GET /api/kits/order validates session_id and reports pending, ready, and refunded", async () => {
  resetStores();
  const bad = await getKitOrder(new Request("https://pragvance.ai/api/kits/order?session_id=cs_test_nope"));
  assert.equal(bad.status, 400);

  const missing = await getKitOrder(new Request("https://pragvance.ai/api/kits/order"));
  assert.equal(missing.status, 400);

  const pending = await getKitOrder(new Request(`https://pragvance.ai/api/kits/order?session_id=${SESSION_ONE}`));
  assert.equal(pending.status, 202);
  assert.deepEqual(await pending.json(), { status: "pending" });

  const prevInfo = console.info;
  console.info = () => {};
  try {
    await processWhopEvent(
      paidKitEvent({
        ref: REF_ONE,
        paymentId: "pay_kit_api",
        metadata: { agent_slugs: "vidbot,taskmaster" },
      }),
      {} as NodeJS.ProcessEnv,
    );
  } finally {
    console.info = prevInfo;
  }

  const ready = await getKitOrder(new Request(`https://pragvance.ai/api/kits/order?session_id=${SESSION_ONE}`));
  assert.equal(ready.status, 200);
  const body = (await ready.json()) as {
    status: string;
    accessUrl: string;
    order: { agentSlugs: string[]; buyerEmail?: string };
  };
  assert.equal(body.status, "ready");
  const order = await getKitOrderBySessionId(SESSION_ONE);
  assert.equal(body.accessUrl, `/access/kits/${order?.accessToken}`);
  assert.deepEqual(body.order.agentSlugs, ["vidbot", "taskmaster"]);
  assert.equal(body.order.buyerEmail, undefined);

  await processWhopEvent({
    id: "msg_kit_api_refund",
    type: "refund.created",
    timestamp: "2026-12-19T19:00:00.000Z",
    data: { id: "rf_kit_api", payment_id: "pay_kit_api" },
  });
  const gone = await getKitOrder(new Request(`https://pragvance.ai/api/kits/order?session_id=${SESSION_ONE}`));
  assert.equal(gone.status, 410);
});
