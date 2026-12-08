import type { Metadata } from "next";
import BookingPanel from "@/components/BookingPanel";
import { loadBookingPage, sessionIdFromQuery } from "@/lib/checkout/booking.server";
import { pageSocial, SITE } from "@/lib/site";

const title = "Book your consultation";
const description = "Schedule a paid Pragvance consultation.";

export const metadata: Metadata = {
  title,
  description,
  robots: { index: false, follow: false },
  ...pageSocial(`${title} | ${SITE.name}`, description, "/access/book"),
};

export const dynamic = "force-dynamic";

export default async function AccessBookPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string | string[] }>;
}) {
  const params = await searchParams;
  const view = await loadBookingPage(sessionIdFromQuery(params.session_id));
  return <BookingPanel view={view} />;
}
