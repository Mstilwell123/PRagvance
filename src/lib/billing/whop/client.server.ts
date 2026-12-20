import { randomUUID } from "node:crypto";
import { WHOP_API_VERSION_DATE, whopApiBase, type WhopEnvironment } from "./catalog";

export type WhopFetch = (input: string, init: { method: string; headers: Record<string, string>; body: string }) => Promise<{
  ok: boolean;
  status: number;
  json: () => Promise<unknown>;
}>;

export function whopRequestHeaders(apiKey: string, idempotencyKey?: string): Record<string, string> {
  const headers: Record<string, string> = {
    Authorization: `Bearer ${apiKey}`,
    "Api-Version-Date": WHOP_API_VERSION_DATE,
    "Content-Type": "application/json",
  };
  if (idempotencyKey) headers["Idempotency-Key"] = idempotencyKey;
  return headers;
}

async function whopPost(
  environment: WhopEnvironment,
  path: string,
  body: Record<string, unknown>,
  apiKey: string,
  fetchImpl: WhopFetch,
): Promise<unknown> {
  const response = await fetchImpl(`${whopApiBase(environment)}${path}`, {
    method: "POST",
    headers: whopRequestHeaders(apiKey, randomUUID()),
    body: JSON.stringify(body),
  });
  if (!response.ok) throw new Error(`whop ${path} failed status=${response.status}`);
  return response.json();
}

export type CheckoutConfigurationResult = {
  id: string;
  purchaseUrl: string;
};

/** Whop v1 inline variant title is customer-visible and capped at 80 characters. */
export const WHOP_VARIANT_TITLE_MAX = 80;
/** Whop v1 inline variant description is customer-visible and capped at 1000 characters. */
export const WHOP_VARIANT_DESCRIPTION_MAX = 1000;

export type InlineCheckoutVariant = {
  productId?: string;
  title: string;
  description?: string;
  initialPrice: number;
};

/** POST /checkout_configurations. Metadata is copied onto the payment and membership. */
export async function createCheckoutConfiguration(
  input: {
    environment: WhopEnvironment;
    apiKey: string;
    accountId: string;
    planId?: string;
    inlineVariant?: InlineCheckoutVariant;
    redirectUrl: string;
    metadata: Record<string, string>;
  },
  fetchImpl: WhopFetch,
): Promise<CheckoutConfigurationResult> {
  const request: Record<string, unknown> = {
    account_id: input.accountId,
    mode: "payment",
    redirect_url: input.redirectUrl,
    metadata: input.metadata,
  };
  if (input.inlineVariant) {
    request.variant = {
      account_id: input.accountId,
      ...(input.inlineVariant.productId ? { product_id: input.inlineVariant.productId } : {}),
      title: input.inlineVariant.title.slice(0, WHOP_VARIANT_TITLE_MAX),
      ...(input.inlineVariant.description
        ? { description: input.inlineVariant.description.slice(0, WHOP_VARIANT_DESCRIPTION_MAX) }
        : {}),
      billing_type: "one_time",
      initial_price: input.inlineVariant.initialPrice,
      currency: "usd",
      visibility: "hidden",
      release_method: "buy_now",
      // Distinct kit selections share a price; reuse would keep a previous title/description.
      force_create_new_plan: true,
    };
  } else if (input.planId) {
    request.variant_id = input.planId;
  } else {
    throw new Error("whop checkout configuration missing variant");
  }
  const payload = await whopPost(
    input.environment,
    "/checkout_configurations",
    request,
    input.apiKey,
    fetchImpl,
  );
  const body = payload && typeof payload === "object" ? (payload as Record<string, unknown>) : {};
  const id = typeof body.id === "string" ? body.id : "";
  const purchaseUrl = typeof body.purchase_url === "string" ? body.purchase_url : "";
  if (!id || !purchaseUrl) throw new Error("whop checkout configuration missing purchase_url");
  return { id, purchaseUrl };
}

export type HourlyInvoiceResult = {
  id: string;
  status: string;
};

/**
 * Draft invoice for hourly consulting. Quantity is hours.
 * Does not issue or email the invoice.
 */
export async function createHourlyInvoice(
  input: {
    environment: WhopEnvironment;
    apiKey: string;
    accountId: string;
    planId: string;
    email: string;
    hours: number;
    metadata: Record<string, string>;
  },
  fetchImpl: WhopFetch,
): Promise<HourlyInvoiceResult> {
  const payload = await whopPost(
    input.environment,
    "/invoices",
    {
      account_id: input.accountId,
      email_address: input.email,
      items: [{ variant_id: input.planId, quantity: input.hours }],
      metadata: input.metadata,
    },
    input.apiKey,
    fetchImpl,
  );
  const body = payload && typeof payload === "object" ? (payload as Record<string, unknown>) : {};
  const id = typeof body.id === "string" ? body.id : "";
  const status = typeof body.status === "string" ? body.status : "";
  if (!id) throw new Error("whop invoice missing id");
  return { id, status };
}
