/**
 * Tiny shared store for rate limits and dedupe.
 * - Production / multi-instance: set UPSTASH_REDIS_REST_URL + UPSTASH_REDIS_REST_TOKEN
 *   (or Vercel KV's KV_REST_API_URL + KV_REST_API_TOKEN). Uses the REST API, no SDK.
 * - Otherwise: in-memory per instance (fine locally / on a single preview instance).
 */
type Mem = { v: number; exp: number };
const mem = new Map<string, Mem>();

function restCfg() {
  const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
  return url && token ? { url: url.replace(/\/$/, ""), token } : null;
}

export function kvBackend(): "redis" | "memory" {
  return restCfg() ? "redis" : "memory";
}

async function pipeline(cmds: (string | number)[][]): Promise<unknown[]> {
  const c = restCfg()!;
  const res = await fetch(`${c.url}/pipeline`, {
    method: "POST",
    headers: { Authorization: `Bearer ${c.token}`, "Content-Type": "application/json" },
    body: JSON.stringify(cmds),
    signal: AbortSignal.timeout(3000),
  });
  if (!res.ok) throw new Error(`kv ${res.status}`);
  const out = (await res.json()) as { result?: unknown; error?: string }[];
  return out.map((r) => {
    if (r.error) throw new Error(r.error);
    return r.result;
  });
}

function sweep(now: number) {
  if (mem.size < 10_000) return;
  for (const [k, e] of mem) if (e.exp <= now) mem.delete(k);
  if (mem.size >= 10_000) mem.clear();
}

/** Fixed-window counter. Returns the count after this hit and seconds left. */
export async function incrWindow(key: string, windowSec: number): Promise<{ count: number; ttl: number }> {
  if (restCfg()) {
    try {
      const [count, , ttl] = (await pipeline([
        ["INCR", key],
        ["EXPIRE", key, windowSec, "NX"],
        ["TTL", key],
      ])) as number[];
      return { count: Number(count), ttl: Math.max(1, Number(ttl)) };
    } catch (e) {
      console.error("[kv] incr failed, using memory", e instanceof Error ? e.message : e);
    }
  }
  const now = Date.now();
  sweep(now);
  const e = mem.get(key);
  if (!e || e.exp <= now) {
    mem.set(key, { v: 1, exp: now + windowSec * 1000 });
    return { count: 1, ttl: windowSec };
  }
  e.v += 1;
  return { count: e.v, ttl: Math.max(1, Math.ceil((e.exp - now) / 1000)) };
}

/** Set key only if absent. true = we claimed it (first time). */
export async function claimOnce(key: string, ttlSec: number): Promise<boolean> {
  if (restCfg()) {
    try {
      const [r] = await pipeline([["SET", key, "1", "NX", "EX", ttlSec]]);
      return r === "OK";
    } catch (e) {
      console.error("[kv] claim failed, using memory", e instanceof Error ? e.message : e);
    }
  }
  const now = Date.now();
  sweep(now);
  const e = mem.get(key);
  if (e && e.exp > now) return false;
  mem.set(key, { v: 1, exp: now + ttlSec * 1000 });
  return true;
}

export async function release(key: string): Promise<void> {
  if (restCfg()) {
    try {
      await pipeline([["DEL", key]]);
      return;
    } catch {}
  }
  mem.delete(key);
}

/** For tests. */
export function _resetMemory() {
  mem.clear();
}

const memStr = new Map<string, string>();

/** Store a JSON value (no TTL). Used for entitlement records. */
export async function setJson(key: string, value: unknown): Promise<void> {
  const s = JSON.stringify(value);
  if (restCfg()) {
    await pipeline([["SET", key, s]]);
    return;
  }
  memStr.set(key, s);
}

export async function getJson<T>(key: string): Promise<T | null> {
  if (restCfg()) {
    const [r] = await pipeline([["GET", key]]);
    return typeof r === "string" ? (JSON.parse(r) as T) : null;
  }
  const s = memStr.get(key);
  return s ? (JSON.parse(s) as T) : null;
}

export function _resetJsonMemory() {
  memStr.clear();
}

const memLists = new Map<string, string[]>();
const memSets = new Map<string, Set<string>>();

/** Add a member to a set. true when it was not already present. */
export async function kvSadd(key: string, member: string): Promise<boolean> {
  if (restCfg()) {
    try {
      const [n] = await pipeline([["SADD", key, member]]);
      return Number(n) > 0;
    } catch (e) {
      console.error("[kv] sadd failed, using memory", e instanceof Error ? e.message : e);
    }
  }
  const set = memSets.get(key) ?? new Set<string>();
  memSets.set(key, set);
  if (set.has(member)) return false;
  set.add(member);
  return true;
}

export async function kvSrem(key: string, member: string): Promise<void> {
  if (restCfg()) {
    try {
      await pipeline([["SREM", key, member]]);
      return;
    } catch (e) {
      console.error("[kv] srem failed, using memory", e instanceof Error ? e.message : e);
    }
  }
  memSets.get(key)?.delete(member);
}

export async function kvRpush(key: string, value: string): Promise<void> {
  if (restCfg()) {
    await pipeline([["RPUSH", key, value]]);
    return;
  }
  const list = memLists.get(key) ?? [];
  list.push(value);
  memLists.set(key, list);
}

export async function kvLrange(key: string): Promise<string[]> {
  if (restCfg()) {
    const [rows] = await pipeline([["LRANGE", key, "0", "-1"]]);
    if (!Array.isArray(rows)) return [];
    return rows.filter((row): row is string => typeof row === "string");
  }
  return [...(memLists.get(key) ?? [])];
}

export function _resetKvCollections() {
  memLists.clear();
  memSets.clear();
}
