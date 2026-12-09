import type { Touchpoint } from "./touchpoints";

export type VideoCatalogItem = { id: string; title: string; platform: string };

export type RevenueTotal = { currency: string; amount_cents: number };

export type VideoMetricRow = {
  vid: string | null;
  title: string;
  platform: string | null;
  leads: number;
  booked: number;
  buyers: number;
  revenue: RevenueTotal[];
  lead_to_buyer_rate: number | null;
  median_days_to_purchase: number | null;
};

const DAY_MS = 86_400_000;
const UNATTRIBUTED = "";

function vidKey(vid: string | null | undefined): string {
  return vid ?? UNATTRIBUTED;
}

function inviteeKey(sourceRef: string): string | null {
  const created = "calendly:invitee.created:";
  const canceled = "calendly:invitee.canceled:";
  if (sourceRef.startsWith(created)) return sourceRef.slice(created.length);
  if (sourceRef.startsWith(canceled)) return sourceRef.slice(canceled.length);
  return null;
}

function median(values: number[]): number | null {
  if (values.length === 0) return null;
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  const value = sorted.length % 2 ? sorted[mid]! : (sorted[mid - 1]! + sorted[mid]!) / 2;
  return Math.round(value * 10) / 10;
}

function emptyRow(vid: string | null, title: string, platform: string | null): VideoMetricRow {
  return {
    vid,
    title,
    platform,
    leads: 0,
    booked: 0,
    buyers: 0,
    revenue: [],
    lead_to_buyer_rate: null,
    median_days_to_purchase: null,
  };
}

/**
 * Per-video buyer math. Buyers are distinct paid emails on that vid
 * (the vid copied from the first-touch cookie at checkout).
 * Revenue is paid cents minus refunded cents, per currency.
 * There is no view count: nothing on the site records one.
 */
export function aggregateVideoMetrics(
  events: readonly Touchpoint[],
  catalog: readonly VideoCatalogItem[] = [],
): { rows: VideoMetricRow[]; empty: boolean } {
  if (events.length === 0) return { rows: [], empty: true };

  const canceled = new Set<string>();
  for (const event of events) {
    if (event.kind !== "canceled") continue;
    const key = inviteeKey(event.source_ref);
    if (key) canceled.add(key);
  }

  const keys: string[] = [];
  const seen = new Set<string>();
  const addKey = (key: string) => {
    if (key === UNATTRIBUTED || seen.has(key)) return;
    seen.add(key);
    keys.push(key);
  };
  for (const video of catalog) addKey(video.id);
  for (const event of events) addKey(vidKey(event.vid));

  const titles = new Map(catalog.map((video) => [video.id, video]));
  const rows = keys.map((key) => {
    const known = titles.get(key);
    return emptyRow(key, known?.title ?? key, known?.platform ?? null);
  });
  rows.push(emptyRow(null, "Unattributed", null));
  const byKey = new Map(rows.map((row) => [vidKey(row.vid), row]));

  const revenue = new Map<string, Map<string, number>>();
  const buyers = new Map<string, Set<string>>();
  const purchaseDays = new Map<string, Map<string, { purchase: number; first: number }>>();

  const earliestByEmail = new Map<string, number>();
  for (const event of events) {
    const t = Date.parse(event.first_touch_at || event.at);
    if (!Number.isFinite(t)) continue;
    const prev = earliestByEmail.get(event.email);
    if (prev === undefined || t < prev) earliestByEmail.set(event.email, t);
  }

  for (const event of events) {
    const row = byKey.get(vidKey(event.vid));
    if (!row) continue;
    const key = vidKey(event.vid);
    if (event.kind === "lead") row.leads += 1;
    if (event.kind === "booked") {
      const invitee = inviteeKey(event.source_ref);
      if (!invitee || !canceled.has(invitee)) row.booked += 1;
    }
    if (event.kind === "paid" || event.kind === "refunded") {
      if (event.amount_cents !== null && event.currency) {
        const bucket = revenue.get(key) ?? new Map<string, number>();
        const sign = event.kind === "refunded" ? -1 : 1;
        bucket.set(event.currency, (bucket.get(event.currency) ?? 0) + sign * event.amount_cents);
        revenue.set(key, bucket);
      }
    }
    if (event.kind === "paid") {
      const set = buyers.get(key) ?? new Set<string>();
      set.add(event.email);
      buyers.set(key, set);
      const purchase = Date.parse(event.at);
      const explicit = event.first_touch_at ? Date.parse(event.first_touch_at) : Number.NaN;
      const first = Number.isFinite(explicit) ? explicit : earliestByEmail.get(event.email) ?? purchase;
      if (Number.isFinite(purchase) && Number.isFinite(first)) {
        const perEmail = purchaseDays.get(key) ?? new Map();
        const prev = perEmail.get(event.email);
        if (!prev || purchase < prev.purchase) {
          perEmail.set(event.email, { purchase, first: Math.min(first, purchase) });
        }
        purchaseDays.set(key, perEmail);
      }
    }
  }

  for (const row of rows) {
    const key = vidKey(row.vid);
    row.buyers = buyers.get(key)?.size ?? 0;
    row.lead_to_buyer_rate = row.leads === 0 ? null : row.buyers / row.leads;
    const totals = revenue.get(key);
    row.revenue = totals
      ? [...totals.entries()]
          .map(([currency, amount_cents]) => ({ currency, amount_cents }))
          .sort((a, b) => a.currency.localeCompare(b.currency))
      : [];
    const days = [...(purchaseDays.get(key)?.values() ?? [])].map((item) =>
      Math.max(0, (item.purchase - item.first) / DAY_MS),
    );
    row.median_days_to_purchase = median(days);
  }

  return { rows, empty: false };
}

export function videoReportView(input: { error?: boolean; empty: boolean }): "error" | "empty" | "ready" {
  if (input.error) return "error";
  if (input.empty) return "empty";
  return "ready";
}

export function formatMoney(amountCents: number, currency: string): string {
  try {
    return new Intl.NumberFormat("en-US", { style: "currency", currency: currency.toUpperCase() }).format(amountCents / 100);
  } catch {
    return `${(amountCents / 100).toFixed(2)} ${currency.toUpperCase()}`;
  }
}

export function formatRevenue(revenue: RevenueTotal[]): string {
  if (revenue.length === 0) return formatMoney(0, "usd");
  return revenue.map((entry) => formatMoney(entry.amount_cents, entry.currency)).join(" · ");
}

export function formatRate(rate: number | null): string {
  if (rate === null) return "—";
  return `${Math.round(rate * 1000) / 10}%`;
}

export function formatDays(days: number | null): string {
  if (days === null) return "—";
  return Number.isInteger(days) ? String(days) : days.toFixed(1);
}
