import { readWhopEnvironment } from "./whop/catalog";
import { readWhopApiKey } from "./whop/env";

export type CheckoutProvider = "whop" | "stripe";

/** True when the Whop API key, account, and environment are all set. */
export function whopConfigured(env: NodeJS.ProcessEnv = process.env): boolean {
  return Boolean(readWhopApiKey(env) && env.WHOP_ACCOUNT_ID?.trim() && readWhopEnvironment(env));
}

/**
 * New-checkout rail. CHECKOUT_PROVIDER=stripe or whop wins.
 * Unset defaults to Whop once Whop env is set, otherwise Stripe.
 * Stripe webhooks stay on either way.
 */
export function checkoutProvider(env: NodeJS.ProcessEnv = process.env): CheckoutProvider {
  const explicit = env.CHECKOUT_PROVIDER?.trim().toLowerCase();
  if (explicit === "stripe" || explicit === "whop") return explicit;
  return whopConfigured(env) ? "whop" : "stripe";
}
