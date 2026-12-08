import { kvLrange, kvRpush, kvSadd, kvSrem } from "./kv.server";
import type { Attribution } from "./attribution";
import {
  createMemoryTouchpointStore,
  earliestLead,
  normalizeTouchpoint,
  parseStoredTouchpoint,
  type AppendResult,
  type NewTouchpoint,
  type Touchpoint,
  type TouchpointStore,
} from "./touchpoints";

const LOG_KEY = "touchpoints:log";
const REF_KEY = "touchpoints:refs";

/** Default store: existing Upstash / Vercel KV, or the process memory map when KV is unset. */
export function createKvTouchpointStore(): TouchpointStore {
  const store: TouchpointStore = {
    async append(input) {
      const event = normalizeTouchpoint(input);
      const added = await kvSadd(REF_KEY, event.source_ref);
      if (!added) return { recorded: false, event };
      try {
        await kvRpush(LOG_KEY, JSON.stringify(event));
      } catch (err) {
        await kvSrem(REF_KEY, event.source_ref);
        throw err;
      }
      return { recorded: true, event };
    },
    async list() {
      const rows = await kvLrange(LOG_KEY);
      const events: Touchpoint[] = [];
      for (const row of rows) {
        const parsed = parseStoredTouchpoint(row);
        if (parsed) events.push(parsed);
      }
      return events;
    },
    async earliestLead(email) {
      return earliestLead(await store.list(), email);
    },
  };
  return store;
}

let singleton: TouchpointStore | null = null;

export function getTouchpointStore(): TouchpointStore {
  if (!singleton) singleton = createKvTouchpointStore();
  return singleton;
}

/** Tests that need a private log. */
export function memoryTouchpointStore(): TouchpointStore {
  return createMemoryTouchpointStore();
}

export async function recordLeadTouch(input: {
  channel: "contact" | "assessment";
  email: string;
  attribution: Attribution | null | undefined;
  at?: string;
  store?: TouchpointStore;
}): Promise<AppendResult | null> {
  try {
    const at = input.at ?? new Date().toISOString();
    return await (input.store ?? getTouchpointStore()).append({
      kind: "lead",
      vid: input.attribution?.vid ?? null,
      email: input.email,
      at,
      amount_cents: null,
      currency: null,
      source_ref: `lead:${input.channel}:${input.email.trim().toLowerCase()}:${input.attribution?.vid ?? "none"}:${input.attribution?.first_touch_at ?? "none"}`,
      first_touch_at: input.attribution?.first_touch_at ?? null,
    });
  } catch (err) {
    console.error("[touchpoint] lead failed", err instanceof Error ? err.message : err);
    return null;
  }
}

export type { NewTouchpoint };
