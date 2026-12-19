import { isVideoId, readStripeAttribution } from "@/lib/attribution";
import { getWhopAccess, upsertWhopAccess, type WhopAccessPatch } from "@/lib/billing/access.server";
import { planKeyForPlanId } from "@/lib/billing/whop/plans";
import { isWhopPlanKey, type WhopPlanKey } from "@/lib/billing/whop/catalog";
import type { WhopEvent } from "@/lib/billing/whop/signature";
import { getOrCreateBookingLink } from "@/lib/checkout/booking-link.server";
import { isBookingProduct, isProductKey } from "@/lib/checkout/products";
import { addCountedInvoice, giftOrderFromSession, kvGiftOrderStore } from "@/lib/checkout/gift-orders.server";
import { notifyGiftFulfillment } from "@/lib/checkout/gift-notify.server";
import {
  createOrGetKitOrder,
  kitPaymentRevoked,
  kitSlugsFromMetadata,
  revokeKitOrderByPaymentId,
} from "@/lib/checkout/kit-orders.server";
import { notifyKitFulfillment } from "@/lib/checkout/kit-notify.server";
import { SITE } from "@/lib/site";
import { syncPaidCheckoutToCrm } from "@/lib/crm.server";
import { getTouchpointStore } from "@/lib/touchpoints.server";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function asRecord(value: unknown): Record<string, unknown> | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  return value as Record<string, unknown>;
}

function text(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return trimmed || null;
}

function metadataOf(data: Record<string, unknown>): Record<string, string> {
  const metadata = asRecord(data.metadata);
  if (!metadata) return {};
  const out: Record<string, string> = {};
  for (const [key, value] of Object.entries(metadata)) {
    if (typeof value === "string") out[key] = value;
  }
  return out;
}

function productOf(data: Record<string, unknown>, metadata: Record<string, string>): WhopPlanKey | null {
  if (isWhopPlanKey(metadata.product)) return metadata.product;
  return planKeyForPlanId(text(data.variant_id) ?? text(data.plan_id));
}

function userKeysOf(data: Record<string, unknown>, metadata: Record<string, string>): string[] {
  const user = asRecord(data.user);
  return [metadata.user, text(data.customer_email), text(data.user_id), text(user?.id), metadata.lead_email].filter(
    (value): value is string => !!value,
  );
}

function decimalToCents(amount: string): number | null {
  const match = /^(-)?(\d+)(?:\.(\d{1,2}))?$/.exec(amount.trim());
  if (!match) return null;
  const sign = match[1] ? -1 : 1;
  const whole = Number(match[2]);
  const fraction = Number((match[3] ?? "").padEnd(2, "0"));
  if (!Number.isFinite(whole) || !Number.isFinite(fraction)) return null;
  return sign * (whole * 100 + fraction);
}

function moneyOf(data: Record<string, unknown>): { amount: number | null; currency: string | null } {
  for (const key of ["total", "amount_charged", "subtotal"] as const) {
    const money = asRecord(data[key]);
    const amount = text(money?.amount);
    const currency = text(money?.currency) ?? text(data.currency);
    if (amount) return { amount: decimalToCents(amount), currency };
  }
  return { currency: text(data.currency), amount: null };
}

function whenOf(event: WhopEvent, data: Record<string, unknown>): string {
  return text(data.updated_at) ?? text(data.created_at) ?? text(data.paid_at) ?? event.timestamp ?? new Date().toISOString();
}

function checkoutRef(metadata: Record<string, string>): string | null {
  const ref = metadata.checkout_ref?.trim() ?? "";
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(ref) ? ref : null;
}

function idsFor(data: Record<string, unknown>, metadata: Record<string, string>): string[] {
  const ids: string[] = [];
  const ref = checkoutRef(metadata);
  if (ref) ids.push(`whop_${ref}`);
  const paymentId = text(data.id)?.startsWith("pay_") ? text(data.id) : text(data.payment_id);
  if (paymentId) ids.push(paymentId);
  const membershipId = text(data.membership_id) ?? (text(data.id)?.startsWith("mem_") ? text(data.id) : null);
  if (membershipId) ids.push(membershipId);
  return ids;
}

async function writeAccess(patch: WhopAccessPatch): Promise<void> {
  await upsertWhopAccess(patch);
}

function paymentIdOf(data: Record<string, unknown>): string | null {
  const direct = text(data.payment_id);
  if (direct) return direct;
  const nested = asRecord(data.payment);
  return text(nested?.id);
}

export async function processWhopEvent(event: WhopEvent, env: NodeJS.ProcessEnv = process.env): Promise<void> {
  const data = event.data ?? {};
  switch (event.type) {
    case "payment.succeeded":
      await onPayment(data, event, "active", env);
      return;
    case "payment.failed":
      await onPayment(data, event, "past_due", env);
      return;
    case "membership.activated":
      await onMembership(data, event, "active");
      return;
    case "membership.updated":
      await onMembership(data, event, text(data.status) ?? "active");
      return;
    case "invoice.paid":
      await onInvoice(data, event, "active", env);
      return;
    case "invoice.past_due":
      await onInvoice(data, event, "past_due", env);
      return;
    case "invoice.voided":
      await onInvoice(data, event, "void", env);
      return;
    case "refund.created":
      await onTerminal(paymentIdOf(data), event, "canceled");
      return;
    case "dispute.created":
      await onTerminal(paymentIdOf(data), event, "suspended");
      return;
    default:
      return;
  }
}

async function onPayment(
  data: Record<string, unknown>,
  event: WhopEvent,
  status: "active" | "past_due",
  env: NodeJS.ProcessEnv,
): Promise<void> {
  const metadata = metadataOf(data);
  const product = productOf(data, metadata);
  if (!product) return;
  const money = moneyOf(data);
  const email = text(data.customer_email);
  const ref = checkoutRef(metadata);
  await writeAccess({
    ids: idsFor(data, metadata),
    status,
    product_key: product,
    user_keys: userKeysOf(data, metadata),
    customer_email: email,
    membership_id: text(data.membership_id),
    payment_id: text(data.id),
    amount_total: money.amount,
    currency: money.currency,
    video_id: isVideoId(metadata.video_id) ? metadata.video_id : null,
    updated_at: whenOf(event, data),
  });
  if (status !== "active") return;
  const user = asRecord(data.user);
  await fulfillPaid(product, metadata, email, text(user?.name), money, text(data.id), text(data.membership_id), ref, event.id, env);
}

async function recordSaleTouch(
  metadata: Record<string, string>,
  email: string | null,
  money: { amount: number | null; currency: string | null },
  paymentId: string | null,
  eventId: string,
): Promise<void> {
  const usable = email?.trim().toLowerCase() ?? "";
  if (!EMAIL.test(usable)) return;
  const attr = readStripeAttribution(metadata);
  await getTouchpointStore().append({
    kind: "paid",
    vid: attr.video_id,
    email: usable,
    at: new Date().toISOString(),
    amount_cents: money.amount,
    currency: money.currency,
    source_ref: `whop:paid:${paymentId ?? eventId}`,
    first_touch_at: attr.first_touch_at,
  });
}

/** One gift order per checkout. Later installments update that order and do not send another email. */
async function recordGiftPurchase(
  metadata: Record<string, string>,
  email: string | null,
  money: { amount: number | null; currency: string | null },
  paymentId: string | null,
  membershipId: string | null,
  ref: string | null,
  eventId: string,
  env: NodeJS.ProcessEnv,
): Promise<void> {
  const stableId = ref ? `whop_${ref}` : membershipId ?? paymentId ?? eventId;
  const existing =
    (await kvGiftOrderStore.get(stableId)) ??
    (membershipId ? (await kvGiftOrderStore.getBySubscription?.(membershipId)) ?? null : null);
  if (existing) {
    if (existing.plan === "installment" && paymentId && !(existing.counted_invoice_ids ?? []).includes(paymentId)) {
      await kvGiftOrderStore.record(addCountedInvoice(existing, paymentId));
    }
    return;
  }
  const order = giftOrderFromSession({
    sessionId: stableId,
    metadata,
    status: "paid",
    buyerEmail: email,
    amountTotal: money.amount,
    currency: money.currency,
    eventId,
    subscriptionId: membershipId,
    invoiceId: paymentId,
  });
  if (!order) return;
  await kvGiftOrderStore.record(order);
  await notifyGiftFulfillment(order, env);
}

async function fulfillPaid(
  product: WhopPlanKey,
  metadata: Record<string, string>,
  email: string | null,
  name: unknown,
  money: { amount: number | null; currency: string | null },
  paymentId: string | null,
  membershipId: string | null,
  ref: string | null,
  eventId: string,
  env: NodeJS.ProcessEnv,
): Promise<void> {
  if (metadata.kind === "education_gift") {
    await recordGiftPurchase(metadata, email, money, paymentId, membershipId, ref, eventId, env);
  }
  if (product === "agent_kit") {
    await recordKitPurchase(metadata, email, name, money, paymentId, ref, eventId, env);
  }
  await recordSaleTouch(metadata, email, money, paymentId, eventId);
  const usable = email?.trim() ?? "";
  if (!isProductKey(product) || !EMAIL.test(usable)) return;
  const sessionId = ref ? `whop_${ref}` : paymentId ?? eventId;
  await syncPaidCheckoutToCrm({
    sessionId,
    email: usable,
    name: typeof name === "string" && name.trim() ? name.trim().slice(0, 120) : null,
    productKey: product,
    amountTotal: money.amount,
    currency: money.currency,
  });
  if (isBookingProduct(product)) {
    await getOrCreateBookingLink(sessionId, { productKey: product, videoId: isVideoId(metadata.video_id) ? metadata.video_id : null, email: usable, env });
  }
}

function kitSiteUrl(env: NodeJS.ProcessEnv): string {
  const raw = env.NEXT_PUBLIC_SITE_URL?.trim() || SITE.url;
  return raw.replace(/\/$/, "");
}

async function recordKitPurchase(
  metadata: Record<string, string>,
  email: string | null,
  name: unknown,
  money: { amount: number | null; currency: string | null },
  paymentId: string | null,
  ref: string | null,
  eventId: string,
  env: NodeJS.ProcessEnv,
): Promise<void> {
  const sessionId = ref ? `whop_${ref}` : paymentId ?? eventId;
  const order = await createOrGetKitOrder({
    sessionId,
    buyerEmail: email,
    buyerName: typeof name === "string" && name.trim() ? name.trim().slice(0, 120) : null,
    agentSlugs: kitSlugsFromMetadata(metadata),
    amountTotal: money.amount,
    currency: money.currency,
    paymentId,
  });
  if (order.status === "refunded" || (await kitPaymentRevoked(paymentId))) {
    if (paymentId) await revokeKitOrderByPaymentId(paymentId);
    return;
  }
  await notifyKitFulfillment(order, kitSiteUrl(env), env);
}

async function onMembership(data: Record<string, unknown>, event: WhopEvent, status: string): Promise<void> {
  const metadata = metadataOf(data);
  const product = productOf(data, metadata);
  const membershipId = text(data.id)?.startsWith("mem_") ? text(data.id) : text(data.membership_id);
  await writeAccess({
    ids: [membershipId, checkoutRef(metadata) ? `whop_${checkoutRef(metadata)}` : ""].filter((id): id is string => !!id),
    status,
    product_key: product,
    user_keys: userKeysOf(data, metadata),
    customer_email: text(data.customer_email) ?? text(asRecord(data.user)?.email),
    membership_id: membershipId,
    manage_url: text(data.manage_url),
    video_id: isVideoId(metadata.video_id) ? metadata.video_id : null,
    updated_at: whenOf(event, data),
  });
}

async function onInvoice(
  data: Record<string, unknown>,
  event: WhopEvent,
  status: "active" | "past_due" | "void",
  env: NodeJS.ProcessEnv,
): Promise<void> {
  const metadata = metadataOf(data);
  const product = productOf(data, metadata);
  if (!product && status !== "void") return;
  const email = text(data.customer_email) ?? text(asRecord(data.user)?.email);
  await writeAccess({
    ids: idsFor(data, metadata),
    status,
    product_key: product,
    user_keys: userKeysOf(data, metadata),
    customer_email: email,
    payment_id: text(data.id)?.startsWith("pay_") ? text(data.id) : null,
    amount_total: moneyOf(data).amount,
    currency: moneyOf(data).currency,
    updated_at: whenOf(event, data),
  });
  if (status === "active" && product) {
    const money = moneyOf(data);
    await fulfillPaid(
      product,
      metadata,
      email,
      text(asRecord(data.user)?.name),
      money,
      text(data.id),
      text(data.membership_id),
      checkoutRef(metadata),
      event.id,
      env,
    );
  }
}

async function onTerminal(paymentId: string | null, event: WhopEvent, status: "canceled" | "suspended"): Promise<void> {
  if (!paymentId) return;
  const prior = await getWhopAccess(paymentId);
  await writeAccess({
    ids: [paymentId],
    status,
    updated_at: whenOf(event, event.data ?? {}),
  });
  await revokeKitOrderByPaymentId(paymentId);
  if (status !== "canceled") return;
  const email = prior?.customer_email?.trim().toLowerCase() ?? "";
  if (!EMAIL.test(email)) return;
  const refundId = text(event.data?.id) ?? event.id;
  await getTouchpointStore().append({
    kind: "refunded",
    vid: isVideoId(prior?.video_id) ? prior.video_id : null,
    email,
    at: new Date().toISOString(),
    amount_cents: prior?.amount_total ?? null,
    currency: prior?.currency ?? null,
    source_ref: `whop:refund:${refundId}`,
    first_touch_at: null,
  });
}
