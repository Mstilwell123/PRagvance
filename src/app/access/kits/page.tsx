import type { Metadata } from "next";
import KitUnlockPanel from "@/components/kits/KitUnlockPanel";
import { sessionIdFromQuery } from "@/lib/checkout/booking.server";

export const metadata: Metadata = {
  title: "Your agent kits",
  description: "Unlock the Pragvance agent kits you purchased.",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AccessKitsUnlockPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string | string[] }>;
}) {
  const params = await searchParams;
  return <KitUnlockPanel sessionId={sessionIdFromQuery(params.session_id)} />;
}
