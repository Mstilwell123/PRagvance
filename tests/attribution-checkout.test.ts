import { test } from "node:test";
import assert from "node:assert/strict";
import Stripe from "stripe";
import { handleCheckout, handleWebhook } from "../src/lib/checkout/handlers.server.ts";
import { handleGiftCheckout } from "../src/lib/checkout/gift.server.ts";
import { getEntitlement } from "../src/lib/checkout/entitlements.server.ts";
import { _resetJsonMemory, _resetKvCollections, _resetMemory } from "../src/lib/kv.server.ts";
import { createMemoryTouchpointStore } from "../src/lib/touchpoints.ts";
import { bookingUrlWithVideo, singleUseBookingUrl } from "../src/lib/checkout/calendly.server.ts";

const SECRET = "whsec_test_dummy";
const on = { CHECKOUT_ENABLED: "true", STRIPE_PRICE_CONSULTING: "price_test_x" } as NodeJS.ProcessEnv;
const wh = { secret: SECRET, constructEvent: (b: string, s: string, k: string) => Stripe.webhooks.constructEvent(b, s, k) };
const sign = (payload: string) => Stripe.webhooks.generateTestHeaderString({ payload, secret: SECRET });

const attr = {
  video_id: "vid_demo-reel",
  utm_source: "youtube",
  utm_medium: "video",
  utm_content: "vid_demo-reel",
  first_touch_at: "2026-01-01T00:00:00.000Z",
  lead_email: "ada@example.com",
  video_id_bad: "nope",
};

test("checkout metadata includes attribution on the session and the payment intent", async () => {
  const created: Stripe.Checkout.SessionCreateParams[] = [];
  const r = await handleCheckout(
    { product: "consulting_1hr" },
    {
      env: on,
      siteUrl: () => "https://example.test",
      attribution: { ...attr, video_id: "NOT_A_VID" },
      createSession: async (params) => {
        created.push(params);
        return { url: "https://checkout.test/s" };
      },
    },
  );
  assert.equal(r.status, 200);
  assert.equal(created[0]?.metadata?.product_key, "consulting_1hr");
  assert.equal(created[0]?.metadata?.video_id, "vid_demo-reel");
  assert.equal(created[0]?.metadata?.utm_source, "youtube");
  assert.equal(created[0]?.metadata?.lead_email, "ada@example.com");
  assert.equal(created[0]?.payment_intent_data?.metadata?.video_id, "vid_demo-reel");
  assert.equal(created[0]?.payment_intent_data?.metadata?.first_touch_at, "2026-01-01T00:00:00.000Z");
  assert.equal(created[0]?.subscription_data, undefined);
  assert.equal("video_id_bad" in (created[0]?.metadata ?? {}), false);
});

test("gift installments put attribution on subscription metadata, not a payment intent", async () => {
  const created: { params: Stripe.Checkout.SessionCreateParams }[] = [];
  const env = {
    STRIPE_CHECKOUT_ENABLED: "true",
    STRIPE_GIFT_INSTALLMENTS_ENABLED: "true",
    STRIPE_PRICE_HEADSTART_INSTALLMENT: "price_headstart_installment_test",
    STRIPE_SECRET_KEY: "sk_test_dummy",
  } as NodeJS.ProcessEnv;
  const r = await handleGiftCheckout(
    { tier: "headstart", path: "direct", plan: "installment" },
    {
      env,
      siteUrl: () => "https://example.test",
      secretKey: () => "sk_test_dummy",
      attribution: attr,
      idempotencyKey: "gift_test_attr",
      createSession: async (params) => {
        created.push({ params });
        return { url: "https://checkout.test/g" };
      },
    },
  );
  assert.equal(r.status, 200);
  assert.equal(created[0]?.params.mode, "subscription");
  assert.equal(created[0]?.params.metadata?.video_id, "vid_demo-reel");
  assert.equal(created[0]?.params.metadata?.gift_tier, "headstart");
  assert.equal(created[0]?.params.subscription_data?.metadata?.video_id, "vid_demo-reel");
  assert.equal(created[0]?.params.subscription_data?.metadata?.utm_medium, "video");
  assert.equal(created[0]?.params.payment_intent_data, undefined);
});

test("paid webhook is idempotent and copies attribution onto the entitlement", async () => {
  _resetMemory();
  _resetJsonMemory();
  _resetKvCollections();
  const prevToken = process.env.GHL_PRIVATE_TOKEN;
  const prevLocation = process.env.GHL_LOCATION_ID;
  delete process.env.GHL_PRIVATE_TOKEN;
  delete process.env.GHL_LOCATION_ID;
  const store = createMemoryTouchpointStore();
  const session = {
    id: "cs_test_attrvideo1",
    payment_status: "paid",
    amount_total: 250000,
    currency: "usd",
    metadata: {
      product_key: "consulting_1hr",
      video_id: "vid_demo-reel",
      utm_source: "youtube",
      utm_medium: "video",
      utm_content: "vid_demo-reel",
      first_touch_at: "2026-01-01T00:00:00.000Z",
      lead_email: "ada@example.com",
    },
    customer_details: { email: "Ada@Example.com" },
  };
  const body = (id: string) => JSON.stringify({
    id,
    object: "event",
    type: "checkout.session.completed",
    data: { object: session },
  });
  try {
    const first = body("evt_attr_1");
    const second = body("evt_attr_2");
    const r1 = await handleWebhook(first, sign(first), { ...wh, touchpoints: store });
    const r2 = await handleWebhook(second, sign(second), { ...wh, touchpoints: store });
    const replay = await handleWebhook(first, sign(first), { ...wh, touchpoints: store });
    assert.equal(r1.status, 200);
    assert.equal(r2.status, 200);
    assert.equal(replay.body.duplicate, true);
    const events = await store.list();
    assert.equal(events.filter((event) => event.kind === "paid").length, 1);
    assert.equal(events[0]?.email, "ada@example.com");
    assert.equal(events[0]?.vid, "vid_demo-reel");
    assert.equal(events[0]?.amount_cents, 250000);
    const saved = await getEntitlement("cs_test_attrvideo1");
    assert.equal(saved?.video_id, "vid_demo-reel");
    assert.equal(saved?.utm_source, "youtube");
    assert.equal(saved?.lead_email, "ada@example.com");
    assert.equal(saved?.first_touch_at, "2026-01-01T00:00:00.000Z");
  } finally {
    if (prevToken === undefined) delete process.env.GHL_PRIVATE_TOKEN;
    else process.env.GHL_PRIVATE_TOKEN = prevToken;
    if (prevLocation === undefined) delete process.env.GHL_LOCATION_ID;
    else process.env.GHL_LOCATION_ID = prevLocation;
  }
});

test("charge.refunded records one refund touch and a duplicate event does not record another", async () => {
  _resetMemory();
  const store = createMemoryTouchpointStore();
  const charge = {
    id: "ch_test_1",
    object: "charge",
    amount_refunded: 5000,
    currency: "usd",
    billing_details: { email: "ada@example.com" },
    metadata: { video_id: "vid_demo-reel" },
    refunds: { data: [{ id: "re_test_1", amount: 5000, created: 1767225600 }] },
  };
  const body = JSON.stringify({ id: "evt_refund_1", object: "event", type: "charge.refunded", data: { object: charge } });
  const r1 = await handleWebhook(body, sign(body), { ...wh, touchpoints: store });
  const r2 = await handleWebhook(body, sign(body), { ...wh, touchpoints: store });
  assert.equal(r1.status, 200);
  assert.equal(r2.body.duplicate, true);
  const events = await store.list();
  assert.equal(events.length, 1);
  assert.equal(events[0]?.kind, "refunded");
  assert.equal(events[0]?.amount_cents, 5000);
  assert.equal(events[0]?.source_ref, "stripe:refund:re_test_1");
});

test("single-use booking urls keep a vid utm_content and drop other query params", () => {
  const kept = singleUseBookingUrl("https://calendly.com/d/abc/call?utm_content=vid_demo-reel&utm_source=evil");
  assert.equal(kept, "https://calendly.com/d/abc/call?utm_content=vid_demo-reel");
  assert.equal(singleUseBookingUrl("https://calendly.com/d/abc/call?utm_content=not-a-vid"), "https://calendly.com/d/abc/call");
  assert.equal(
    bookingUrlWithVideo("https://calendly.com/d/abc/call", "vid_demo-reel"),
    "https://calendly.com/d/abc/call?utm_content=vid_demo-reel",
  );
  assert.equal(bookingUrlWithVideo("https://calendly.com/d/abc/call", "nope"), "https://calendly.com/d/abc/call");
});
