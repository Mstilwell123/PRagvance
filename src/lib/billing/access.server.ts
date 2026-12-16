import { getJson, setJson } from "../kv.server";
import { hasDualRailAccess, normalizeAccessUser, type RailEntry } from "./whop/access";

export type AccessSource = "stripe" | "whop";

export type WhopAccessRecord = {
  id: string;
  aliases: string[];
  status: string;
  product_key: string | null;
  user_keys: string[];
  customer_email: string | null;
  membership_id: string | null;
  payment_id: string | null;
  manage_url: string | null;
  amount_total: number | null;
  currency: string | null;
  video_id: string | null;
  updated_at: string;
};

const railKey = (source: AccessSource, userKey: string) => `rail:${source}:${encodeURIComponent(userKey)}`;
const whopKey = (id: string) => `whop-entitlement:${id}`;

function unique(values: string[]): string[] {
  return [...new Set(values.filter((value) => value.trim().length > 0))];
}

export async function readRail(source: AccessSource, userKey: string): Promise<RailEntry[]> {
  const key = normalizeAccessUser(userKey);
  if (!key) return [];
  const rows = await getJson<RailEntry[]>(railKey(source, key));
  return Array.isArray(rows) ? rows : [];
}

export async function upsertRail(source: AccessSource, userKey: string, entry: RailEntry): Promise<void> {
  const key = normalizeAccessUser(userKey);
  if (!key || !entry.id) return;
  const list = await readRail(source, key);
  const next = list.filter((row) => row.id !== entry.id);
  next.push(entry);
  await setJson(railKey(source, key), next);
}

export async function hasAccessForUser(userKey: string): Promise<boolean> {
  const key = normalizeAccessUser(userKey);
  if (!key) return false;
  const [stripe, whop] = await Promise.all([readRail("stripe", key), readRail("whop", key)]);
  return hasDualRailAccess({ stripe, whop });
}

export async function getWhopAccess(id: string): Promise<WhopAccessRecord | null> {
  if (!id) return null;
  return getJson<WhopAccessRecord>(whopKey(id));
}

function eventTimeMs(value: string | null | undefined): number | null {
  if (!value) return null;
  const parsed = Date.parse(value);
  return Number.isFinite(parsed) ? parsed : null;
}

export type WhopAccessPatch = {
  ids: string[];
  status: string;
  product_key?: string | null;
  user_keys?: string[];
  customer_email?: string | null;
  membership_id?: string | null;
  payment_id?: string | null;
  manage_url?: string | null;
  amount_total?: number | null;
  currency?: string | null;
  video_id?: string | null;
  updated_at: string;
};

/**
 * Write a Whop entitlement under every id (checkout ref, payment, membership).
 * An older event does not overwrite a newer one.
 */
export async function upsertWhopAccess(patch: WhopAccessPatch): Promise<{ applied: boolean; record: WhopAccessRecord | null }> {
  const ids = unique(patch.ids);
  if (ids.length === 0) return { applied: false, record: null };

  let existing: WhopAccessRecord | null = null;
  for (const id of ids) {
    existing = await getWhopAccess(id);
    if (existing) break;
  }

  const incomingMs = eventTimeMs(patch.updated_at);
  const existingMs = eventTimeMs(existing?.updated_at);
  if (existing && incomingMs !== null && existingMs !== null && incomingMs < existingMs) {
    return { applied: false, record: existing };
  }

  const canonicalId = existing?.id || ids[0]!;
  const aliases = unique([...(existing?.aliases ?? []), ...ids, canonicalId]);
  const userKeys = unique([...(existing?.user_keys ?? []), ...(patch.user_keys ?? [])].map((key) => normalizeAccessUser(key) ?? "").filter(Boolean));
  const record: WhopAccessRecord = {
    id: canonicalId,
    aliases,
    status: patch.status,
    product_key: patch.product_key ?? existing?.product_key ?? null,
    user_keys: userKeys,
    customer_email: patch.customer_email ?? existing?.customer_email ?? null,
    membership_id: patch.membership_id ?? existing?.membership_id ?? null,
    payment_id: patch.payment_id ?? existing?.payment_id ?? null,
    manage_url: patch.manage_url ?? existing?.manage_url ?? null,
    amount_total: patch.amount_total ?? existing?.amount_total ?? null,
    currency: patch.currency ?? existing?.currency ?? null,
    video_id: patch.video_id ?? existing?.video_id ?? null,
    updated_at: patch.updated_at,
  };

  for (const id of aliases) await setJson(whopKey(id), record);
  const entry: RailEntry = {
    id: canonicalId,
    status: record.status,
    product_key: record.product_key,
    updated_at: record.updated_at,
  };
  for (const userKey of userKeys) await upsertRail("whop", userKey, entry);
  return { applied: true, record };
}
