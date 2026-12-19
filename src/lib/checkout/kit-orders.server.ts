import { randomUUID } from "node:crypto";
import { agentBySlug } from "../agents-a-la-carte";
import { getJson, setJson } from "../kv.server";

export type KitOrder = {
  sessionId: string;
  accessToken: string;
  buyerEmail: string | null;
  buyerName: string | null;
  agentSlugs: string[];
  amountTotal: number | null;
  currency: string | null;
  paymentId: string | null;
  status: "paid" | "refunded";
  createdAt: string;
  emailSentAt: string | null;
};

export type KitOrderInput = {
  sessionId: string;
  buyerEmail: string | null;
  buyerName: string | null;
  agentSlugs: string[];
  amountTotal: number | null;
  currency: string | null;
  paymentId: string | null;
};

const orderKey = (sessionId: string) => `kit:order:${sessionId}`;
const tokenKey = (accessToken: string) => `kit:token:${accessToken}`;
const paymentKey = (paymentId: string) => `kit:payment:${paymentId}`;
const revokedKey = (paymentId: string) => `kit:revoked:${paymentId}`;

export function normalizeKitSlugs(values: readonly unknown[]): string[] {
  const seen = new Set<string>();
  const slugs: string[] = [];
  for (const value of values) {
    if (typeof value !== "string") continue;
    const slug = value.trim();
    if (!slug || seen.has(slug) || !agentBySlug(slug)) continue;
    seen.add(slug);
    slugs.push(slug);
  }
  return slugs;
}

/** Reads comma-separated `agent_slugs` and a single `agent_slug`. Unknown slugs are dropped. */
export function kitSlugsFromMetadata(metadata: Record<string, string | undefined> | null | undefined): string[] {
  const meta = metadata ?? {};
  const fromList = typeof meta.agent_slugs === "string" ? meta.agent_slugs.split(",") : [];
  const fromSingle = typeof meta.agent_slug === "string" ? [meta.agent_slug] : [];
  return normalizeKitSlugs([...fromList, ...fromSingle]);
}

async function writeOrder(order: KitOrder): Promise<void> {
  await setJson(orderKey(order.sessionId), order);
  await setJson(tokenKey(order.accessToken), order);
  if (order.paymentId) await setJson(paymentKey(order.paymentId), { sessionId: order.sessionId });
}

export async function getKitOrderBySessionId(sessionId: string): Promise<KitOrder | null> {
  const id = sessionId.trim();
  if (!id) return null;
  return getJson<KitOrder>(orderKey(id));
}

export async function getKitOrderByToken(accessToken: string): Promise<KitOrder | null> {
  const token = accessToken.trim();
  if (!token) return null;
  const stored = await getJson<KitOrder>(tokenKey(token));
  if (stored?.sessionId) {
    const latest = await getKitOrderBySessionId(stored.sessionId);
    return latest ?? stored;
  }
  return stored;
}

export async function getKitOrderByPaymentId(paymentId: string): Promise<KitOrder | null> {
  const id = paymentId.trim();
  if (!id) return null;
  const ref = await getJson<{ sessionId?: string }>(paymentKey(id));
  if (!ref?.sessionId) return null;
  return getKitOrderBySessionId(ref.sessionId);
}

/** One order per checkout session. A retry returns the stored token and does not mint another. */
export async function createOrGetKitOrder(input: KitOrderInput): Promise<KitOrder> {
  const existing = await getKitOrderBySessionId(input.sessionId);
  if (existing) {
    if (!existing.paymentId && input.paymentId) {
      const updated = { ...existing, paymentId: input.paymentId };
      await writeOrder(updated);
      return updated;
    }
    return existing;
  }
  const order: KitOrder = {
    sessionId: input.sessionId,
    accessToken: randomUUID(),
    buyerEmail: input.buyerEmail,
    buyerName: input.buyerName,
    agentSlugs: normalizeKitSlugs(input.agentSlugs),
    amountTotal: input.amountTotal,
    currency: input.currency,
    paymentId: input.paymentId,
    status: "paid",
    createdAt: new Date().toISOString(),
    emailSentAt: null,
  };
  await writeOrder(order);
  return order;
}

export async function markKitEmailSent(sessionId: string, sentAt = new Date().toISOString()): Promise<KitOrder | null> {
  const order = await getKitOrderBySessionId(sessionId);
  if (!order) return null;
  if (order.emailSentAt) return order;
  const updated = { ...order, emailSentAt: sentAt };
  await writeOrder(updated);
  return updated;
}

export async function kitPaymentRevoked(paymentId: string | null | undefined): Promise<boolean> {
  const id = paymentId?.trim() ?? "";
  if (!id) return false;
  const row = await getJson<{ revoked?: boolean }>(revokedKey(id));
  return row?.revoked === true;
}

/** Marks the payment revoked even if the paid webhook has not created the kit order yet. */
export async function revokeKitOrderByPaymentId(paymentId: string): Promise<KitOrder | null> {
  const id = paymentId.trim();
  if (!id) return null;
  await setJson(revokedKey(id), { revoked: true, at: new Date().toISOString() });
  const order = await getKitOrderByPaymentId(id);
  if (!order) return null;
  if (order.status === "refunded") return order;
  const updated = { ...order, status: "refunded" as const };
  await writeOrder(updated);
  return updated;
}
