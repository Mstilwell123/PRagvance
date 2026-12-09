import { test } from "node:test";
import assert from "node:assert/strict";
import { createMemoryTouchpointStore } from "../src/lib/touchpoints.ts";
import { createKvTouchpointStore } from "../src/lib/touchpoints.server.ts";
import { _resetKvCollections } from "../src/lib/kv.server.ts";

const base = {
  kind: "lead" as const,
  vid: "vid_demo-reel",
  email: "Ada@Example.com",
  at: "2026-01-02T00:00:00.000Z",
  amount_cents: null,
  currency: null,
  source_ref: "lead:contact:ada",
  first_touch_at: "2026-01-01T00:00:00.000Z",
};

test("memory store appends once per source_ref and finds the earliest lead", async () => {
  const store = createMemoryTouchpointStore();
  const first = await store.append(base);
  const again = await store.append({ ...base, id: "other", at: "2026-02-01T00:00:00.000Z" });
  assert.equal(first.recorded, true);
  assert.equal(again.recorded, false);
  await store.append({ ...base, source_ref: "lead:later", at: "2026-03-01T00:00:00.000Z", email: "ada@example.com" });
  await store.append({
    ...base,
    kind: "paid",
    source_ref: "stripe:paid:cs_test_1",
    at: "2026-01-11T00:00:00.000Z",
    amount_cents: 100,
    currency: "USD",
  });
  const events = await store.list();
  assert.equal(events.length, 3);
  assert.equal(events[0]?.email, "ada@example.com");
  assert.equal(events[2]?.currency, "usd");
  const earliest = await store.earliestLead("ADA@example.com");
  assert.equal(earliest?.source_ref, "lead:contact:ada");
  assert.equal(earliest?.at, "2026-01-02T00:00:00.000Z");
  await assert.rejects(() => store.append({ ...base, source_ref: "x", email: "not-an-email" }), /email/);
  assert.equal((await store.append({ ...base, source_ref: "bad-vid", vid: "NOPE" })).event.vid, null);
});

test("kv-backed store dedupes in the existing memory backend", async () => {
  _resetKvCollections();
  const store = createKvTouchpointStore();
  const first = await store.append({ ...base, source_ref: "kv:1" });
  const second = await store.append({ ...base, source_ref: "kv:1", at: "2026-04-01T00:00:00.000Z" });
  assert.equal(first.recorded, true);
  assert.equal(second.recorded, false);
  const events = await store.list();
  assert.equal(events.length, 1);
  assert.equal(events[0]?.source_ref, "kv:1");
  assert.equal((await store.earliestLead("ada@example.com"))?.source_ref, "kv:1");
});
