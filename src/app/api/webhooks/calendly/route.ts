import { NextResponse } from "next/server";
import { handleCalendlyWebhook } from "@/lib/calendly-webhook.server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const raw = await req.text();
  const result = await handleCalendlyWebhook(raw, req.headers.get("calendly-webhook-signature"), {
    secret: process.env.CALENDLY_WEBHOOK_SIGNING_KEY,
  });
  return NextResponse.json(result.body, { status: result.status });
}
