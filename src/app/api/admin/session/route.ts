import { NextResponse } from "next/server";
import { ADMIN_COOKIE, adminDecision } from "@/lib/admin-auth.server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const NOINDEX = { "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow" };

export async function POST(req: Request) {
  const expected = process.env.ADMIN_TOKEN?.trim() ?? "";
  let token = "";
  try {
    const body = (await req.json()) as { token?: unknown };
    if (typeof body.token === "string") token = body.token;
  } catch {
    token = "";
  }
  const decision = adminDecision(token || null);
  if (decision === "unconfigured") {
    return NextResponse.json({ error: "Not found" }, { status: 404, headers: NOINDEX });
  }
  if (decision !== "ok" || !expected) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401, headers: NOINDEX });
  }
  const res = NextResponse.json({ ok: true }, { headers: NOINDEX });
  res.cookies.set(ADMIN_COOKIE, expected, {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 12,
  });
  return res;
}
