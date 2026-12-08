import type { Touchpoint } from "./touchpoints";
import type { VideoCatalogItem } from "./video-metrics";

/**
 * Sample rows for tests and preview screenshots.
 * Shown only when attributionFixtureEnabled() is true, and never on production.
 */
export const FIXTURE_VIDEOS: readonly VideoCatalogItem[] = [
  { id: "vid_demo-reel", title: "Demo reel (fixture)", platform: "youtube" },
];

const ADA = "ada@example.com";
const CAM = "cam@example.com";
const BEAU = "beau@example.com";
const INVITEE = "https://api.calendly.com/scheduled_events/aaa/invitees/bbb";

export const FIXTURE_TOUCHPOINTS: readonly Touchpoint[] = [
  {
    id: "fx-lead-ada",
    kind: "lead",
    vid: "vid_demo-reel",
    email: ADA,
    at: "2026-01-02T00:00:00.000Z",
    amount_cents: null,
    currency: null,
    source_ref: "fx:lead:ada",
    first_touch_at: "2026-01-01T00:00:00.000Z",
  },
  {
    id: "fx-book-ada",
    kind: "booked",
    vid: "vid_demo-reel",
    email: ADA,
    at: "2026-01-03T00:00:00.000Z",
    amount_cents: null,
    currency: null,
    source_ref: `calendly:invitee.created:${INVITEE}`,
    first_touch_at: "2026-01-01T00:00:00.000Z",
  },
  {
    id: "fx-paid-ada",
    kind: "paid",
    vid: "vid_demo-reel",
    email: ADA,
    at: "2026-01-11T00:00:00.000Z",
    amount_cents: 250000,
    currency: "usd",
    source_ref: "fx:paid:ada",
    first_touch_at: "2026-01-01T00:00:00.000Z",
  },
  {
    id: "fx-refund-ada",
    kind: "refunded",
    vid: "vid_demo-reel",
    email: ADA,
    at: "2026-01-12T00:00:00.000Z",
    amount_cents: 5000,
    currency: "usd",
    source_ref: "fx:refund:ada",
    first_touch_at: null,
  },
  {
    id: "fx-lead-cam",
    kind: "lead",
    vid: "vid_demo-reel",
    email: CAM,
    at: "2026-01-04T00:00:00.000Z",
    amount_cents: null,
    currency: null,
    source_ref: "fx:lead:cam",
    first_touch_at: "2026-01-04T00:00:00.000Z",
  },
  {
    id: "fx-lead-beau",
    kind: "lead",
    vid: null,
    email: BEAU,
    at: "2026-02-01T00:00:00.000Z",
    amount_cents: null,
    currency: null,
    source_ref: "fx:lead:beau",
    first_touch_at: "2026-02-01T00:00:00.000Z",
  },
  {
    id: "fx-paid-beau",
    kind: "paid",
    vid: null,
    email: BEAU,
    at: "2026-02-05T00:00:00.000Z",
    amount_cents: 9900,
    currency: "usd",
    source_ref: "fx:paid:beau",
    first_touch_at: "2026-02-01T00:00:00.000Z",
  },
];

/** Fixture metrics are labeled and refused on a production deploy. */
export function attributionFixtureEnabled(env: NodeJS.ProcessEnv = process.env): boolean {
  if (env.ATTRIBUTION_FIXTURE !== "1") return false;
  if (env.VERCEL_ENV === "production") return false;
  if (env.VERCEL_ENV === "preview") return true;
  if (env.NODE_ENV === "test") return true;
  if (env.PLAYWRIGHT === "1") return true;
  return false;
}
