import { test } from "node:test";
import assert from "node:assert/strict";
import {
  ATTR_MAX_AGE_SEC,
  decideAttribution,
  decodeTouch,
  encodeTouch,
  incomingFromSearch,
  isVideoId,
  leadWithAttribution,
  resolveAttribution,
  touchFromVideo,
} from "../src/lib/attribution.ts";
import { validateLead } from "../src/lib/lead.ts";

const NOW = Date.parse("2026-06-01T00:00:00.000Z");
const DAY = 24 * 60 * 60 * 1000;

function landing(query: string, path = "/") {
  return incomingFromSearch(new URLSearchParams(query), path, NOW);
}

test("first touch wins and last touch moves", () => {
  const first = landing("utm_source=youtube&utm_medium=video&utm_content=vid_intro");
  assert.equal(first?.vid, "vid_intro");
  const opened = decideAttribution(null, null, first, NOW);
  assert.equal(opened.setFirst, true);
  assert.equal(opened.first?.vid, "vid_intro");
  const again = decideAttribution(encodeTouch(opened.first!), null, landing("utm_content=vid_later&utm_source=tiktok&utm_medium=video"), NOW + DAY);
  assert.equal(again.setFirst, false);
  assert.equal(again.first?.vid, "vid_intro");
  assert.equal(again.setLast, true);
  assert.equal(again.last?.vid, "vid_later");
  assert.equal(again.first?.first_touch_at, first?.first_touch_at);
});

test("an expired first touch is replaced", () => {
  const first = landing("utm_content=vid_old&utm_medium=video");
  assert.ok(first);
  const aged = { ...first, first_touch_at: new Date(NOW - (ATTR_MAX_AGE_SEC * 1000 + DAY)).toISOString() };
  const next = landing("utm_content=vid_new&utm_medium=video");
  const decision = decideAttribution(encodeTouch(aged), null, next, NOW);
  assert.equal(decision.setFirst, true);
  assert.equal(decision.first?.vid, "vid_new");
  const stillGood = { ...first, first_touch_at: new Date(NOW - 10 * DAY).toISOString() };
  const kept = decideAttribution(encodeTouch(stillGood), null, next, NOW);
  assert.equal(kept.setFirst, false);
  assert.equal(kept.first?.vid, "vid_old");
});

test("bad vids, oversized cookies, and junk are rejected", () => {
  assert.equal(isVideoId("vid_BAD"), false);
  assert.equal(isVideoId(`vid_${"a".repeat(65)}`), false);
  assert.equal(isVideoId("vid_ok"), true);
  const badVid = landing(`utm_content=${"vid_" + "A".repeat(10)}&utm_source=youtube`);
  assert.equal(badVid?.vid, null);
  assert.equal(badVid?.utm_source, "youtube");
  const capped = landing(`utm_source=${"z".repeat(500)}&utm_medium=video`);
  assert.equal(capped?.utm_source?.length, 200);
  assert.equal(decodeTouch("not-a-cookie", NOW), null);
  assert.equal(decodeTouch(encodeTouch({ ...landing("utm_medium=video&utm_content=vid_ok")!, vid: "nope" as "vid_ok" }), NOW), null);
  const huge = encodeTouch(landing("utm_medium=video&utm_content=vid_ok")!).replace(/./g, "a").padEnd(4000, "a");
  assert.equal(decodeTouch(huge, NOW), null);
  assert.equal(touchFromVideo("vid_../etc", "/", NOW), null);
  assert.equal(touchFromVideo("vid_on-site", "/pricing", NOW)?.utm_content, "vid_on-site");
});

test("cookie attribution wins over the URL and a bad vid does not erase utm", () => {
  const touch = landing("utm_source=youtube&utm_medium=video&utm_content=vid_cookie", "/pricing");
  assert.ok(touch);
  const header = `pv_attr=${encodeTouch(touch)}`;
  const body = { utm: { utm_source: "email", utm_content: "vid_url" }, attribution: { vid: "not a vid" } };
  const validated = validateLead({
    name: "Ada",
    email: "ada@example.com",
    offer: "General",
    building: "a bot",
    message: "hi",
    utm: body.utm,
  });
  assert.equal(validated.ok, true);
  if (!validated.ok) return;
  const lead = leadWithAttribution(header, body, validated.lead, NOW);
  assert.equal(lead.attribution?.vid, "vid_cookie");
  assert.equal(lead.utm.utm_source, "youtube");
  assert.equal(lead.utm.utm_content, "vid_cookie");
  const fallback = resolveAttribution(null, { utm: { utm_medium: "video", utm_content: "vid_url" }, attribution: { vid: "VID_NO" } }, NOW);
  assert.equal(fallback?.vid, "vid_url");
});
