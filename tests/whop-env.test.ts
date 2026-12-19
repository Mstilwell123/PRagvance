import { test } from "node:test";
import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import { checkoutProvider, whopConfigured } from "../src/lib/billing/provider.ts";
import { handleWhopCheckout, handleWhopGiftCheckout } from "../src/lib/billing/whop/checkout.server.ts";
import { readWhopApiKey, readWhopWebhookSecret } from "../src/lib/billing/whop/env.ts";
import { receiveWhopWebhook } from "../src/lib/billing/whop/webhook.server.ts";
import type { WhopFetch } from "../src/lib/billing/whop/client.server.ts";
import { _resetJsonMemory, _resetMemory } from "../src/lib/kv.server.ts";

const REF = "44444444-4444-4444-8444-444444444444";

function capture(response: unknown): { fetchImpl: WhopFetch; calls: { headers: Record<string, string> }[] } {
  const calls: { headers: Record<string, string> }[] = [];
  const fetchImpl: WhopFetch = async (_url, init) => {
    calls.push({ headers: init.headers });
    return { ok: true, status: 200, json: async () => response };
  };
  return { fetchImpl, calls };
}

function sign(secret: string, id: string, timestamp: string, body: string): string {
  const mac = createHmac("sha256", Buffer.from(secret, "utf8")).update(`${id}.${timestamp}.${body}`).digest("base64");
  return `v1,${mac}`;
}

test("mixed-case Whop env vars are a fallback and ALL CAPS wins", () => {
  assert.equal(readWhopApiKey({} as NodeJS.ProcessEnv), "");
  assert.equal(readWhopWebhookSecret({} as NodeJS.ProcessEnv), "");
  assert.equal(readWhopApiKey({ Whop_API_KEY: " mixed_key " } as NodeJS.ProcessEnv), "mixed_key");
  assert.equal(readWhopWebhookSecret({ Whop_webhook_secret: " mixed_secret " } as NodeJS.ProcessEnv), "mixed_secret");
  assert.equal(
    readWhopApiKey({ WHOP_API_KEY: "caps_key", Whop_API_KEY: "mixed_key" } as NodeJS.ProcessEnv),
    "caps_key",
  );
  assert.equal(
    readWhopWebhookSecret({ WHOP_WEBHOOK_SECRET: "caps_secret", Whop_webhook_secret: "mixed_secret" } as NodeJS.ProcessEnv),
    "caps_secret",
  );
  assert.equal(readWhopApiKey({ WHOP_API_KEY: "  ", Whop_API_KEY: "mixed_key" } as NodeJS.ProcessEnv), "mixed_key");
});

test("whopConfigured and checkoutProvider accept mixed-case Whop_API_KEY", () => {
  const mixed = {
    Whop_API_KEY: "whop_mixed_key",
    WHOP_ACCOUNT_ID: "biz_test",
    WHOP_ENVIRONMENT: "production",
  } as NodeJS.ProcessEnv;
  assert.equal(whopConfigured(mixed), true);
  assert.equal(checkoutProvider(mixed), "whop");
  assert.equal(checkoutProvider({ ...mixed, CHECKOUT_PROVIDER: "stripe" }), "stripe");

  const capsWin = {
    WHOP_API_KEY: "whop_caps_key",
    Whop_API_KEY: "whop_mixed_key",
    WHOP_ACCOUNT_ID: "biz_test",
    WHOP_ENVIRONMENT: "production",
  } as NodeJS.ProcessEnv;
  assert.equal(whopConfigured(capsWin), true);
  assert.equal(checkoutProvider(capsWin), "whop");
});

test("handleWhopCheckout and handleWhopGiftCheckout use mixed-case Whop_API_KEY", async () => {
  const { fetchImpl, calls } = capture({ id: "ch_mixed", purchase_url: "https://whop.com/checkout/ch_mixed/" });
  const mixedEnv = {
    CHECKOUT_ENABLED: "true",
    STRIPE_CHECKOUT_ENABLED: "true",
    Whop_API_KEY: "whop_mixed_key",
    WHOP_ACCOUNT_ID: "biz_test",
    WHOP_ENVIRONMENT: "production",
  } as NodeJS.ProcessEnv;

  const consult = await handleWhopCheckout(
    { product: "consulting_1hr" },
    { env: mixedEnv, siteUrl: () => "https://pragvance.ai", fetchImpl, checkoutRef: REF },
  );
  assert.equal(consult.status, 200);
  assert.equal(calls[0].headers.Authorization, "Bearer whop_mixed_key");

  const setup = await handleWhopCheckout(
    { product: "done_for_you_setup" },
    { env: mixedEnv, siteUrl: () => "https://pragvance.ai", fetchImpl, checkoutRef: REF },
  );
  assert.equal(setup.status, 200);
  assert.equal(calls[1].headers.Authorization, "Bearer whop_mixed_key");

  const gift = await handleWhopGiftCheckout(
    { tier: "starter", path: "direct", plan: "full" },
    { env: mixedEnv, siteUrl: () => "https://pragvance.ai", fetchImpl, checkoutRef: REF },
  );
  assert.equal(gift.status, 200);
  assert.equal(calls[2].headers.Authorization, "Bearer whop_mixed_key");

  const caps = await handleWhopCheckout(
    { product: "consulting_1hr" },
    {
      env: { ...mixedEnv, WHOP_API_KEY: "whop_caps_key" },
      siteUrl: () => "https://pragvance.ai",
      fetchImpl,
      checkoutRef: REF,
    },
  );
  assert.equal(caps.status, 200);
  assert.equal(calls[3].headers.Authorization, "Bearer whop_caps_key");
});

test("webhook signature verification accepts mixed-case Whop_webhook_secret", async () => {
  _resetMemory();
  _resetJsonMemory();
  const secret = "ws_mixed_secret_value";
  const id = "msg_mixed_secret_1";
  const timestamp = "1786381404";
  const body = JSON.stringify({
    id,
    type: "payment.succeeded",
    timestamp: "2026-12-16T17:00:00.000Z",
    data: {
      id: "pay_mixed_1",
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
  const nowMs = Number(timestamp) * 1000;

  const mixed = await receiveWhopWebhook(body, headers, { Whop_webhook_secret: secret } as NodeJS.ProcessEnv, nowMs);
  assert.equal(mixed.status, 200);
  assert.equal(mixed.body.received, true);

  const capsWin = await receiveWhopWebhook(
    body,
    headers,
    { WHOP_WEBHOOK_SECRET: secret, Whop_webhook_secret: "ws_other_secret" } as NodeJS.ProcessEnv,
    nowMs,
  );
  assert.equal(capsWin.status, 200);
  assert.equal(capsWin.body.duplicate, true);

  const wrongCaps = await receiveWhopWebhook(
    body,
    { ...headers, "webhook-id": "msg_mixed_secret_2" },
    { WHOP_WEBHOOK_SECRET: "ws_other_secret", Whop_webhook_secret: secret } as NodeJS.ProcessEnv,
    nowMs,
  );
  assert.equal(wrongCaps.status, 400);
});
