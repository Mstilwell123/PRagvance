import { NextResponse } from "next/server";
import { adminDecision, tokenFromRequest } from "@/lib/admin-auth.server";
import { loadVideoReport } from "@/lib/video-report.server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const NOINDEX = { "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow" };

export async function GET(req: Request) {
  const decision = adminDecision(tokenFromRequest(req));
  if (decision === "unconfigured") {
    return NextResponse.json({ error: "Not found" }, { status: 404, headers: NOINDEX });
  }
  if (decision === "denied") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401, headers: NOINDEX });
  }
  const report = await loadVideoReport();
  return NextResponse.json(
    {
      fixture: report.fixture,
      empty: report.empty,
      error: report.error,
      rows: report.rows,
    },
    { headers: NOINDEX },
  );
}
