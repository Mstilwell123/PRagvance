import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { adminCookieValue, adminDecision } from "@/lib/admin-auth.server";
import { loadVideoReport } from "@/lib/video-report.server";
import { formatDays, formatRate, formatRevenue, type VideoMetricRow } from "@/lib/video-metrics";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Video attribution",
  robots: { index: false, follow: false },
};

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs uppercase tracking-wide text-[color:var(--text-muted)]">{label}</dt>
      <dd className="mt-1 text-lg font-semibold text-[color:var(--text)]">{value}</dd>
    </div>
  );
}

function VideoCard({ row }: { row: VideoMetricRow }) {
  return (
    <article className="panel p-5" data-vid={row.vid ?? "unattributed"}>
      <h2 className="text-xl font-semibold text-[color:var(--text)]">{row.title}</h2>
      <p className="mt-1 text-xs text-[color:var(--text-muted)]">
        {row.vid ?? "No video id"}
        {row.platform ? ` · ${row.platform}` : ""}
      </p>
      <dl className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3">
        <Stat label="Leads" value={String(row.leads)} />
        <Stat label="Booked calls" value={String(row.booked)} />
        <Stat label="Buyers" value={String(row.buyers)} />
        <Stat label="Revenue" value={formatRevenue(row.revenue)} />
        <Stat label="Lead to buyer" value={formatRate(row.lead_to_buyer_rate)} />
        <Stat label="Median days to purchase" value={formatDays(row.median_days_to_purchase)} />
      </dl>
    </article>
  );
}

export default async function AdminVideosPage() {
  const decision = adminDecision(await adminCookieValue());
  if (decision !== "ok") notFound();

  const report = await loadVideoReport();

  return (
    <section className="section-pad mx-auto max-w-5xl py-12">
      <h1 className="text-3xl font-semibold text-[color:var(--text)] md:text-4xl">Video attribution</h1>
      <p className="mt-3 max-w-2xl text-sm text-[color:var(--text-muted)]">
        A good video is one that makes new buyers. Leads, booked calls, buyers, and revenue are counted from the
        first video someone arrived on. View counts are not shown — the site does not record plays.
      </p>
      {report.fixture ? (
        <p
          role="note"
          className="mt-6 rounded-lg border border-[color:var(--gold)] bg-[color:var(--bg-panel)] px-4 py-3 text-sm text-[color:var(--gold-bright)]"
        >
          Fixture data — not live results. These rows are sample numbers for preview and tests.
        </p>
      ) : null}
      {report.view === "error" ? (
        <div role="alert" className="panel mt-8 p-8">
          <h2 className="text-xl font-semibold text-[color:var(--text)]">Couldn’t load video metrics</h2>
          <p className="mt-2 text-sm text-[color:var(--text-muted)]">
            The attribution log didn’t respond. Nothing here was invented to fill the gap.
          </p>
        </div>
      ) : null}
      {report.view === "empty" ? (
        <div className="panel mt-8 p-8">
          <h2 className="text-xl font-semibold text-[color:var(--text)]">No data yet</h2>
          <p className="mt-2 text-sm text-[color:var(--text-muted)]">
            Leads, booked calls, and buyers will appear after someone arrives from a tagged video link.
          </p>
        </div>
      ) : null}
      {report.view === "ready" ? (
        <div className="mt-8 grid gap-4">
          {report.rows.map((row) => (
            <VideoCard key={row.vid ?? "unattributed"} row={row} />
          ))}
        </div>
      ) : null}
    </section>
  );
}
