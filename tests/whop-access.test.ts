import { test } from "node:test";
import assert from "node:assert/strict";
import { hasAccess } from "../src/lib/billing/whop/access.ts";
import { getWhopAccess, hasAccessForUser, upsertWhopAccess } from "../src/lib/billing/access.server.ts";
import { processWhopEvent } from "../src/lib/billing/whop/events.server.ts";
import { recordEntitlement, type Entitlement } from "../src/lib/checkout/entitlements.server.ts";
import { kvGiftOrderStore } from "../src/lib/checkout/gift-orders.server.ts";
import { resolveBooking } from "../src/lib/checkout/booking.server.ts";
import { _resetJsonMemory, _resetKvCollections, _resetMemory } from "../src/lib/kv.server.ts";
import { getTouchpointStore } from "../src/lib/touchpoints.server.ts";

const REF = "whop_22222222-2222-4222-8222-222222222222";

function stripeRow(over: Partial<Entitlement> = {}): Entitlement {
  return {
    checkout_session_id: "cs_test_rail000001",
    product_key: "consulting_1hr",
    customer_email: "buyer@example.com",
    stripe_customer_id: null,
    stripe_subscription_id: null,
    status: "active",
    stripe_event_id: "evt_rail",
    created_at: "2026-12-16T17:00:00.000Z",
    ...over,
  };
}

test("either an active stripe or an active whop entitlement grants access", () => {
  assert.equal(hasAccess({ stripeStatus: "active", whopStatus: null }), true);
  assert.equal(hasAccess({ stripeStatus: null, whopStatus: "active" }), true);
  assert.equal(hasAccess({ stripeStatus: "canceled", whopStatus: "active" }), true);
  assert.equal(hasAccess({ stripeStatus: "active", whopStatus: "suspended" }), true);
  assert.equal(hasAccess({ stripeStatus: "canceled", whopStatus: "canceled" }), false);
  assert.equal(hasAccess({ stripeStatus: null, whopStatus: null }), false);
  assert.equal(hasAccess({ stripeStatus: null, whopStatus: "past_due" }), true);
  assert.equal(hasAccess({ stripeStatus: null, whopStatus: "trialing" }), true);
  assert.equal(hasAccess({ stripeStatus: null, whopStatus: "completed" }), true);
  assert.equal(hasAccess({ stripeStatus: null, whopStatus: "suspended" }), false);
  assert.equal(hasAccess({ stripeStatus: null, whopStatus: "void" }), false);
  assert.equal(hasAccess({ stripeStatus: null, whopStatus: "expired" }), false);
});

test("stored rails accept stripe alone, whop alone, and neither when both are closed", async () => {
  _resetMemory();
  _resetJsonMemory();
  await recordEntitlement(stripeRow());
  assert.equal(await hasAccessForUser("Buyer@Example.com"), true);

  _resetJsonMemory();
  await upsertWhopAccess({
    ids: ["pay_whop_only"],
    status: "active",
    product_key: "training_visit",
    user_keys: ["whop-only@example.com"],
    updated_at: "2026-12-16T17:00:00.000Z",
  });
  assert.equal(await hasAccessForUser("whop-only@example.com"), true);

  _resetJsonMemory();
  await recordEntitlement(stripeRow({ status: "canceled", checkout_session_id: "cs_test_closed0001" }));
  await upsertWhopAccess({
    ids: ["pay_closed"],
    status: "canceled",
    product_key: "consulting_1hr",
    user_keys: ["buyer@example.com"],
    updated_at: "2026-12-16T18:00:00.000Z",
  });
  assert.equal(await hasAccessForUser("buyer@example.com"), false);

  await upsertWhopAccess({
    ids: ["pay_grace"],
    status: "past_due",
    product_key: "done_for_you_support",
    user_keys: ["grace@example.com"],
    updated_at: "2026-12-16T18:00:00.000Z",
  });
  assert.equal(await hasAccessForUser("grace@example.com"), true);
});

test("a whop payment confirms booking and a refund revokes it", async () => {
  _resetMemory();
  _resetJsonMemory();
  const prevWarn = console.warn;
  console.warn = () => {};
  const prevToken = process.env.GHL_PRIVATE_TOKEN;
  const prevLocation = process.env.GHL_LOCATION_ID;
  delete process.env.GHL_PRIVATE_TOKEN;
  delete process.env.GHL_LOCATION_ID;
  try {
    await processWhopEvent({
      id: "msg_pay",
      type: "payment.succeeded",
      timestamp: "2026-12-16T17:00:00.000Z",
      data: {
        id: "pay_book_1",
        customer_email: "buyer@example.com",
        total: { amount: "199.00", currency: "usd" },
        metadata: {
          app: "pragvance",
          user: "buyer@example.com",
          product: "consulting_1hr",
          checkout_ref: "22222222-2222-4222-8222-222222222222",
        },
        updated_at: "2026-12-16T17:00:00.000Z",
      },
    }, {} as NodeJS.ProcessEnv);
    const confirmed = await resolveBooking(REF, {
      retrieve: async () => {
        throw new Error("stripe should not be called");
      },
      issueLink: async () => ({ delivery: "email" }),
    });
    assert.equal(confirmed.state, "confirmed");
    if (confirmed.state === "confirmed") assert.equal(confirmed.productName.includes("Consultation"), true);

    await processWhopEvent({
      id: "msg_refund",
      type: "refund.created",
      timestamp: "2026-12-16T18:00:00.000Z",
      data: { id: "rf_1", payment_id: "pay_book_1", created_at: "2026-12-16T18:00:00.000Z" },
    });
    assert.equal(await hasAccessForUser("buyer@example.com"), false);
    const revoked = await resolveBooking(REF, {
      retrieve: async () => {
        throw new Error("stripe should not be called");
      },
      issueLink: async () => ({ delivery: "email" }),
    });
    assert.equal(revoked.state, "unavailable");

    await processWhopEvent({
      id: "msg_member",
      type: "membership.activated",
      timestamp: "2026-12-16T17:05:00.000Z",
      data: {
        id: "mem_support_1",
        status: "active",
        manage_url: "https://whop.com/billing/manage/mber_support",
        variant_id: "plan_MnbX4C3bV651s",
        user_id: "user_support",
        updated_at: "2026-12-16T17:05:00.000Z",
      },
    }, {} as NodeJS.ProcessEnv);
    assert.equal(await hasAccessForUser("user_support"), true);

    await processWhopEvent({
      id: "msg_dispute",
      type: "dispute.created",
      timestamp: "2026-12-16T19:00:00.000Z",
      data: {
        id: "dspt_1",
        payment: { id: "pay_book_1" },
        created_at: "2026-12-16T19:00:00.000Z",
      },
    }, {} as NodeJS.ProcessEnv);
    assert.equal((await getWhopAccess("pay_book_1"))?.status, "suspended");
    assert.equal(await hasAccessForUser("buyer@example.com"), false);

    await processWhopEvent({
      id: "msg_cancel",
      type: "membership.updated",
      timestamp: "2026-12-16T19:05:00.000Z",
      data: {
        id: "mem_support_1",
        status: "canceled",
        updated_at: "2026-12-16T19:05:00.000Z",
      },
    }, {} as NodeJS.ProcessEnv);
    assert.equal(await hasAccessForUser("user_support"), false);
  } finally {
    console.warn = prevWarn;
    if (prevToken === undefined) delete process.env.GHL_PRIVATE_TOKEN;
    else process.env.GHL_PRIVATE_TOKEN = prevToken;
    if (prevLocation === undefined) delete process.env.GHL_LOCATION_ID;
    else process.env.GHL_LOCATION_ID = prevLocation;
  }
});

test("gift installments update one order and paid sales land in the touchpoint log", async () => {
  _resetMemory();
  _resetJsonMemory();
  _resetKvCollections();
  const prevInfo = console.info;
  console.info = () => {};
  const ref = "44444444-4444-4444-8444-444444444444";
  const metadata = {
    app: "pragvance",
    user: "gift@example.com",
    product: "gift_headstart_installment",
    kind: "education_gift",
    gift_tier: "headstart",
    gift_path: "direct",
    gift_plan: "installment",
    checkout_ref: ref,
    video_id: "vid_demo",
  };
  try {
    for (const paymentId of ["pay_gift_1", "pay_gift_2"]) {
      await processWhopEvent({
        id: `msg_${paymentId}`,
        type: "payment.succeeded",
        timestamp: "2026-12-16T17:00:00.000Z",
        data: {
          id: paymentId,
          customer_email: "gift@example.com",
          membership_id: "mem_gift_1",
          total: { amount: "1000.00", currency: "usd" },
          metadata,
          updated_at: "2026-12-16T17:00:00.000Z",
        },
      }, {} as NodeJS.ProcessEnv);
    }
    const order = await kvGiftOrderStore.get(`whop_${ref}`);
    assert.equal(order?.plan, "installment");
    assert.equal(order?.installment_paid_count, 2);
    assert.deepEqual(order?.counted_invoice_ids, ["pay_gift_1", "pay_gift_2"]);
    const touches = await getTouchpointStore().list();
    const paid = touches.filter((touch) => touch.kind === "paid" && touch.email === "gift@example.com");
    assert.deepEqual(paid.map((touch) => touch.source_ref), ["whop:paid:pay_gift_1", "whop:paid:pay_gift_2"]);
    assert.equal(paid[0]?.vid, "vid_demo");
    assert.equal(paid[0]?.amount_cents, 100000);
  } finally {
    console.info = prevInfo;
  }
});
