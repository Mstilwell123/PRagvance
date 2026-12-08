import { isVideoId } from "../attribution";
import type { ProductKey } from "./products";

/**
 * Single-use Calendly scheduling links (API v2).
 * A reusable public event URL is never accepted or returned.
 */

const SCHEDULING_LINKS = "https://api.calendly.com/scheduling_links";
const EVENT_TYPE_URI = /^https:\/\/api\.calendly\.com\/event_types\/[A-Za-z0-9-]+$/;
const CALL_TIMEOUT_MS = 8_000;

export type CalendlyConfig = { token: string; eventTypeUri: string };

export type IssuedLink =
  | { delivery: "link"; bookingUrl: string }
  | { delivery: "email" };

/**
 * Both the token and an API event-type URI must be set. Otherwise fail closed.
 * A Done-for-You deposit uses CALENDLY_EVENT_TYPE_URI_DONE_FOR_YOU when that
 * value is a Calendly API URI. When it is unset, the deposit uses the shared
 * event. A non-empty dedicated value that is not an API URI fails closed.
 */
export function calendlyConfig(env: NodeJS.ProcessEnv = process.env, productKey?: ProductKey): CalendlyConfig | null {
  const token = env.CALENDLY_API_TOKEN?.trim() ?? "";
  if (productKey === "done_for_you_deposit") {
    const dedicated = env.CALENDLY_EVENT_TYPE_URI_DONE_FOR_YOU?.trim() ?? "";
    if (dedicated) {
      if (!token || !EVENT_TYPE_URI.test(dedicated)) return null;
      return { token, eventTypeUri: dedicated };
    }
  }
  const eventTypeUri = env.CALENDLY_EVENT_TYPE_URI?.trim() ?? "";
  if (!token || !EVENT_TYPE_URI.test(eventTypeUri)) return null;
  return { token, eventTypeUri };
}

/**
 * https://calendly.com/d/{id}/... only.
 * Public event pages (/owner/event-slug) and anything else return null.
 */
export function singleUseBookingUrl(raw: unknown): string | null {
  if (typeof raw !== "string") return null;
  const value = raw.trim();
  if (!value) return null;
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    return null;
  }
  if (url.protocol !== "https:") return null;
  if (url.username || url.password) return null;
  if (url.hostname !== "calendly.com") return null;
  const parts = url.pathname.split("/").filter(Boolean);
  if (parts[0] !== "d" || parts.length < 2) return null;
  if (parts.some((part) => !/^[A-Za-z0-9-]+$/.test(part))) return null;
  const utm = url.searchParams.get("utm_content");
  const query = isVideoId(utm) ? `?utm_content=${utm}` : "";
  return `https://calendly.com/${parts.join("/")}${query}`;
}

/** Keep a valid utm_content vid and add one when the checkout session has a video id. */
export function bookingUrlWithVideo(raw: string, videoId: string | null | undefined): string | null {
  const base = singleUseBookingUrl(raw);
  if (!base) return null;
  if (!isVideoId(videoId)) return base;
  const url = new URL(base);
  if (!url.searchParams.get("utm_content")) url.searchParams.set("utm_content", videoId);
  return singleUseBookingUrl(url.toString());
}

export function vidFromBookingUrl(raw: unknown): string | null {
  const url = singleUseBookingUrl(raw);
  if (!url) return null;
  const vid = new URL(url).searchParams.get("utm_content");
  return isVideoId(vid) ? vid : null;
}

/** POST /scheduling_links with max_event_count 1. Throws if the response is not a single-use URL. */
export async function createSingleUseLink(cfg: CalendlyConfig, post: typeof fetch = fetch): Promise<string> {
  const res = await post(SCHEDULING_LINKS, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${cfg.token}`,
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      max_event_count: 1,
      owner: cfg.eventTypeUri,
      owner_type: "EventType",
    }),
    cache: "no-store",
    signal: AbortSignal.timeout(CALL_TIMEOUT_MS),
  });
  if (!res.ok) {
    await res.body?.cancel().catch(() => undefined);
    throw new Error(`calendly scheduling_links ${res.status}`);
  }
  let body: unknown;
  try {
    body = await res.json();
  } catch {
    throw new Error("calendly scheduling_links invalid json");
  }
  const bookingUrl = singleUseBookingUrl(
    (body as { resource?: { booking_url?: unknown } } | null)?.resource?.booking_url,
  );
  if (!bookingUrl) throw new Error("calendly scheduling_links returned no single-use url");
  return bookingUrl;
}
