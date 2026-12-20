import { randomUUID } from "node:crypto";
import { readStripeAttribution } from "@/lib/attribution";
import { giftCheckoutEnabled, giftMetadata, validateGiftCheckout } from "@/lib/checkout/gift.server";
import { checkoutEnabled, isBookingProduct, isProductKey } from "@/lib/checkout/products";
import { agentBySlug, type Agent } from "@/lib/agents-a-la-carte";
import { WHOP_APP, isWhopPlanKey, readWhopEnvironment, type WhopPlanKey } from "./catalog";
import {
  createCheckoutConfiguration,
  createHourlyInvoice,
  WHOP_VARIANT_DESCRIPTION_MAX,
  WHOP_VARIANT_TITLE_MAX,
  type WhopFetch,
} from "./client.server";
import { readWhopApiKey } from "./env";
import { giftPlanKey, planIdFor } from "./plans";

type Json = { status: number; body: Record<string, unknown> };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_HOURS = 100;
const KIT_DOLLARS = 99;
const MAX_KIT_BUNDLE = 20;
const AGENT_KIT_PRODUCT_ID = "prod_KYagnW8WeBs0W";

export type WhopCheckoutDeps = {
  env?: NodeJS.ProcessEnv;
  siteUrl: () => string;
  attribution?: Record<string, string | undefined> | null;
  fetchImpl?: WhopFetch;
  checkoutRef?: string;
};

function defaultFetch(): WhopFetch {
  return async (input, init) => {
    const response = await fetch(input, init);
    return { ok: response.ok, status: response.status, json: () => response.json() };
  };
}

function cleanUser(value: unknown): string {
  if (typeof value !== "string") return "";
  const trimmed = value.replace(/[\u0000-\u001F]/g, "").trim();
  if (!trimmed || trimmed.length > 200) return "";
  return trimmed;
}

function metadataFrom(base: Record<string, string>, attribution: Record<string, string | undefined> | null | undefined): Record<string, string> {
  const read = readStripeAttribution(attribution ?? undefined);
  const extra: Record<string, string> = {};
  if (read.video_id) extra.video_id = read.video_id;
  for (const key of ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"] as const) {
    const value = read[key];
    if (value) extra[key] = value;
  }
  if (read.first_touch_at) extra.first_touch_at = read.first_touch_at;
  if (read.lead_email) extra.lead_email = read.lead_email;
  return { ...base, ...extra };
}

function buyerUser(raw: unknown, attribution: Record<string, string | undefined> | null | undefined): string {
  const body = raw && typeof raw === "object" ? (raw as Record<string, unknown>) : {};
  const explicit = cleanUser(body.user);
  if (explicit) return explicit;
  const email = cleanUser(body.email);
  if (email && EMAIL.test(email)) return email.toLowerCase();
  const lead = readStripeAttribution(attribution ?? undefined).lead_email;
  return lead ?? "";
}

function parseHours(raw: unknown): number | null {
  const body = raw && typeof raw === "object" ? (raw as Record<string, unknown>) : {};
  const value = body.quantity ?? body.hours;
  if (typeof value === "number" && Number.isInteger(value) && value >= 1 && value <= MAX_HOURS) return value;
  if (typeof value === "string" && /^\d+$/.test(value.trim())) {
    const parsed = Number(value.trim());
    if (parsed >= 1 && parsed <= MAX_HOURS) return parsed;
  }
  return null;
}

function redirectFor(site: string, product: WhopPlanKey, ref: string): string {
  if (isProductKey(product) && isBookingProduct(product)) return `${site}/access/book?session_id=whop_${ref}`;
  if (product.startsWith("gift_")) return `${site}/gift?checkout=success`;
  if (product === "agent_kit") return `${site}/access/kits?session_id=whop_${ref}`;
  if (product === "agent_setup_call") return `${site}/agents-a-la-carte?checkout=success`;
  if (product === "my_briefing") return `${site}/apps?checkout=success`;
  return `${site}/pricing?checkout=success`;
}

/** Known kit slug and title only. Unknown or missing slugs are dropped. */
function agentCheckoutFields(raw: unknown, product: WhopPlanKey): Record<string, string> {
  if (product !== "agent_kit" && product !== "agent_setup_call") return {};
  const body = raw && typeof raw === "object" ? (raw as Record<string, unknown>) : {};
  const slug = typeof body.agent_slug === "string" ? body.agent_slug.trim() : "";
  const agent = agentBySlug(slug);
  if (!agent) return {};
  return { agent_slug: agent.slug, agent_name: agent.title };
}

/** Null when agent_slugs is absent. Unknown slugs and duplicates are dropped. */
function selectedKitAgents(raw: unknown): Agent[] | null {
  const body = raw && typeof raw === "object" ? (raw as Record<string, unknown>) : {};
  if (!Array.isArray(body.agent_slugs)) return null;
  const seen = new Set<string>();
  const agents: Agent[] = [];
  for (const item of body.agent_slugs) {
    if (typeof item !== "string") continue;
    const slug = item.trim();
    if (!slug || seen.has(slug)) continue;
    const agent = agentBySlug(slug);
    if (!agent) continue;
    seen.add(agent.slug);
    agents.push(agent);
    if (agents.length >= MAX_KIT_BUNDLE) break;
  }
  return agents;
}

function kitBundleFields(agents: Agent[]): Record<string, string> {
  return {
    kit_count: String(agents.length),
    agent_slugs: agents.map((agent) => agent.slug).join(","),
    agent_names: agents.map((agent) => agent.title).join(", ").slice(0, 450),
  };
}

/** Customer-visible Whop copy. Title max 80; description max 1000 and always lists every name. */
export function kitCheckoutCopy(agents: readonly Agent[]): { title: string; description: string } {
  const names = agents.map((agent) => agent.title);
  const list = names.join(", ");
  const count = names.length;
  const description = (count === 1 ? `Selected kit: ${list}` : `Selected kits (${count}): ${list}`).slice(
    0,
    WHOP_VARIANT_DESCRIPTION_MAX,
  );
  const prefixed = count === 1 ? `Pragvance Agent Kit: ${list}` : `Pragvance Agent Kits (${count}): ${list}`;
  let title = prefixed;
  if (prefixed.length > WHOP_VARIANT_TITLE_MAX) {
    title =
      list.length <= WHOP_VARIANT_TITLE_MAX
        ? list
        : count === 1
          ? list.slice(0, WHOP_VARIANT_TITLE_MAX)
          : `Pragvance Agent Kits (${count})`;
  }
  return { title: title.slice(0, WHOP_VARIANT_TITLE_MAX), description };
}

/** Named kits from agent_slugs, or a single agent_slug from a detail-page CTA. */
function namedKitAgents(raw: unknown, kitAgents: Agent[] | null): Agent[] | null {
  if (kitAgents) return kitAgents.length > 0 ? kitAgents : null;
  const fields = agentCheckoutFields(raw, "agent_kit");
  const agent = fields.agent_slug ? agentBySlug(fields.agent_slug) : undefined;
  return agent ? [agent] : null;
}

function whopEnv(env: NodeJS.ProcessEnv): { apiKey: string; accountId: string; environment: "sandbox" | "production" } | null {
  const apiKey = readWhopApiKey(env);
  const accountId = env.WHOP_ACCOUNT_ID?.trim() ?? "";
  const environment = readWhopEnvironment(env);
  if (!apiKey || !accountId || !environment) return null;
  return { apiKey, accountId, environment };
}

/** POST { product, quantity? } -> { url } or a draft hourly invoice. Client prices are ignored. */
export async function handleWhopCheckout(raw: unknown, deps: WhopCheckoutDeps): Promise<Json> {
  const env = deps.env ?? process.env;
  const product = raw && typeof raw === "object" ? (raw as { product?: unknown }).product : undefined;
  if (!isWhopPlanKey(product)) return { status: 400, body: { error: "Unknown product" } };
  if (!checkoutEnabled(env)) return { status: 403, body: { error: "Checkout is not enabled" } };

  const configured = whopEnv(env);
  if (!configured) return { status: 503, body: { error: "Checkout not configured" } };

  const kitAgents = product === "agent_kit" ? selectedKitAgents(raw) : null;
  if (kitAgents && kitAgents.length === 0) {
    return { status: 400, body: { error: "Select at least one valid agent kit" } };
  }
  const namedKits = product === "agent_kit" ? namedKitAgents(raw, kitAgents) : null;
  const bundleKits = kitAgents && kitAgents.length >= 2 ? kitAgents : null;
  const planId = planIdFor(configured.environment, product);
  if (!namedKits && !planId) return { status: 503, body: { error: "Price not configured" } };

  let site: string;
  try {
    site = deps.siteUrl();
  } catch {
    return { status: 503, body: { error: "Checkout not configured" } };
  }

  const ref = deps.checkoutRef?.trim() || randomUUID();
  const user = buyerUser(raw, deps.attribution);
  const kitFields =
    kitAgents && kitAgents.length === 1
      ? {
          agent_slug: kitAgents[0].slug,
          agent_name: kitAgents[0].title,
          ...kitBundleFields(kitAgents),
        }
      : bundleKits
        ? kitBundleFields(bundleKits)
        : agentCheckoutFields(raw, product);
  const metadata = metadataFrom(
    {
      app: WHOP_APP,
      user,
      product,
      checkout_ref: ref,
      ...kitFields,
    },
    deps.attribution,
  );
  const fetchImpl = deps.fetchImpl ?? defaultFetch();

  if (product === "hourly_consult") {
    const hours = parseHours(raw);
    if (!hours) return { status: 400, body: { error: "Quantity must be a whole number of hours" } };
    const email = user.includes("@") ? user : "";
    if (!EMAIL.test(email)) return { status: 400, body: { error: "Email is required" } };
    if (!planId) return { status: 503, body: { error: "Price not configured" } };
    const invoice = await createHourlyInvoice(
      {
        ...configured,
        planId,
        email,
        hours,
        metadata: { ...metadata, quantity: String(hours) },
      },
      fetchImpl,
    );
    return { status: 200, body: { invoice_id: invoice.id, status: invoice.status || "draft" } };
  }

  if (namedKits) {
    const copy = kitCheckoutCopy(namedKits);
    const checkout = await createCheckoutConfiguration(
      {
        ...configured,
        inlineVariant: {
          ...(configured.environment === "production" ? { productId: AGENT_KIT_PRODUCT_ID } : {}),
          title: copy.title,
          description: copy.description,
          initialPrice: namedKits.length * KIT_DOLLARS,
        },
        redirectUrl: redirectFor(site, product, ref),
        metadata,
      },
      fetchImpl,
    );
    return { status: 200, body: { url: checkout.purchaseUrl } };
  }

  if (!planId) return { status: 503, body: { error: "Price not configured" } };
  const checkout = await createCheckoutConfiguration(
    {
      ...configured,
      planId,
      redirectUrl: redirectFor(site, product, ref),
      metadata,
    },
    fetchImpl,
  );
  return { status: 200, body: { url: checkout.purchaseUrl } };
}

/** Gift checkout on the Whop rail. Same request body as the Stripe gift handler. */
export async function handleWhopGiftCheckout(raw: unknown, deps: WhopCheckoutDeps): Promise<Json> {
  const env = deps.env ?? process.env;
  const parsed = validateGiftCheckout(raw);
  if (!parsed.ok) return { status: 400, body: { error: parsed.error } };
  if (!giftCheckoutEnabled(env)) return { status: 403, body: { error: "Checkout is not enabled" } };
  // Split-pay gift plans are catalog ids on this rail. STRIPE_GIFT_INSTALLMENTS_ENABLED gates Stripe only.

  const configured = whopEnv(env);
  if (!configured) return { status: 503, body: { error: "Checkout not configured" } };
  const planKey = giftPlanKey(parsed.value.tier, parsed.value.plan);
  const planId = planKey ? planIdFor(configured.environment, planKey) : null;
  if (!planKey || !planId) return { status: 503, body: { error: "Price not configured" } };

  let site: string;
  try {
    site = deps.siteUrl();
  } catch {
    return { status: 503, body: { error: "Checkout not configured" } };
  }

  const ref = deps.checkoutRef?.trim() || randomUUID();
  const gift = giftMetadata(parsed.value);
  const giftFields: Record<string, string> = {};
  for (const [key, value] of Object.entries(gift)) {
    if (typeof value === "string" && value) giftFields[key] = value;
  }
  const metadata = metadataFrom(
    {
      app: WHOP_APP,
      user: buyerUser(raw, deps.attribution),
      product: planKey,
      checkout_ref: ref,
      ...giftFields,
    },
    deps.attribution,
  );

  const checkout = await createCheckoutConfiguration(
    {
      ...configured,
      planId,
      redirectUrl: `${site}/gift?checkout=success`,
      metadata,
    },
    deps.fetchImpl ?? defaultFetch(),
  );
  return { status: 200, body: { url: checkout.purchaseUrl } };
}
