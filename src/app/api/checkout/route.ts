import { NextResponse } from "next/server";
import { checkoutProvider } from "@/lib/billing/provider";
import { handleWhopCheckout, handleWhopGiftCheckout } from "@/lib/billing/whop/checkout.server";
import { checkoutAttributionFromCookies } from "@/lib/attribution";
import { handleCheckout } from "@/lib/checkout/handlers.server";
import { handleGiftCheckout, isGiftCheckoutRequest } from "@/lib/checkout/gift.server";
import { safeLogDetail } from "@/lib/checkout/paid";
import { getSiteUrl, getStripe } from "@/lib/checkout/stripe.server";

export const runtime = "nodejs";

const SECRET_IN_LOG = /sk_(live|test)_|rk_(live|test)_|Bearer\s+|GHL_PRIVATE|PRIVATE_TOKEN|api[_-]?key|whsec_|WHOP_|ws_[A-Za-z0-9]/i;

/** Stripe error fields safe to print. Tokens and webhook secrets are dropped. */
function checkoutFailureDetail(err: unknown): { code?: string; type?: string; message: string } {
  const raw = err && typeof err === "object" ? (err as { code?: unknown; type?: unknown }) : {};
  return {
    code: publicErrorToken(raw.code),
    type: publicErrorToken(raw.type),
    message: safeLogDetail(err),
  };
}

function publicErrorToken(value: unknown): string | undefined {
  if (typeof value !== "string") return undefined;
  const trimmed = value.trim();
  if (!trimmed || SECRET_IN_LOG.test(trimmed)) return undefined;
  return trimmed.slice(0, 80);
}

export async function POST(req: Request) {
  let body: unknown = null;
  try {
    body = await req.json();
  } catch {
    body = null;
  }
  const attribution = checkoutAttributionFromCookies(req.headers.get("cookie"));
  const provider = checkoutProvider();
  const product = body && typeof body === "object" ? (body as { product?: unknown }).product : undefined;
  try {
    if (isGiftCheckoutRequest(body)) {
      if (provider === "whop") {
        const r = await handleWhopGiftCheckout(body, { siteUrl: getSiteUrl, attribution });
        return NextResponse.json(r.body, { status: r.status });
      }
      const r = await handleGiftCheckout(body, {
        siteUrl: getSiteUrl,
        attribution,
        createSession: (params, options) => getStripe().checkout.sessions.create(params, options),
      });
      return NextResponse.json(r.body, { status: r.status });
    }
    const whopOnly = product === "agent_kit" || product === "agent_setup_call" || product === "my_briefing";
    if (provider === "whop" || whopOnly) {
      const whopBody =
        product === "done_for_you_deposit" && body && typeof body === "object"
          ? { ...(body as Record<string, unknown>), product: "done_for_you_setup" }
          : body;
      const r = await handleWhopCheckout(whopBody, { siteUrl: getSiteUrl, attribution });
      return NextResponse.json(r.body, { status: r.status });
    }
    const stripeBody =
      product === "done_for_you_setup" && body && typeof body === "object"
        ? { ...(body as Record<string, unknown>), product: "done_for_you_deposit" }
        : body;
    const r = await handleCheckout(stripeBody, {
      siteUrl: getSiteUrl,
      attribution,
      createSession: (p) => getStripe().checkout.sessions.create(p),
    });
    return NextResponse.json(r.body, { status: r.status });
  } catch (err) {
    console.error("[checkout] failed", checkoutFailureDetail(err));
    return NextResponse.json({ error: "Failed to create checkout" }, { status: 502 });
  }
}
