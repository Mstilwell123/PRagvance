import { createHmac, timingSafeEqual } from "node:crypto";

const MAX_SKEW_SEC = 5 * 60;

export type WhopWebhookHeaders = {
  "webhook-id": string;
  "webhook-timestamp": string;
  "webhook-signature": string;
};

export type VerifiedWhopWebhook = {
  webhookId: string;
  timestampSec: number;
  event: WhopEvent;
};

export type WhopEvent = {
  id: string;
  type: string;
  timestamp: string | null;
  data: Record<string, unknown>;
};

export type VerifyResult =
  | { ok: true; value: VerifiedWhopWebhook }
  | { ok: false; error: "Missing signature" | "Invalid signature" | "Stale webhook" | "Invalid payload" };

function headerValue(headers: Headers | Record<string, string | null | undefined>, name: string): string {
  if (typeof (headers as Headers).get === "function") {
    return (headers as Headers).get(name)?.trim() ?? "";
  }
  const record = headers as Record<string, string | null | undefined>;
  const direct = record[name] ?? record[name.toLowerCase()] ?? record[name.toUpperCase()];
  return typeof direct === "string" ? direct.trim() : "";
}

/** Base64 HMAC-SHA256 over `id.timestamp.body`, keyed with the raw ws_ secret. */
export function whopSignature(secret: string, webhookId: string, timestamp: string, rawBody: string): string {
  const signed = `${webhookId}.${timestamp}.${rawBody}`;
  return createHmac("sha256", Buffer.from(secret, "utf8")).update(signed, "utf8").digest("base64");
}

function v1Signatures(header: string): string[] {
  const out: string[] = [];
  for (const part of header.split(/\s+/)) {
    const match = /^v1,(.+)$/.exec(part.trim());
    if (match?.[1]) out.push(match[1]);
  }
  return out;
}

function signaturesMatch(expected: string, candidates: string[]): boolean {
  const left = Buffer.from(expected);
  let matched = false;
  for (const candidate of candidates) {
    const right = Buffer.from(candidate);
    if (left.length === right.length) {
      matched = timingSafeEqual(left, right) || matched;
    } else {
      timingSafeEqual(left, left);
    }
  }
  if (candidates.length === 0) timingSafeEqual(left, left);
  return matched;
}

function asRecord(value: unknown): Record<string, unknown> | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  return value as Record<string, unknown>;
}

/**
 * Verify a Whop webhook. The key is the UTF-8 bytes of the whole ws_ secret.
 * Rejects deliveries more than 5 minutes from `nowMs`.
 */
export function verifyWhopWebhook(
  rawBody: string,
  headers: Headers | Record<string, string | null | undefined>,
  secret: string,
  nowMs: number,
): VerifyResult {
  const webhookId = headerValue(headers, "webhook-id");
  const timestamp = headerValue(headers, "webhook-timestamp");
  const signature = headerValue(headers, "webhook-signature");
  if (!webhookId || !timestamp || !signature || !secret) return { ok: false, error: "Missing signature" };
  if (!/^\d+$/.test(timestamp)) return { ok: false, error: "Invalid signature" };

  const expected = whopSignature(secret, webhookId, timestamp, rawBody);
  if (!signaturesMatch(expected, v1Signatures(signature))) return { ok: false, error: "Invalid signature" };

  const timestampSec = Number(timestamp);
  const nowSec = Math.floor(nowMs / 1000);
  if (!Number.isFinite(timestampSec) || Math.abs(nowSec - timestampSec) > MAX_SKEW_SEC) {
    return { ok: false, error: "Stale webhook" };
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(rawBody);
  } catch {
    return { ok: false, error: "Invalid payload" };
  }
  const body = asRecord(parsed);
  if (!body || typeof body.type !== "string" || !body.type) return { ok: false, error: "Invalid payload" };
  const data = asRecord(body.data) ?? {};
  const event: WhopEvent = {
    id: typeof body.id === "string" && body.id ? body.id : webhookId,
    type: body.type,
    timestamp: typeof body.timestamp === "string" ? body.timestamp : null,
    data,
  };
  return { ok: true, value: { webhookId, timestampSec, event } };
}
