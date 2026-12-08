import { createHmac, timingSafeEqual } from "node:crypto";
import { isVideoId } from "./attribution";
import { videoIdForBookingEmail } from "./checkout/booking-link.server";
import { getTouchpointStore } from "./touchpoints.server";
import type { TouchpointStore } from "./touchpoints";

const TOLERANCE_MS = 3 * 60 * 1000;
const INVITEE_URI = /^https:\/\/api\.calendly\.com\/scheduled_events\/[A-Za-z0-9-]+\/invitees\/[A-Za-z0-9-]+$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function verifyCalendlySignature(
  rawBody: string,
  header: string | null,
  secret: string,
  nowMs: number,
): boolean {
  if (!header || !secret) return false;
  let t = "";
  let v1 = "";
  for (const part of header.split(",")) {
    const eq = part.indexOf("=");
    if (eq === -1) continue;
    const key = part.slice(0, eq).trim();
    const value = part.slice(eq + 1).trim();
    if (key === "t") t = value;
    if (key === "v1") v1 = value;
  }
  if (!/^\d{1,20}$/.test(t) || !/^[a-f0-9]{64}$/i.test(v1)) return false;
  const ts = Number(t) * 1000;
  if (!Number.isFinite(ts) || Math.abs(nowMs - ts) > TOLERANCE_MS) return false;
  const expected = createHmac("sha256", secret).update(`${t}.${rawBody}`).digest("hex");
  const a = Buffer.from(expected, "hex");
  const b = Buffer.from(v1, "hex");
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

type InviteePayload = {
  event: "invitee.created" | "invitee.canceled";
  uri: string;
  email: string;
  utmContent: unknown;
};

function readInvitee(raw: unknown): InviteePayload | null {
  if (!raw || typeof raw !== "object") return null;
  const body = raw as Record<string, unknown>;
  const event = body.event;
  if (event !== "invitee.created" && event !== "invitee.canceled") return null;
  const payload = body.payload;
  if (!payload || typeof payload !== "object") return null;
  const row = payload as Record<string, unknown>;
  const uri = row.uri;
  const email = typeof row.email === "string" ? row.email.trim().toLowerCase() : "";
  if (typeof uri !== "string" || !INVITEE_URI.test(uri)) return null;
  if (!email || email.length > 254 || !EMAIL_RE.test(email)) return null;
  const tracking = row.tracking && typeof row.tracking === "object" ? (row.tracking as Record<string, unknown>) : null;
  return { event, uri, email, utmContent: tracking?.utm_content };
}

export async function attributeCalendlyInvitee(input: {
  trackingUtmContent: unknown;
  email: string;
  store: TouchpointStore;
  bookingVid?: (email: string) => Promise<string | null>;
}): Promise<string | null> {
  if (isVideoId(input.trackingUtmContent)) return input.trackingUtmContent;
  const lead = await input.store.earliestLead(input.email);
  if (lead?.vid && isVideoId(lead.vid)) return lead.vid;
  const fromBooking = await (input.bookingVid ?? videoIdForBookingEmail)(input.email);
  return fromBooking && isVideoId(fromBooking) ? fromBooking : null;
}

export type CalendlyWebhookDeps = {
  secret: string | undefined;
  now?: number;
  store?: TouchpointStore;
  bookingVid?: (email: string) => Promise<string | null>;
};

export async function handleCalendlyWebhook(
  rawBody: string,
  signature: string | null,
  deps: CalendlyWebhookDeps,
): Promise<{ status: number; body: Record<string, unknown> }> {
  const secret = deps.secret?.trim() ?? "";
  if (!secret) return { status: 503, body: { error: "Webhook not configured" } };
  const now = deps.now ?? Date.now();
  if (!verifyCalendlySignature(rawBody, signature, secret, now)) {
    return { status: 401, body: { error: "Invalid signature" } };
  }
  let parsed: unknown;
  try {
    parsed = JSON.parse(rawBody);
  } catch {
    return { status: 400, body: { error: "Invalid JSON" } };
  }
  const eventName = parsed && typeof parsed === "object" ? (parsed as { event?: unknown }).event : null;
  if (eventName !== "invitee.created" && eventName !== "invitee.canceled") {
    return { status: 200, body: { received: true, ignored: true } };
  }
  const invitee = readInvitee(parsed);
  if (!invitee) return { status: 400, body: { error: "Invalid payload" } };
  const store = deps.store ?? getTouchpointStore();
  const vid = await attributeCalendlyInvitee({
    trackingUtmContent: invitee.utmContent,
    email: invitee.email,
    store,
    bookingVid: deps.bookingVid,
  });
  const result = await store.append({
    kind: invitee.event === "invitee.created" ? "booked" : "canceled",
    vid,
    email: invitee.email,
    at: new Date(now).toISOString(),
    amount_cents: null,
    currency: null,
    source_ref: `calendly:${invitee.event}:${invitee.uri}`,
    first_touch_at: null,
  });
  return { status: 200, body: { received: true, ...(result.recorded ? {} : { duplicate: true }) } };
}
