import { NextResponse } from "next/server";
import { checkoutProvider } from "@/lib/billing/provider";
import { handleWhopCheckout, handleWhopGiftCheckout } from "@/lib/billing/whop/checkout.server";
import { checkoutAttributionFromCookies } from "@/lib/attribution";
import { handleCheckout } from "@/lib/checkout/handlers.server";
import { handleGiftCheckout, isGiftCheckoutRequest } from "@/lib/checkout/gift.server";
import { safeLogDetail } from "@/lib/checkout/paid";
import { getSiteUrl, getStripe } from "@/lib/checkout/stripe.server";

export const runtime = "nodejs";

export async function POST(req: Request) {
  let body: unknown = null;
  try {
    body = await req.json();
  } catch {
    body = null;
  }
  const attribution = checkoutAttributionFromCookies(req.headers.get("cookie"));
  const provider = checkoutProvider();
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
    if (provider === "whop") {
      const r = await handleWhopCheckout(body, { siteUrl: getSiteUrl, attribution });
      return NextResponse.json(r.body, { status: r.status });
    }
    const r = await handleCheckout(body, {
      siteUrl: getSiteUrl,
      attribution,
      createSession: (p) => getStripe().checkout.sessions.create(p),
    });
    return NextResponse.json(r.body, { status: r.status });
  } catch (err) {
    console.error("[checkout] failed", safeLogDetail(err));
    return NextResponse.json({ error: "Failed to create checkout" }, { status: 502 });
  }
}
