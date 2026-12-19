import type { Metadata } from "next";
import KitAccessInvalid from "@/components/kits/KitAccessInvalid";
import KitDeliveryView from "@/components/kits/KitDeliveryView";
import { getKitOrderByToken } from "@/lib/checkout/kit-orders.server";

export const metadata: Metadata = {
  title: "Your agent kits",
  description: "Private install instructions for the Pragvance agent kits you purchased.",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

const TOKEN = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export default async function AccessKitTokenPage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;
  if (!TOKEN.test(token)) return <KitAccessInvalid />;
  const order = await getKitOrderByToken(token);
  if (!order) return <KitAccessInvalid />;
  if (order.status === "refunded") return <KitAccessInvalid refunded />;
  return <KitDeliveryView order={order} />;
}
