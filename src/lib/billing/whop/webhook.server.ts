import { claimOnce, getJson, release, setJson } from "@/lib/kv.server";
import { safeLogDetail } from "@/lib/checkout/paid";
import { processWhopEvent } from "./events.server";
import { readWhopWebhookSecret } from "./env";
import { verifyWhopWebhook, type WhopEvent } from "./signature";

const EVENT_TTL_SEC = 30 * 24 * 60 * 60;

export type WebhookReceipt = {
  status: number;
  body: Record<string, unknown>;
  /** Work that must run after the 2xx response. */
  after?: () => Promise<void>;
};

type StoredEvent = {
  webhook_id: string;
  type: string;
  received_at: string;
  processed_at: string | null;
  status: "received" | "processed" | "failed";
};

const recordKey = (webhookId: string) => `whop:webhook:${webhookId}`;
const claimKey = (webhookId: string) => `whop:evt:${webhookId}`;

/**
 * Verify, reject stale or bad signatures, and dedupe on webhook-id.
 * The caller returns 2xx before awaiting `after`.
 */
export async function receiveWhopWebhook(
  rawBody: string,
  headers: Headers | Record<string, string | null | undefined>,
  env: NodeJS.ProcessEnv = process.env,
  nowMs = Date.now(),
): Promise<WebhookReceipt> {
  const secret = readWhopWebhookSecret(env);
  if (!secret) return { status: 503, body: { error: "Webhook not configured" } };

  const verified = verifyWhopWebhook(rawBody, headers, secret, nowMs);
  if (!verified.ok) return { status: 400, body: { error: verified.error } };

  const { webhookId, event } = verified.value;
  if (!(await claimOnce(claimKey(webhookId), EVENT_TTL_SEC))) {
    return { status: 200, body: { received: true, duplicate: true } };
  }

  const received: StoredEvent = {
    webhook_id: webhookId,
    type: event.type,
    received_at: new Date(nowMs).toISOString(),
    processed_at: null,
    status: "received",
  };
  try {
    await setJson(recordKey(webhookId), received);
  } catch (err) {
    await release(claimKey(webhookId));
    console.error("[whop webhook] store failed", safeLogDetail(err));
    return { status: 500, body: { error: "Handler failed" } };
  }

  return {
    status: 200,
    body: { received: true },
    after: () => finishWhopEvent(webhookId, event, env),
  };
}

async function finishWhopEvent(webhookId: string, event: WhopEvent, env: NodeJS.ProcessEnv): Promise<void> {
  try {
    await processWhopEvent(event, env);
    const current = await getJson<StoredEvent>(recordKey(webhookId));
    await setJson(recordKey(webhookId), {
      webhook_id: webhookId,
      type: event.type,
      received_at: current?.received_at ?? new Date().toISOString(),
      processed_at: new Date().toISOString(),
      status: "processed",
    } satisfies StoredEvent);
  } catch (err) {
    console.error("[whop webhook] processing failed", safeLogDetail(err));
    const current = await getJson<StoredEvent>(recordKey(webhookId));
    await setJson(recordKey(webhookId), {
      webhook_id: webhookId,
      type: event.type,
      received_at: current?.received_at ?? new Date().toISOString(),
      processed_at: null,
      status: "failed",
    } satisfies StoredEvent);
    // Whop will not retry a 2xx. Release the claim so a dashboard resend can finish the order.
    await release(claimKey(webhookId));
  }
}
