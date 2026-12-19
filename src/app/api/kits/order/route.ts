import { NextResponse } from "next/server";
import { getKitOrderBySessionId } from "@/lib/checkout/kit-orders.server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const SESSION_ID = /^whop_[0-9a-f-]{36}$/i;

function publicOrder(order: {
  sessionId: string;
  agentSlugs: string[];
  buyerName: string | null;
  amountTotal: number | null;
  currency: string | null;
  status: "paid" | "refunded";
  createdAt: string;
}) {
  return {
    sessionId: order.sessionId,
    agentSlugs: order.agentSlugs,
    buyerName: order.buyerName,
    amountTotal: order.amountTotal,
    currency: order.currency,
    status: order.status,
    createdAt: order.createdAt,
  };
}

/** Looks up one kit order by the buyer's checkout session. Other buyers' orders are never listed. */
export async function GET(req: Request) {
  const sessionId = new URL(req.url).searchParams.get("session_id")?.trim() ?? "";
  if (!SESSION_ID.test(sessionId)) {
    return NextResponse.json({ error: "Invalid session_id" }, { status: 400 });
  }
  const order = await getKitOrderBySessionId(sessionId);
  if (!order) return NextResponse.json({ status: "pending" }, { status: 202 });
  if (order.status === "refunded") {
    return NextResponse.json({ status: "refunded" }, { status: 410 });
  }
  return NextResponse.json({
    status: "ready",
    accessUrl: `/access/kits/${order.accessToken}`,
    order: publicOrder(order),
  });
}
