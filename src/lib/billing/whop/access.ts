/**
 * A buyer has access when either rail is in a granting state.
 * Stripe grants only `active` (the status its webhook writes today).
 * Whop grants `active`, `trialing`, and `completed`, and keeps access on
 * `past_due` (the grace period after a failed renewal).
 */

export function whopStatusGrantsAccess(status: string | null | undefined): boolean {
  return status === "active" || status === "trialing" || status === "completed" || status === "past_due";
}

/** Statuses that may open the paid booking page. Grace alone does not. */
export function whopStatusConfirmsPayment(status: string | null | undefined): boolean {
  return status === "active" || status === "trialing" || status === "completed";
}

export function hasAccess(input: { stripeStatus?: string | null; whopStatus?: string | null }): boolean {
  return input.stripeStatus === "active" || whopStatusGrantsAccess(input.whopStatus);
}

export type RailEntry = {
  id: string;
  status: string;
  product_key: string | null;
  updated_at: string;
};

export function hasDualRailAccess(input: { stripe?: RailEntry[] | null; whop?: RailEntry[] | null }): boolean {
  const stripeOn = (input.stripe ?? []).some((entry) => entry.status === "active" && !!entry.product_key);
  const whopOn = (input.whop ?? []).some((entry) => whopStatusGrantsAccess(entry.status) && !!entry.product_key);
  return stripeOn || whopOn;
}

export function normalizeAccessUser(value: string | null | undefined): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  if (!trimmed || trimmed.length > 200 || /[\u0000-\u001F]/.test(trimmed)) return null;
  return trimmed.includes("@") ? trimmed.toLowerCase() : trimmed;
}
