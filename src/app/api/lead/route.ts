import { NextResponse } from "next/server";
import { validateLead } from "@/lib/lead";
import { sendLeadToCrm } from "@/lib/crm.server";
import { ATTR_MAX_AGE_SEC, LEAD_EMAIL_COOKIE, leadWithAttribution } from "@/lib/attribution";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

import { clientIp } from "@/lib/client-ip";
import { incrWindow } from "@/lib/kv.server";

// Shared-store limiter (Upstash/Vercel KV when configured, else per-instance memory).
// Keyed on Vercel's x-real-ip, never the client-supplied x-forwarded-for.
const WINDOW_SEC = 10 * 60;
const MAX_PER_IP = Number(process.env.LEAD_RL_PER_IP) > 0 ? Number(process.env.LEAD_RL_PER_IP) : 5;
const MAX_PER_EMAIL = Number(process.env.LEAD_RL_PER_EMAIL) > 0 ? Number(process.env.LEAD_RL_PER_EMAIL) : 3;

function tooMany(ttl: number) {
  return NextResponse.json(
    { ok: false, error: "Too many requests. Please try again later." },
    { status: 429, headers: { "Retry-After": String(ttl) } },
  );
}

const GENERIC_ERROR = "Something went wrong sending your message. Please email support@pragvance.ai.";

export async function POST(req: Request) {
  const ip = clientIp(req.headers);
  const byIp = await incrWindow(`lead:ip:${ip}`, WINDOW_SEC);
  if (byIp.count > MAX_PER_IP) return tooMany(byIp.ttl);
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }
  // Honeypot: bots fill the hidden "company_site" field. Pretend success.
  if (body && typeof body === "object" && String((body as Record<string, unknown>).company_site || "").trim()) {
    return NextResponse.json({ ok: true });
  }
  const v = validateLead(body);
  if (!v.ok) return NextResponse.json({ ok: false, error: v.error }, { status: 400 });
  const lead = leadWithAttribution(req.headers.get("cookie"), body, v.lead);
  // Second key the client can't rotate by changing headers.
  const byEmail = await incrWindow(`lead:email:${lead.email.toLowerCase()}`, WINDOW_SEC);
  if (byEmail.count > MAX_PER_EMAIL) return tooMany(byEmail.ttl);
  try {
    await sendLeadToCrm(lead);
    return withLeadEmail(NextResponse.json({ ok: true }), lead.email);
  } catch (err) {
    if (err instanceof Error && err.message === "CRM env not configured" && process.env.VERCEL_ENV === "preview") {
      console.info("[lead] preview mock crm (GHL env unset)");
      return withLeadEmail(NextResponse.json({ ok: true }), lead.email);
    }
    console.error("[lead] CRM handoff failed:", err instanceof Error ? err.message : err);
    return NextResponse.json({ ok: false, error: GENERIC_ERROR }, { status: 502 });
  }
}

function withLeadEmail(res: NextResponse, email: string) {
  res.cookies.set(LEAD_EMAIL_COOKIE, email.trim().toLowerCase(), {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    path: "/",
    maxAge: ATTR_MAX_AGE_SEC,
  });
  return res;
}
