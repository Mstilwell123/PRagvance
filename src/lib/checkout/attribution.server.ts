import type Stripe from "stripe";
import { readStripeAttribution, type StripeAttribution } from "../attribution";
import { getTouchpointStore } from "../touchpoints.server";
import type { NewTouchpoint, TouchpointStore } from "../touchpoints";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function mergeCheckoutAttribution(
  params: Stripe.Checkout.SessionCreateParams,
  raw: Record<string, string | undefined> | null | undefined,
): Record<string, string> {
  const read = readStripeAttribution(raw ?? undefined);
  const fields: Record<string, string> = {};
  if (read.video_id) fields.video_id = read.video_id;
  for (const key of ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"] as const) {
    const value = read[key];
    if (value) fields[key] = value;
  }
  if (read.first_touch_at) fields.first_touch_at = read.first_touch_at;
  if (read.lead_email) fields.lead_email = read.lead_email;
  if (Object.keys(fields).length === 0) return fields;
  params.metadata = { ...(params.metadata ?? {}), ...fields };
  if (params.mode === "subscription") {
    params.subscription_data = {
      ...params.subscription_data,
      metadata: { ...(params.subscription_data?.metadata ?? {}), ...fields },
    };
    return fields;
  }
  params.payment_intent_data = {
    ...params.payment_intent_data,
    metadata: { ...(params.payment_intent_data?.metadata ?? {}), ...fields },
  };
  return fields;
}

export function attributionColumns(metadata: Record<string, string | undefined> | null | undefined): StripeAttribution {
  return readStripeAttribution(metadata);
}

function usableEmail(value: string | null | undefined): string | null {
  const email = value?.trim().toLowerCase() ?? "";
  if (!email || email.length > 254 || !EMAIL_RE.test(email)) return null;
  return email;
}

export function paidTouchFromSession(session: Stripe.Checkout.Session): NewTouchpoint | null {
  const attr = readStripeAttribution(session.metadata);
  const email = usableEmail(session.customer_details?.email ?? session.customer_email ?? attr.lead_email);
  if (!email) return null;
  return {
    kind: "paid",
    vid: attr.video_id,
    email,
    at: new Date().toISOString(),
    amount_cents: typeof session.amount_total === "number" && Number.isInteger(session.amount_total) ? session.amount_total : null,
    currency: session.currency ?? null,
    source_ref: `stripe:paid:${session.id}`,
    first_touch_at: attr.first_touch_at,
  };
}

export async function recordPaidTouchpoint(
  session: Stripe.Checkout.Session,
  store: TouchpointStore = getTouchpointStore(),
): Promise<void> {
  const touch = paidTouchFromSession(session);
  if (!touch) return;
  await store.append(touch);
}

type RefundLike = { id?: string; amount?: number; created?: number };

export function refundTouchesFromCharge(charge: Stripe.Charge, nowIso = new Date().toISOString()): NewTouchpoint[] {
  const attr = readStripeAttribution(charge.metadata);
  const email = usableEmail(charge.billing_details?.email ?? charge.receipt_email ?? attr.lead_email);
  if (!email) return [];
  const refunds = (charge.refunds?.data ?? []) as RefundLike[];
  const withIds = refunds.filter((refund) => typeof refund.id === "string" && refund.id.length > 0);
  if (withIds.length > 0) {
    return withIds.map((refund) => ({
      kind: "refunded" as const,
      vid: attr.video_id,
      email,
      at: typeof refund.created === "number" ? new Date(refund.created * 1000).toISOString() : nowIso,
      amount_cents: typeof refund.amount === "number" && Number.isInteger(refund.amount) ? refund.amount : null,
      currency: charge.currency ?? null,
      source_ref: `stripe:refund:${refund.id}`,
      first_touch_at: attr.first_touch_at,
    }));
  }
  return [{
    kind: "refunded",
    vid: attr.video_id,
    email,
    at: nowIso,
    amount_cents: typeof charge.amount_refunded === "number" ? charge.amount_refunded : null,
    currency: charge.currency ?? null,
    source_ref: `stripe:refund:${charge.id}:${charge.amount_refunded ?? 0}`,
    first_touch_at: attr.first_touch_at,
  }];
}

export async function recordRefundTouchpoints(
  charge: Stripe.Charge,
  store: TouchpointStore = getTouchpointStore(),
): Promise<void> {
  for (const touch of refundTouchesFromCharge(charge)) {
    await store.append(touch);
  }
}
