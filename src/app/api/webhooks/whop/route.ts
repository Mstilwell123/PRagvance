import { waitUntil } from "@vercel/functions";
import { NextResponse } from "next/server";
import { receiveWhopWebhook } from "@/lib/billing/whop/webhook.server";

export const runtime = "nodejs";

/** Whop signs the raw body. Parse it only after the signature check. */
export async function POST(req: Request) {
  const raw = await req.text();
  try {
    const result = await receiveWhopWebhook(raw, req.headers);
    if (result.after) waitUntil(result.after());
    return NextResponse.json(result.body, { status: result.status });
  } catch (err) {
    console.error("[whop webhook] handler failed", err instanceof Error ? err.message : err);
    return NextResponse.json({ error: "Handler failed" }, { status: 500 });
  }
}
