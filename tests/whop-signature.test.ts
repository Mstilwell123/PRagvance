import { createHmac } from "node:crypto";
import { test } from "node:test";
import assert from "node:assert/strict";
import { verifyWhopWebhook } from "../src/lib/billing/whop/signature.ts";
import { receiveWhopWebhook } from "../src/lib/billing/whop/webhook.server.ts";
import { getWhopAccess, hasAccessForUser } from "../src/lib/billing/access.server.ts";
import { _resetJsonMemory, _resetMemory } from "../src/lib/kv.server.ts";

const DOCS_SECRET = "ws_0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef";
const DOCS_ID = "msg_bQPHmO2eBnHYtWWuxAN9K3Xd";
const DOCS_TS = "1786381404";
const DOCS_BODY = '{"id":"msg_bQPHmO2eBnHYtWWuxAN9K3Xd","type":"payment.succeeded","api_version":"v1"}';
const DOCS_SIG = "v1,046B11XXOpx7zrQSTM+XYW8FwYZ+NqHCuvMDAF5Wr/A=";

function sign(secret: string, id: string, timestamp: string, body: string): string {
  const mac = createHmac("sha256", Buffer.from(secret, "utf8")).update(`${id}.${timestamp}.${body}`).digest("base64");
  return `v1,${mac}`;
}

test("official Whop signature vector verifies at its timestamp", () => {
  const nowMs = Number(DOCS_TS) * 1000;
  const verified = verifyWhopWebhook(DOCS_BODY, {
    "webhook-id": DOCS_ID,
    "webhook-timestamp": DOCS_TS,
    "webhook-signature": DOCS_SIG,
  }, DOCS_SECRET, nowMs);
  assert.equal(verified.ok, true);
  if (!verified.ok) return;
  assert.equal(verified.value.webhookId, DOCS_ID);
  assert.equal(verified.value.event.type, "payment.succeeded");
});

test("tampered body and wrong secret are rejected", () => {
  const nowMs = Number(DOCS_TS) * 1000;
  const headers = {
    "webhook-id": DOCS_ID,
    "webhook-timestamp": DOCS_TS,
    "webhook-signature": DOCS_SIG,
  };
  const tampered = verifyWhopWebhook(`${DOCS_BODY} `, headers, DOCS_SECRET, nowMs);
  assert.equal(tampered.ok, false);
  if (!tampered.ok) assert.equal(tampered.error, "Invalid signature");

  const wrongKey = verifyWhopWebhook(DOCS_BODY, headers, `${DOCS_SECRET}nope`, nowMs);
  assert.equal(wrongKey.ok, false);

  const missing = verifyWhopWebhook(DOCS_BODY, { "webhook-id": DOCS_ID, "webhook-timestamp": DOCS_TS, "webhook-signature": "" }, DOCS_SECRET, nowMs);
  assert.equal(missing.ok, false);
  if (!missing.ok) assert.equal(missing.error, "Missing signature");
});

test("stale and future timestamps are rejected", () => {
  const headers = {
    "webhook-id": DOCS_ID,
    "webhook-timestamp": DOCS_TS,
    "webhook-signature": DOCS_SIG,
  };
  const late = verifyWhopWebhook(DOCS_BODY, headers, DOCS_SECRET, (Number(DOCS_TS) + 301) * 1000);
  assert.equal(late.ok, false);
  if (!late.ok) assert.equal(late.error, "Stale webhook");

  const early = verifyWhopWebhook(DOCS_BODY, headers, DOCS_SECRET, (Number(DOCS_TS) - 301) * 1000);
  assert.equal(early.ok, false);
  if (!early.ok) assert.equal(early.error, "Stale webhook");

  const edge = verifyWhopWebhook(DOCS_BODY, headers, DOCS_SECRET, (Number(DOCS_TS) + 300) * 1000);
  assert.equal(edge.ok, true);
});

test("duplicate webhook-id is acknowledged once and grants access once", async () => {
  _resetMemory();
  _resetJsonMemory();
  const prevWarn = console.warn;
  console.warn = () => {};
  const prevToken = process.env.GHL_PRIVATE_TOKEN;
  const prevLocation = process.env.GHL_LOCATION_ID;
  delete process.env.GHL_PRIVATE_TOKEN;
  delete process.env.GHL_LOCATION_ID;
  try {
    const secret = "ws_test_secret_value";
    const id = "msg_duplicate_1";
    const timestamp = "1786381404";
    const ref = "11111111-1111-4111-8111-111111111111";
    const body = JSON.stringify({
      id,
      type: "payment.succeeded",
      timestamp: "2026-12-16T17:00:00.000Z",
      data: {
        id: "pay_test_duplicate",
        customer_email: "buyer@example.com",
        total: { amount: "199.00", currency: "usd" },
        metadata: { app: "pragvance", user: "buyer@example.com", product: "consulting_1hr", checkout_ref: ref },
        updated_at: "2026-12-16T17:00:00.000Z",
      },
    });
    const headers = {
      "webhook-id": id,
      "webhook-timestamp": timestamp,
      "webhook-signature": sign(secret, id, timestamp, body),
    };
    const env = { WHOP_WEBHOOK_SECRET: secret } as NodeJS.ProcessEnv;
    const nowMs = Number(timestamp) * 1000;
    const first = await receiveWhopWebhook(body, headers, env, nowMs);
    assert.equal(first.status, 200);
    assert.equal(first.body.duplicate, undefined);
    assert.equal(typeof first.after, "function");
    await first.after?.();

    const second = await receiveWhopWebhook(body, headers, env, nowMs);
    assert.equal(second.status, 200);
    assert.equal(second.body.duplicate, true);
    assert.equal(second.after, undefined);

    const access = await getWhopAccess(`whop_${ref}`);
    assert.equal(access?.status, "active");
    assert.equal(access?.product_key, "consulting_1hr");
    assert.equal(access?.amount_total, 19900);
    assert.equal(await hasAccessForUser("buyer@example.com"), true);
  } finally {
    console.warn = prevWarn;
    if (prevToken === undefined) delete process.env.GHL_PRIVATE_TOKEN;
    else process.env.GHL_PRIVATE_TOKEN = prevToken;
    if (prevLocation === undefined) delete process.env.GHL_LOCATION_ID;
    else process.env.GHL_LOCATION_ID = prevLocation;
  }
});

test("a failed fulfillment releases the claim so the same webhook can be resent", async () => {
  _resetMemory();
  _resetJsonMemory();
  const prevFetch = globalThis.fetch;
  const prevToken = process.env.GHL_PRIVATE_TOKEN;
  const prevLocation = process.env.GHL_LOCATION_ID;
  process.env.GHL_PRIVATE_TOKEN = "pit-test";
  process.env.GHL_LOCATION_ID = "loc_test";
  globalThis.fetch = async () => {
    throw new Error("ghl down");
  };
  try {
    const secret = "ws_test_secret_value";
    const id = "msg_retry_1";
    const timestamp = "1786381404";
    const body = JSON.stringify({
      id,
      type: "payment.succeeded",
      timestamp: "2026-12-16T17:00:00.000Z",
      data: {
        id: "pay_retry_1",
        customer_email: "buyer@example.com",
        total: { amount: "199.00", currency: "usd" },
        metadata: { app: "pragvance", user: "buyer@example.com", product: "consulting_1hr" },
        updated_at: "2026-12-16T17:00:00.000Z",
      },
    });
    const headers = {
      "webhook-id": id,
      "webhook-timestamp": timestamp,
      "webhook-signature": sign(secret, id, timestamp, body),
    };
    const env = { WHOP_WEBHOOK_SECRET: secret } as NodeJS.ProcessEnv;
    const nowMs = Number(timestamp) * 1000;
    const first = await receiveWhopWebhook(body, headers, env, nowMs);
    await first.after?.();
    const second = await receiveWhopWebhook(body, headers, env, nowMs);
    assert.equal(second.body.duplicate, undefined);
    assert.equal(typeof second.after, "function");
  } finally {
    globalThis.fetch = prevFetch;
    if (prevToken === undefined) delete process.env.GHL_PRIVATE_TOKEN;
    else process.env.GHL_PRIVATE_TOKEN = prevToken;
    if (prevLocation === undefined) delete process.env.GHL_LOCATION_ID;
    else process.env.GHL_LOCATION_ID = prevLocation;
  }
});
