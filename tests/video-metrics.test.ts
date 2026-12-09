import { test } from "node:test";
import assert from "node:assert/strict";
import { aggregateVideoMetrics, formatDays, formatRate, formatRevenue, videoReportView } from "../src/lib/video-metrics.ts";
import { attributionFixtureEnabled, FIXTURE_TOUCHPOINTS, FIXTURE_VIDEOS } from "../src/lib/video-fixtures.ts";
import type { Touchpoint } from "../src/lib/touchpoints.ts";

test("fixture rows count buyers, net revenue, rate, and median days", () => {
  const report = aggregateVideoMetrics(FIXTURE_TOUCHPOINTS, FIXTURE_VIDEOS);
  assert.equal(report.empty, false);
  const demo = report.rows.find((row) => row.vid === "vid_demo-reel");
  const none = report.rows.find((row) => row.vid === null);
  assert.ok(demo);
  assert.ok(none);
  assert.equal(demo?.title, "Demo reel (fixture)");
  assert.equal(demo?.leads, 2);
  assert.equal(demo?.booked, 1);
  assert.equal(demo?.buyers, 1);
  assert.deepEqual(demo?.revenue, [{ currency: "usd", amount_cents: 245000 }]);
  assert.equal(demo?.lead_to_buyer_rate, 0.5);
  assert.equal(demo?.median_days_to_purchase, 10);
  assert.equal(none?.title, "Unattributed");
  assert.equal(none?.leads, 1);
  assert.equal(none?.buyers, 1);
  assert.equal(none?.revenue[0]?.amount_cents, 9900);
  assert.equal(none?.median_days_to_purchase, 4);
  assert.equal(formatRevenue(demo!.revenue), "$2,450.00");
  assert.equal(formatRate(demo?.lead_to_buyer_rate ?? null), "50%");
  assert.equal(formatDays(demo?.median_days_to_purchase ?? null), "10");
  assert.equal(videoReportView({ empty: false }), "ready");
  assert.equal(videoReportView({ empty: true }), "empty");
  assert.equal(videoReportView({ empty: false, error: true }), "error");
});

test("a canceled invitee is not a booked call and an empty log stays empty", () => {
  const invitee = "https://api.calendly.com/scheduled_events/aaa/invitees/ccc";
  const events: Touchpoint[] = [
    {
      id: "1",
      kind: "booked",
      vid: "vid_demo-reel",
      email: "a@b.co",
      at: "2026-01-01T00:00:00.000Z",
      amount_cents: null,
      currency: null,
      source_ref: `calendly:invitee.created:${invitee}`,
      first_touch_at: null,
    },
    {
      id: "2",
      kind: "canceled",
      vid: "vid_demo-reel",
      email: "a@b.co",
      at: "2026-01-02T00:00:00.000Z",
      amount_cents: null,
      currency: null,
      source_ref: `calendly:invitee.canceled:${invitee}`,
      first_touch_at: null,
    },
  ];
  const report = aggregateVideoMetrics(events, FIXTURE_VIDEOS);
  assert.equal(report.rows.find((row) => row.vid === "vid_demo-reel")?.booked, 0);
  assert.equal(aggregateVideoMetrics([], FIXTURE_VIDEOS).empty, true);
  assert.equal(aggregateVideoMetrics([], FIXTURE_VIDEOS).rows.length, 0);
});

test("fixture data is refused on production", () => {
  assert.equal(attributionFixtureEnabled({ ATTRIBUTION_FIXTURE: "1", VERCEL_ENV: "production" }), false);
  assert.equal(attributionFixtureEnabled({ ATTRIBUTION_FIXTURE: "1", VERCEL_ENV: "preview" }), true);
  assert.equal(attributionFixtureEnabled({ ATTRIBUTION_FIXTURE: "1", NODE_ENV: "test" }), true);
  assert.equal(attributionFixtureEnabled({}), false);
});
