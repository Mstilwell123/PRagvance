// First-touch video attribution. Safe to import from client components.
import { LIMITS, UTM_KEYS, type LeadInput } from "./lead";

export { UTM_KEYS };

/** vid_<slug>. Lowercase, so a mixed-case or oversized id is rejected. */
export const VID_RE = /^vid_[a-z0-9-]{1,64}$/;

export const FIRST_TOUCH_COOKIE = "pv_attr";
export const LAST_TOUCH_COOKIE = "pv_attr_last";
export const LEAD_EMAIL_COOKIE = "pv_lead_email";
export const ATTR_MAX_AGE_SEC = 90 * 24 * 60 * 60;

const UTM_CAP = LIMITS.utm;
const PATH_CAP = 300;
const COOKIE_CHAR_CAP = 3500;
const ISO_RE = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{1,3})?Z$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PATH_RE = /^\/[A-Za-z0-9/_\-.%]*$/;

export type UtmKey = (typeof UTM_KEYS)[number];

export type Touch = {
  vid: string | null;
  utm_source: string | null;
  utm_medium: string | null;
  utm_campaign: string | null;
  utm_term: string | null;
  utm_content: string | null;
  first_touch_at: string;
  landing_path: string;
};

export type Attribution = {
  vid: string | null;
  utm: Partial<Record<UtmKey, string>>;
  first_touch_at: string | null;
  landing_path: string | null;
};

export type CookieDecision = {
  first: Touch | null;
  last: Touch | null;
  setFirst: boolean;
  setLast: boolean;
};

export function isVideoId(value: unknown): value is string {
  return typeof value === "string" && VID_RE.test(value);
}

function cleanText(value: unknown, max: number): string | null {
  if (typeof value !== "string") return null;
  const clean = value.replace(/[\u0000-\u001F\u007F]/g, "").trim();
  if (!clean) return null;
  return clean.slice(0, max);
}

export function normalizeLandingPath(value: unknown): string {
  if (typeof value !== "string") return "/";
  const cut = value.split("?")[0]?.split("#")[0] ?? "";
  if (!cut.startsWith("/") || cut.startsWith("//") || cut.includes("..")) return "/";
  if (!PATH_RE.test(cut)) return "/";
  return cut.slice(0, PATH_CAP);
}

function parseIso(value: unknown, nowMs: number): string | null {
  if (typeof value !== "string" || !ISO_RE.test(value)) return null;
  const t = Date.parse(value);
  if (!Number.isFinite(t)) return null;
  if (t > nowMs + 5 * 60_000) return null;
  return value;
}

export function isExpired(touch: Touch, nowMs: number): boolean {
  const t = Date.parse(touch.first_touch_at);
  if (!Number.isFinite(t)) return true;
  if (t > nowMs + 5 * 60_000) return true;
  return nowMs - t >= ATTR_MAX_AGE_SEC * 1000;
}

function touchFromParts(
  raw: Partial<Record<UtmKey | "vid" | "first_touch_at" | "landing_path", unknown>>,
  nowMs: number,
  requireTime: boolean,
): Touch | null {
  const utm_source = cleanText(raw.utm_source, UTM_CAP);
  const utm_medium = cleanText(raw.utm_medium, UTM_CAP);
  const utm_campaign = cleanText(raw.utm_campaign, UTM_CAP);
  const utm_term = cleanText(raw.utm_term, UTM_CAP);
  const utmContentRaw = cleanText(raw.utm_content, UTM_CAP);
  const explicitVid = raw.vid === undefined ? null : isVideoId(raw.vid) ? raw.vid : null;
  if (raw.vid !== undefined && raw.vid !== null && raw.vid !== "" && !isVideoId(raw.vid)) {
    // A present but illegal vid rejects the whole touch. Capped utm text is not a vid.
    if (typeof raw.vid === "string") return null;
  }
  const vid = explicitVid ?? (isVideoId(utmContentRaw) ? utmContentRaw : null);
  const utm_content = utmContentRaw;
  const hasUtm = Boolean(utm_source || utm_medium || utm_campaign || utm_term || utm_content);
  if (!vid && !hasUtm) return null;
  const stamped = parseIso(raw.first_touch_at, nowMs) ?? (requireTime ? null : new Date(nowMs).toISOString());
  if (!stamped) return null;
  return {
    vid,
    utm_source,
    utm_medium,
    utm_campaign,
    utm_term,
    utm_content,
    first_touch_at: stamped,
    landing_path: normalizeLandingPath(raw.landing_path),
  };
}

export function incomingFromSearch(params: URLSearchParams, landingPath: string, nowMs: number): Touch | null {
  const raw: Record<string, unknown> = { landing_path: landingPath };
  for (const key of UTM_KEYS) raw[key] = params.get(key) ?? undefined;
  return touchFromParts(raw, nowMs, false);
}

export function touchFromVideo(vid: string, landingPath: string, nowMs: number, platform = "onsite"): Touch | null {
  if (!isVideoId(vid)) return null;
  const source = cleanText(platform, UTM_CAP) ?? "onsite";
  return {
    vid,
    utm_source: source,
    utm_medium: "video",
    utm_campaign: null,
    utm_term: null,
    utm_content: vid,
    first_touch_at: new Date(nowMs).toISOString(),
    landing_path: normalizeLandingPath(landingPath),
  };
}

export function encodeTouch(touch: Touch): string {
  const json = JSON.stringify(touch);
  const bytes = new TextEncoder().encode(json);
  let bin = "";
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

export function decodeTouch(raw: string | null | undefined, nowMs = Date.now()): Touch | null {
  if (!raw || raw.length > COOKIE_CHAR_CAP) return null;
  const trimmed = raw.trim();
  try {
    const pad = trimmed.replace(/-/g, "+").replace(/_/g, "/");
    const padded = pad + "=".repeat((4 - (pad.length % 4)) % 4);
    const bin = atob(padded);
    const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
    const parsed = JSON.parse(new TextDecoder().decode(bytes)) as unknown;
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return null;
    const row = parsed as Record<string, unknown>;
    for (const key of UTM_KEYS) {
      const value = row[key];
      if (value !== null && value !== undefined && (typeof value !== "string" || value.length > UTM_CAP)) return null;
    }
    if (row.landing_path !== undefined && (typeof row.landing_path !== "string" || row.landing_path.length > PATH_CAP)) {
      return null;
    }
    return touchFromParts(
      {
        vid: row.vid,
        utm_source: row.utm_source,
        utm_medium: row.utm_medium,
        utm_campaign: row.utm_campaign,
        utm_term: row.utm_term,
        utm_content: row.utm_content,
        first_touch_at: row.first_touch_at,
        landing_path: row.landing_path,
      },
      nowMs,
      true,
    );
  } catch {
    return null;
  }
}

export function decideAttribution(
  firstRaw: string | null | undefined,
  lastRaw: string | null | undefined,
  incoming: Touch | null,
  nowMs: number,
): CookieDecision {
  const stored = decodeTouch(firstRaw, nowMs);
  const fresh = stored && !isExpired(stored, nowMs) ? stored : null;
  const last = decodeTouch(lastRaw, nowMs);
  if (!incoming) return { first: fresh, last, setFirst: false, setLast: false };
  if (fresh) return { first: fresh, last: incoming, setFirst: false, setLast: true };
  return { first: incoming, last: incoming, setFirst: true, setLast: true };
}

export function attributionFromTouch(touch: Touch | null): Attribution | null {
  if (!touch) return null;
  const utm: Attribution["utm"] = {};
  for (const key of UTM_KEYS) {
    const value = touch[key];
    if (value) utm[key] = value;
  }
  return {
    vid: touch.vid,
    utm,
    first_touch_at: touch.first_touch_at,
    landing_path: touch.landing_path,
  };
}

function utmFromUnknown(source: unknown): Partial<Record<UtmKey, string>> {
  if (!source || typeof source !== "object" || Array.isArray(source)) return {};
  const row = source as Record<string, unknown>;
  const utm: Partial<Record<UtmKey, string>> = {};
  for (const key of UTM_KEYS) {
    const value = cleanText(row[key], UTM_CAP);
    if (value) utm[key] = value;
  }
  return utm;
}

export function attributionFromBody(body: unknown, nowMs = Date.now()): Attribution | null {
  if (!body || typeof body !== "object" || Array.isArray(body)) return null;
  const row = body as Record<string, unknown>;
  const nested = row.attribution && typeof row.attribution === "object" && !Array.isArray(row.attribution)
    ? (row.attribution as Record<string, unknown>)
    : null;
  const utm = {
    ...utmFromUnknown(row.utm),
    ...utmFromUnknown(nested?.utm),
    ...utmFromUnknown(nested),
  };
  const vidRaw = nested?.vid ?? row.vid;
  const touch = touchFromParts(
    {
      ...utm,
      ...(isVideoId(vidRaw) ? { vid: vidRaw } : {}),
      first_touch_at: nested?.first_touch_at ?? row.first_touch_at,
      landing_path: nested?.landing_path ?? row.landing_path,
    },
    nowMs,
    false,
  );
  return attributionFromTouch(touch);
}

export function cookieValue(header: string | null, name: string): string | null {
  if (!header) return null;
  for (const part of header.split(";")) {
    const piece = part.trim();
    const eq = piece.indexOf("=");
    if (eq === -1) continue;
    if (piece.slice(0, eq) !== name) continue;
    const value = piece.slice(eq + 1);
    try {
      return decodeURIComponent(value);
    } catch {
      return value;
    }
  }
  return null;
}

/** Cookie first-touch wins. Otherwise the validated body, which itself falls back to URL utm fields. */
export function resolveAttribution(cookieHeader: string | null, body: unknown, nowMs = Date.now()): Attribution | null {
  const stored = decodeTouch(cookieValue(cookieHeader, FIRST_TOUCH_COOKIE), nowMs);
  if (stored && !isExpired(stored, nowMs)) return attributionFromTouch(stored);
  return attributionFromBody(body, nowMs);
}

export function utmRecord(attr: Attribution | null): Partial<Record<UtmKey, string>> {
  if (!attr) return {};
  const utm: Partial<Record<UtmKey, string>> = {};
  for (const key of UTM_KEYS) {
    const value = attr.utm[key];
    if (value) utm[key] = value;
  }
  return utm;
}

export function leadWithAttribution(cookieHeader: string | null, body: unknown, lead: LeadInput, nowMs = Date.now()): LeadInput {
  const stored = decodeTouch(cookieValue(cookieHeader, FIRST_TOUCH_COOKIE), nowMs);
  const cookieFresh = stored && !isExpired(stored, nowMs) ? attributionFromTouch(stored) : null;
  const attr = cookieFresh ?? attributionFromBody(body, nowMs);
  if (!attr) return { ...lead, attribution: null };
  if (cookieFresh) return { ...lead, utm: utmRecord(attr), attribution: attr };
  return { ...lead, utm: { ...lead.utm, ...utmRecord(attr) }, attribution: attr };
}

export function readLeadEmail(cookieHeader: string | null): string | null {
  const raw = cookieValue(cookieHeader, LEAD_EMAIL_COOKIE);
  if (!raw) return null;
  const email = raw.trim().toLowerCase();
  if (email.length > LIMITS.email || !EMAIL_RE.test(email)) return null;
  return email;
}

export type StripeAttribution = {
  video_id: string | null;
  utm_source: string | null;
  utm_medium: string | null;
  utm_campaign: string | null;
  utm_term: string | null;
  utm_content: string | null;
  first_touch_at: string | null;
  lead_email: string | null;
};

export function stripeAttributionMetadata(attr: Attribution | null, leadEmail: string | null): Record<string, string> {
  const out: Record<string, string> = {};
  if (attr?.vid && isVideoId(attr.vid)) out.video_id = attr.vid;
  if (attr) {
    for (const key of UTM_KEYS) {
      const value = attr.utm[key];
      if (value) out[key] = value.slice(0, UTM_CAP);
    }
    if (attr.first_touch_at && ISO_RE.test(attr.first_touch_at)) out.first_touch_at = attr.first_touch_at;
  }
  if (leadEmail) {
    const email = leadEmail.trim().toLowerCase();
    if (email.length <= LIMITS.email && EMAIL_RE.test(email)) out.lead_email = email;
  }
  return out;
}

export function readStripeAttribution(
  metadata: Record<string, string | undefined> | null | undefined,
): StripeAttribution {
  const meta = metadata ?? {};
  const utm = utmFromUnknown(meta);
  const video = isVideoId(meta.video_id) ? meta.video_id : isVideoId(utm.utm_content) ? utm.utm_content : null;
  const first = typeof meta.first_touch_at === "string" && ISO_RE.test(meta.first_touch_at) ? meta.first_touch_at : null;
  const emailRaw = typeof meta.lead_email === "string" ? meta.lead_email.trim().toLowerCase() : "";
  const lead_email = emailRaw && emailRaw.length <= LIMITS.email && EMAIL_RE.test(emailRaw) ? emailRaw : null;
  return {
    video_id: video,
    utm_source: utm.utm_source ?? null,
    utm_medium: utm.utm_medium ?? null,
    utm_campaign: utm.utm_campaign ?? null,
    utm_term: utm.utm_term ?? null,
    utm_content: utm.utm_content ?? null,
    first_touch_at: first,
    lead_email,
  };
}

export function checkoutAttributionFromCookies(cookieHeader: string | null, nowMs = Date.now()): Record<string, string> {
  return stripeAttributionMetadata(resolveAttribution(cookieHeader, null, nowMs), readLeadEmail(cookieHeader));
}

export function attributionNoteLines(attr: Attribution | null | undefined): string[] {
  if (!attr) return [];
  const lines: string[] = [];
  if (attr.vid) lines.push(`Video ID: ${attr.vid}`);
  if (attr.first_touch_at) lines.push(`First touch: ${attr.first_touch_at}`);
  return lines;
}

const FIELD_ID = /^[A-Za-z0-9]{5,80}$/;

/** GHL custom fields. Empty when the env id is missing or not a field id. */
export function ghlAttributionFields(
  attr: Attribution | null | undefined,
  env: NodeJS.ProcessEnv,
): { id: string; field_value: string }[] {
  if (!attr) return [];
  const fields: { id: string; field_value: string }[] = [];
  const video = env.GHL_FIELD_VIDEO_ID?.trim() ?? "";
  const touch = env.GHL_FIELD_FIRST_TOUCH_AT?.trim() ?? "";
  if (FIELD_ID.test(video) && attr.vid) fields.push({ id: video, field_value: attr.vid });
  if (FIELD_ID.test(touch) && attr.first_touch_at) fields.push({ id: touch, field_value: attr.first_touch_at });
  return fields;
}

export function ghlAttributionSource(utm: Partial<Record<UtmKey, string>>): {
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  utmTerm?: string;
  utmContent?: string;
} | undefined {
  if (!Object.keys(utm).length) return undefined;
  return {
    utmSource: utm.utm_source,
    utmMedium: utm.utm_medium,
    utmCampaign: utm.utm_campaign,
    utmTerm: utm.utm_term,
    utmContent: utm.utm_content,
  };
}

function readDocumentCookie(name: string): string | null {
  if (typeof document === "undefined") return null;
  for (const part of document.cookie.split(";")) {
    const piece = part.trim();
    const eq = piece.indexOf("=");
    if (eq === -1) continue;
    if (piece.slice(0, eq) !== name) continue;
    const value = piece.slice(eq + 1);
    try {
      return decodeURIComponent(value);
    } catch {
      return value;
    }
  }
  return null;
}

function writeDocumentCookie(name: string, value: string): void {
  if (typeof document === "undefined") return;
  document.cookie = `${name}=${value}; Path=/; Max-Age=${ATTR_MAX_AGE_SEC}; SameSite=Lax; Secure`;
}

export function persistDecision(decision: CookieDecision): void {
  if (decision.setFirst && decision.first) writeDocumentCookie(FIRST_TOUCH_COOKIE, encodeTouch(decision.first));
  if (decision.setLast && decision.last) writeDocumentCookie(LAST_TOUCH_COOKIE, encodeTouch(decision.last));
}

export function readBrowserAttribution(
  urlUtm: Partial<Record<UtmKey, string>> = {},
  nowMs = Date.now(),
): Attribution | null {
  if (typeof document !== "undefined") {
    const stored = decodeTouch(readDocumentCookie(FIRST_TOUCH_COOKIE), nowMs);
    if (stored && !isExpired(stored, nowMs)) return attributionFromTouch(stored);
  }
  const touch = touchFromParts({ ...urlUtm }, nowMs, false);
  return attributionFromTouch(touch);
}

export function clientLeadAttribution(urlUtm: Partial<Record<UtmKey, string>>): {
  utm: Partial<Record<UtmKey, string>>;
  attribution: Attribution | null;
} {
  const attribution = readBrowserAttribution(urlUtm);
  if (!attribution) return { utm: urlUtm, attribution: null };
  return { utm: utmRecord(attribution), attribution };
}

export function recordVideoInteraction(vid: string, landingPath: string, platform?: string | null, nowMs = Date.now()): void {
  const incoming = touchFromVideo(vid, landingPath, nowMs, platform || "onsite");
  if (!incoming) return;
  const decision = decideAttribution(
    readDocumentCookie(FIRST_TOUCH_COOKIE),
    readDocumentCookie(LAST_TOUCH_COOKIE),
    incoming,
    nowMs,
  );
  persistDecision(decision);
}

export function captureLandingAttribution(href: string, nowMs = Date.now()): void {
  let url: URL;
  try {
    url = new URL(href, "https://pragvance.ai");
  } catch {
    return;
  }
  const incoming = incomingFromSearch(url.searchParams, url.pathname, nowMs);
  const decision = decideAttribution(
    readDocumentCookie(FIRST_TOUCH_COOKIE),
    readDocumentCookie(LAST_TOUCH_COOKIE),
    incoming,
    nowMs,
  );
  persistDecision(decision);
}

export function appendUtmContent(href: string, vid: string | null | undefined): string {
  if (!vid || !isVideoId(vid)) return href;
  try {
    const url = new URL(href);
    if (url.searchParams.get("utm_content")) return href;
    url.searchParams.set("utm_content", vid);
    return url.toString();
  } catch {
    return href;
  }
}
