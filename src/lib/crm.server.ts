import type { LeadInput } from "./lead";
import type { ProductKey } from "./checkout/products";
import { paidCheckoutNote, paidTags, safeLogDetail, stripeMajorUnits } from "./checkout/paid";
import {
  ASSESSMENT_SOURCE,
  assessmentLeadNote,
  assessmentLeadTags,
  type AssessmentLead,
} from "./assessment-lead";
import { claimOnce, getJson, release, setJson } from "./kv.server";
import { attributionNoteLines, ghlAttributionFields, ghlAttributionSource } from "./attribution";
import { recordLeadTouch } from "./touchpoints.server";

const API = "https://services.leadconnectorhq.com";
const VERSION = "2021-07-28";
const OFFER_FIELD_ID = "ptTwJX1zKJGm2BAIkQVM";
const LEAD_TAG = "New - Lead";
/** Pragvance Offers pipeline, stage "Done-for-You Deposit Paid". */
const DEPOSIT_PIPELINE_ID = "qANySPz5tWWLCHiyQ5kW";
const DEPOSIT_STAGE_ID = "de73dc18-c7df-4b1b-b772-855976cb6423";
/** Per-request cap so a slow CRM cannot hang the lead form or a webhook. */
const CALL_TIMEOUT_MS = 8_000;
/** Whole paid-sync budget, under Stripe's webhook timeout. */
const PAID_BUDGET_MS = 12_000;
const CRM_LOCK_TTL_SEC = 30;
const CONTACT_ID = /^[A-Za-z0-9]{5,64}$/;

function headers(token: string) {
  return {
    Authorization: `Bearer ${token}`,
    Version: VERSION,
    "Content-Type": "application/json",
    Accept: "application/json",
  };
}

function ghlPost(token: string, path: string, body: unknown, timeoutMs: number): Promise<Response> {
  return fetch(`${API}${path}`, {
    method: "POST",
    headers: headers(token),
    body: JSON.stringify(body),
    cache: "no-store",
    signal: AbortSignal.timeout(timeoutMs),
  });
}

async function requireOk(res: Response, step: string, sessionId?: string): Promise<void> {
  if (res.ok) return;
  await res.body?.cancel().catch(() => undefined);
  const where = sessionId ? ` session=${sessionId}` : "";
  throw new Error(`ghl ${step} ${res.status}${where}`);
}

function crmConfig(): { token: string; locationId: string } | null {
  const token = process.env.GHL_PRIVATE_TOKEN?.trim();
  const locationId = process.env.GHL_LOCATION_ID?.trim();
  if (!token || !locationId) return null;
  return { token, locationId };
}

function nameFields(name: string | null): { name?: string; firstName?: string; lastName?: string } {
  if (!name) return {};
  const [firstName, ...rest] = name.split(/\s+/).filter(Boolean);
  if (!firstName) return {};
  const lastName = rest.join(" ");
  return { name, firstName, ...(lastName ? { lastName } : {}) };
}

export type GhlPost = (
  path: string,
  body: unknown,
  timeoutMs: number,
) => Promise<{
  ok: boolean;
  status: number;
  text: () => Promise<string>;
  json: () => Promise<{ contact?: { id?: string } } | null>;
}>;

/** Upsert body for a contact-form lead. Location id is the caller's AI Workforce location. */
export function contactLeadUpsert(lead: LeadInput, locationId: string, env: NodeJS.ProcessEnv = process.env) {
  const customFields = [
    { id: OFFER_FIELD_ID, field_value: lead.offer },
    ...ghlAttributionFields(lead.attribution, env),
  ];
  return {
    locationId,
    ...nameFields(lead.name),
    email: lead.email,
    source:
      lead.source === "ai-audit"
        ? "ai-audit"
        : lead.utm.utm_source
          ? `pragvance.ai (${lead.utm.utm_source})`
          : "pragvance.ai contact form",
    customFields,
    attributionSource: ghlAttributionSource(lead.utm),
  };
}

export function contactLeadNote(lead: LeadInput): string {
  const utmLines = Object.entries(lead.utm).map(([k, v]) => `${k}: ${v}`);
  return [
    `Offer: ${lead.offer}`,
    lead.source && `Source: ${lead.source}`,
    lead.building && `What they're building: ${lead.building}`,
    lead.message && `Message: ${lead.message}`,
    ...utmLines,
    ...attributionNoteLines(lead.attribution),
  ].filter(Boolean).join("\n\n");
}

export async function sendLeadToCrm(
  lead: LeadInput,
  deps?: { env?: NodeJS.ProcessEnv; post?: GhlPost; recordTouch?: (lead: LeadInput) => Promise<void> },
): Promise<string> {
  await (deps?.recordTouch ?? ((item: LeadInput) => recordLeadTouch({
    channel: "contact",
    email: item.email,
    attribution: item.attribution,
  })))(lead);
  const env = deps?.env ?? process.env;
  const token = env.GHL_PRIVATE_TOKEN?.trim();
  const locationId = env.GHL_LOCATION_ID?.trim();
  if (!token || !locationId) throw new Error("CRM env not configured");
  const post: GhlPost = deps?.post ?? (async (path, body, timeoutMs) => {
    const res = await ghlPost(token, path, body, timeoutMs);
    return {
      ok: res.ok,
      status: res.status,
      text: () => res.text(),
      json: async () => {
        try {
          return (await res.json()) as { contact?: { id?: string } } | null;
        } catch {
          return null;
        }
      },
    };
  });
  const res = await post("/contacts/upsert", contactLeadUpsert(lead, locationId, env), CALL_TIMEOUT_MS);
  if (!res.ok) throw new Error(`upsert ${res.status}: ${(await res.text()).slice(0, 300)}`);
  const id: string | undefined = (await res.json())?.contact?.id;
  if (!id) throw new Error("upsert returned no contact id");

  const tags = lead.source === "ai-audit" ? [LEAD_TAG, "ai-audit"] : [LEAD_TAG];
  const tagRes = await post(`/contacts/${id}/tags`, { tags }, CALL_TIMEOUT_MS);
  if (!tagRes.ok) throw new Error(`tags ${tagRes.status}: ${(await tagRes.text()).slice(0, 300)}`);

  const noteRes = await post(`/contacts/${id}/notes`, { body: contactLeadNote(lead) }, CALL_TIMEOUT_MS);
  if (!noteRes.ok) {
    await noteRes.text().catch(() => "");
    console.error("[lead] note failed", noteRes.status);
  }
  return id;
}

export type PaidCrmInput = {
  sessionId: string;
  email: string;
  name: string | null;
  productKey: ProductKey;
  amountTotal: number | null;
  currency: string | null;
};

type CrmMarker = { at: string };

/**
 * Upsert the buyer, add the paid tags, and add one note.
 * A Done-for-You deposit also opens one opportunity in Pragvance Offers.
 * Returns "skipped" when GHL env is unset (caller still returns 200).
 * Throws when GHL fails after the env is present. The caller must not treat
 * that as success: the marker is set only after the note lands, so a retry
 * can write the note that never landed. The opportunity marker is set as
 * soon as that create succeeds, so the retry does not open a second one.
 */
export async function syncPaidCheckoutToCrm(input: PaidCrmInput): Promise<"recorded" | "skipped"> {
  const cfg = crmConfig();
  if (!cfg) {
    console.warn("[crm] paid contact skipped: GHL_PRIVATE_TOKEN or GHL_LOCATION_ID unset");
    return "skipped";
  }

  const markerKey = `crm:${input.sessionId}`;
  if (await getJson<CrmMarker>(markerKey)) return "recorded";

  const lockKey = `crm:lock:${input.sessionId}`;
  if (!(await claimOnce(lockKey, CRM_LOCK_TTL_SEC))) {
    throw new Error(`crm sync busy session=${input.sessionId}`);
  }

  const budget = Date.now() + PAID_BUDGET_MS;
  const post = (path: string, body: unknown) => {
    const left = budget - Date.now();
    if (left < 500) throw new Error(`ghl timeout session=${input.sessionId}`);
    return ghlPost(cfg.token, path, body, Math.min(CALL_TIMEOUT_MS, left));
  };

  try {
    if (await getJson<CrmMarker>(markerKey)) return "recorded";

    const res = await post("/contacts/upsert", {
      locationId: cfg.locationId,
      email: input.email,
      source: "pragvance.ai checkout",
      ...nameFields(input.name),
    });
    await requireOk(res, "upsert", input.sessionId);
    const id: unknown = (await res.json())?.contact?.id;
    if (typeof id !== "string" || !CONTACT_ID.test(id)) {
      throw new Error(`ghl upsert returned no contact id session=${input.sessionId}`);
    }

    const tagRes = await post(`/contacts/${id}/tags`, { tags: paidTags(input.productKey) });
    await requireOk(tagRes, "tags", input.sessionId);

    if (input.productKey === "done_for_you_deposit") {
      const oppKey = `crm-opp:${input.sessionId}`;
      if (!(await getJson<CrmMarker>(oppKey))) {
        const monetaryValue = stripeMajorUnits(input.amountTotal, input.currency);
        const oppRes = await post("/opportunities/", {
          locationId: cfg.locationId,
          pipelineId: DEPOSIT_PIPELINE_ID,
          pipelineStageId: DEPOSIT_STAGE_ID,
          name: "Done-for-You deposit",
          status: "open",
          contactId: id,
          ...(monetaryValue === null ? {} : { monetaryValue }),
        });
        await requireOk(oppRes, "opportunity", input.sessionId);
        await oppRes.body?.cancel().catch(() => undefined);
        await setJson(oppKey, { at: new Date().toISOString() } satisfies CrmMarker);
      }
    }

    const noteRes = await post(`/contacts/${id}/notes`, {
      body: paidCheckoutNote({
        amountTotal: input.amountTotal,
        currency: input.currency,
        productKey: input.productKey,
        sessionId: input.sessionId,
      }),
    });
    await requireOk(noteRes, "note", input.sessionId);

    await setJson(markerKey, { at: new Date().toISOString() } satisfies CrmMarker);
    return "recorded";
  } finally {
    await release(lockKey);
  }
}

export type CrmPostResponse = {
  ok: boolean;
  status: number;
  json: () => Promise<{ contact?: { id?: string } } | null>;
};

/** Whole AI Assessment lead write. The results screen does not wait on this. */
export const ASSESSMENT_LEAD_TIMEOUT_MS = 4_000;

/**
 * Upsert an assessment lead, tag the band, and save the score note.
 * Video custom fields are added only when their env ids are set.
 * Throws on failure; callers decide whether to keep going.
 */
export async function upsertAssessmentLead(
  input: AssessmentLead,
  deps: {
    locationId: string;
    post: (path: string, body: unknown, timeoutMs: number) => Promise<CrmPostResponse>;
    now?: () => number;
    env?: NodeJS.ProcessEnv;
  },
): Promise<void> {
  const clock = deps.now ?? Date.now;
  const budgetEnd = clock() + ASSESSMENT_LEAD_TIMEOUT_MS;
  const post = (path: string, body: unknown) => {
    const left = budgetEnd - clock();
    if (left < 200) throw new Error("ghl timeout");
    return deps.post(path, body, left);
  };

  const fields = ghlAttributionFields(input.attribution, deps.env ?? process.env);
  const noteLines = attributionNoteLines(input.attribution);
  const upsertBody: Record<string, unknown> = {
    locationId: deps.locationId,
    email: input.email,
    phone: input.phone,
    companyName: input.company,
    source: ASSESSMENT_SOURCE,
    ...nameFields(input.name),
  };
  const attributionSource = ghlAttributionSource(input.attribution?.utm ?? {});
  if (attributionSource) upsertBody.attributionSource = attributionSource;
  if (fields.length) upsertBody.customFields = fields;
  const res = await post("/contacts/upsert", upsertBody);
  if (!res.ok) throw new Error(`ghl upsert ${res.status}`);
  const id = (await res.json())?.contact?.id;
  if (typeof id !== "string" || !CONTACT_ID.test(id)) throw new Error("ghl upsert returned no contact id");

  const tagRes = await post(`/contacts/${id}/tags`, { tags: [...assessmentLeadTags(input.band)] });
  if (!tagRes.ok) throw new Error(`ghl tags ${tagRes.status}`);

  const note = noteLines.length ? `${assessmentLeadNote(input)}\n${noteLines.join("\n")}` : assessmentLeadNote(input);
  const noteRes = await post(`/contacts/${id}/notes`, { body: note });
  if (!noteRes.ok) throw new Error(`ghl note ${noteRes.status}`);
}

/** Live CRM write. Returns without throwing when GHL env is unset. */
export async function recordAssessmentLead(input: AssessmentLead): Promise<void> {
  await recordLeadTouch({
    channel: "assessment",
    email: input.email,
    attribution: input.attribution,
    at: input.submittedAt,
  });
  const cfg = crmConfig();
  if (!cfg) {
    console.warn("[crm] assessment lead skipped: GHL_PRIVATE_TOKEN or GHL_LOCATION_ID unset");
    return;
  }
  await upsertAssessmentLead(input, {
    locationId: cfg.locationId,
    post: async (path, body, timeoutMs) => {
      const res = await ghlPost(cfg.token, path, body, timeoutMs);
      if (!res.ok) await res.body?.cancel().catch(() => undefined);
      return {
        ok: res.ok,
        status: res.status,
        json: async () => {
          try {
            return (await res.json()) as { contact?: { id?: string } } | null;
          } catch {
            return null;
          }
        },
      };
    },
  });
}

/** Log and swallow CRM failures so the assessment results screen is never blocked. */
export async function runAssessmentLead(
  input: AssessmentLead,
  upsert: (input: AssessmentLead) => Promise<void>,
): Promise<void> {
  try {
    await upsert(input);
  } catch (err) {
    console.error("[crm] assessment lead failed", safeLogDetail(err));
  }
}
