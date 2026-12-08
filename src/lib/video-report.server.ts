import { aggregateVideoMetrics, videoReportView, type VideoMetricRow } from "./video-metrics";
import { attributionFixtureEnabled, FIXTURE_TOUCHPOINTS, FIXTURE_VIDEOS } from "./video-fixtures";
import { VIDEOS } from "./videos";
import { getTouchpointStore } from "./touchpoints.server";

export type VideoReport = {
  fixture: boolean;
  error: boolean;
  empty: boolean;
  view: "error" | "empty" | "ready";
  rows: VideoMetricRow[];
};

export async function loadVideoReport(env: NodeJS.ProcessEnv = process.env): Promise<VideoReport> {
  if (attributionFixtureEnabled(env)) {
    const report = aggregateVideoMetrics(FIXTURE_TOUCHPOINTS, FIXTURE_VIDEOS);
    return { fixture: true, error: false, empty: report.empty, view: videoReportView(report), rows: report.rows };
  }
  try {
    const events = await getTouchpointStore().list();
    const report = aggregateVideoMetrics(events, VIDEOS);
    return { fixture: false, error: false, empty: report.empty, view: videoReportView(report), rows: report.rows };
  } catch (err) {
    console.error("[videos] report failed", err instanceof Error ? err.message : err);
    return { fixture: false, error: true, empty: false, view: "error", rows: [] };
  }
}
