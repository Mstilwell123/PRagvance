import { test } from "node:test";
import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import { handleCalendlyWebhook } from "../src/lib/calendly-webhook.server.ts";
import { createMemoryTouchpointStore, type TouchpointStore } from "../src/lib/touchpoints.ts";
import { _resetJsonMemory, setJson } from "../src/lib/kv.server.ts";
import { bookingEmailKey } from "../src/lib/checkout/booking-link.server.ts";

const SECRET = "calendly-test-signing-key";
const NOW = Date.parse("2026-06-01T12:00:00.000Z");
const URI = "https://api.calendly.com/scheduled_events/evt123/invitees/inv123";

function sign(body: string, secret = SECRET, seconds = Math.floor(NOW / 1000)) {
  const v1 = createHmac("sha256", secret).update(`${seconds}.${body}`).digest("hex");
  return `t=${seconds},v1=${v1}`;
}

function payload(over: Record<string, unknown> = {}) {
  return JSON.stringify({
    event: "invitee.created",
    payload: {
      uri: URI,
      email: "Ada@Example.com",
      tracking: { utm_content: "vid_from-link" },
      ...over,
    },
  });
}

test("a valid Calendly signature is accepted and a bad one is 401", async () => {
  const store = createMemoryTouchpointStore();
  const body = payload();
  const ok = await handleCalendlyWebhook(body, sign(body), { secret: SECRET, now: NOW, store });
  assert.equal(ok.status, 200);
  assert.equal(ok.body.duplicate, undefined);
  const events = await store.list();
  assert.equal(events.length, 1);
  assert.equal(events[0]?.kind, "booked");
  assert.equal(events[0]?.vid, "vid_from-link");
  assert.equal(events[0]?.email, "ada@example.com");

  const bad = await handleCalendlyWebhook(body, sign(body, "other-secret"), { secret: SECRET, now: NOW, store });
  assert.equal(bad.status, 401);
  const missing = await handleCalendlyWebhook(body, null, { secret: SECRET, now: NOW, store });
  assert.equal(missing.status, 401);
});

test("a replay outside three minutes is rejected and a duplicate invitee is idempotent", async () => {
  const store = createMemoryTouchpointStore();
  const body = payload();
  const stale = Math.floor(NOW / 1000) - 181;
  const replay = await handleCalendlyWebhook(body, sign(body, SECRET, stale), { secret: SECRET, now: NOW, store });
  assert.equal(replay.status, 401);
  assert.equal((await store.list()).length, 0);

  const header = sign(body);
  const first = await handleCalendlyWebhook(body, header, { secret: SECRET, now: NOW, store });
  const second = await handleCalendlyWebhook(body, header, { secret: SECRET, now: NOW, store });
  assert.equal(first.status, 200);
  assert.equal(second.status, 200);
  assert.equal(second.body.duplicate, true);
  assert.equal((await store.list()).length, 1);

  const canceled = JSON.stringify({
    event: "invitee.canceled",
    payload: { uri: URI, email: "ada@example.com", tracking: {} },
  });
  const cancel = await handleCalendlyWebhook(canceled, sign(canceled), { secret: SECRET, now: NOW, store });
  assert.equal(cancel.status, 200);
  const kinds = (await store.list()).map((event) => event.kind).sort();
  assert.deepEqual(kinds, ["booked", "canceled"]);
});

test("attribution falls back from tracking to the earliest lead, then the booking-link record", async () => {
  const email = "buyer@example.com";
  const leadStore = (): TouchpointStore => {
    const store = createMemoryTouchpointStore();
    return store;
  };

  const tracking = leadStore();
  await tracking.append({
    kind: "lead",
    vid: "vid_from-lead",
    email,
    at: "2026-01-01T00:00:00.000Z",
    amount_cents: null,
    currency: null,
    source_ref: "lead:1",
    first_touch_at: "2026-01-01T00:00:00.000Z",
  });
  const tracked = payload();
  const fromTracking = await handleCalendlyWebhook(tracked, sign(tracked), {
    secret: SECRET,
    now: NOW,
    store: tracking,
    bookingVid: async () => "vid_from-book",
  });
  assert.equal(fromTracking.status, 200);
  assert.equal((await tracking.list()).find((event) => event.kind === "booked")?.vid, "vid_from-link");

  const leadOnly = createMemoryTouchpointStore();
  await leadOnly.append({
    kind: "lead",
    vid: "vid_from-lead",
    email,
    at: "2026-01-01T00:00:00.000Z",
    amount_cents: null,
    currency: null,
    source_ref: "lead:1",
    first_touch_at: "2026-01-01T00:00:00.000Z",
  });
  const noTracking = JSON.stringify({
    event: "invitee.created",
    payload: { uri: URI, email, tracking: { utm_content: null } },
  });
  await handleCalendlyWebhook(noTracking, sign(noTracking), {
    secret: SECRET,
    now: NOW,
    store: leadOnly,
    bookingVid: async () => "vid_from-book",
  });
  assert.equal((await leadOnly.list()).find((event) => event.kind === "booked")?.vid, "vid_from-lead");

  _resetJsonMemory();
  const sessionId = "cs_test_booking1";
  await setJson(bookingEmailKey(email), { sessionId });
  await setJson(`booking-link:${sessionId}`, {
    bookingUrl: "https://calendly.com/d/abc/call?utm_content=vid_from-book",
    videoId: "vid_from-book",
    at: "2026-01-01T00:00:00.000Z",
  });
  const empty = createMemoryTouchpointStore();
  await handleCalendlyWebhook(noTracking, sign(noTracking), { secret: SECRET, now: NOW, store: empty });
  assert.equal((await empty.list()).find((event) => event.kind === "booked")?.vid, "vid_from-book");
});
