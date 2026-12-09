// Append-only video attribution log. The KV implementation lives in touchpoints.server.ts.
import { isVideoId } from "./attribution";

export const TOUCH_KINDS = ["lead", "booked", "canceled", "paid", "refunded"] as const;
export type TouchKind = (typeof TOUCH_KINDS)[number];

export type Touchpoint = {
  id: string;
  kind: TouchKind;
  vid: string | null;
  email: string;
  at: string;
  amount_cents: number | null;
  currency: string | null;
  source_ref: string;
  first_touch_at: string | null;
};

export type NewTouchpoint = {
  id?: string;
  kind: TouchKind;
  vid: string | null;
  email: string;
  at: string;
  amount_cents: number | null;
  currency: string | null;
  source_ref: string;
  first_touch_at?: string | null;
};

export type AppendResult = { recorded: boolean; event: Touchpoint };

export type TouchpointStore = {
  append(input: NewTouchpoint): Promise<AppendResult>;
  list(): Promise<Touchpoint[]>;
  earliestLead(email: string): Promise<Touchpoint | null>;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ISO_RE = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{1,3})?Z$/;
const ID_RE = /^[A-Za-z0-9_-]{1,80}$/;
const CURRENCY_RE = /^[a-z]{3}$/;

export function normalizeTouchpoint(input: NewTouchpoint): Touchpoint {
  const email = input.email.trim().toLowerCase();
  if (!email || email.length > 254 || !EMAIL_RE.test(email)) throw new Error("touchpoint email");
  const source_ref = input.source_ref.trim();
  if (!source_ref || source_ref.length > 500 || /[\u0000-\u001F]/.test(source_ref)) throw new Error("touchpoint source_ref");
  if (!TOUCH_KINDS.includes(input.kind)) throw new Error("touchpoint kind");
  if (!ISO_RE.test(input.at) || !Number.isFinite(Date.parse(input.at))) throw new Error("touchpoint at");
  let amount_cents: number | null = null;
  if (input.amount_cents !== null && input.amount_cents !== undefined) {
    if (!Number.isInteger(input.amount_cents) || input.amount_cents < 0 || input.amount_cents > 1_000_000_000_00) {
      throw new Error("touchpoint amount");
    }
    amount_cents = input.amount_cents;
  }
  let currency: string | null = null;
  if (input.currency) {
    const code = input.currency.trim().toLowerCase();
    if (!CURRENCY_RE.test(code)) throw new Error("touchpoint currency");
    currency = code;
  }
  const first = input.first_touch_at ?? null;
  const first_touch_at = first && ISO_RE.test(first) && Number.isFinite(Date.parse(first)) ? first : null;
  const id = input.id && ID_RE.test(input.id) ? input.id : crypto.randomUUID();
  return {
    id,
    kind: input.kind,
    vid: isVideoId(input.vid) ? input.vid : null,
    email,
    at: input.at,
    amount_cents,
    currency,
    source_ref,
    first_touch_at,
  };
}

export function earliestLead(events: readonly Touchpoint[], email: string): Touchpoint | null {
  const want = email.trim().toLowerCase();
  let best: Touchpoint | null = null;
  for (const event of events) {
    if (event.kind !== "lead" || event.email !== want) continue;
    if (!best || event.at < best.at) best = event;
  }
  return best;
}

export function parseStoredTouchpoint(raw: string): Touchpoint | null {
  try {
    const parsed = JSON.parse(raw) as NewTouchpoint;
    return normalizeTouchpoint(parsed);
  } catch {
    return null;
  }
}

/** In-memory fake. Each instance has its own log, so tests do not share state. */
export function createMemoryTouchpointStore(): TouchpointStore {
  const events: Touchpoint[] = [];
  const seen = new Set<string>();
  return {
    async append(input) {
      const event = normalizeTouchpoint(input);
      if (seen.has(event.source_ref)) return { recorded: false, event };
      seen.add(event.source_ref);
      events.push(event);
      return { recorded: true, event };
    },
    async list() {
      return events.map((event) => ({ ...event }));
    },
    async earliestLead(email) {
      return earliestLead(events, email);
    },
  };
}
