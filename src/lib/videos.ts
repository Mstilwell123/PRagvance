// Marketing videos. Inbound links use utm_source=<platform>&utm_medium=video&utm_content=<id>.
// Audited with the site source: every video iframe, <video>, or hosted-video URL must be registered.
// Add a row here when a video is embedded or linked, and set data-pv-vid on that element.
import { VID_RE } from "./attribution";

export type VideoRecord = {
  id: string;
  title: string;
  platform: string;
  url: string;
  postedAt: string;
};

export const VIDEOS: readonly VideoRecord[] = [
  {
    id: "vid_starship-s43",
    title: "Incredible footage of Starship S43 being caught by the Mechazilla chopsticks!",
    platform: "youtube",
    url: "https://www.youtube.com/watch?v=DpK7YjT7sKg",
    postedAt: "2026-12-23",
  },
  {
    id: "vid_optimus-techcrunch",
    title: "Elon Musk Shows Off Tesla's Humanoid Robot Optimus at We, Robot Event | TechCrunch",
    platform: "youtube",
    url: "https://www.youtube.com/watch?v=rpWQbBYpaUw",
    postedAt: "2024-10-11",
  },
  {
    id: "vid_optimus-navigating",
    title: "Optimus Navigating Around | Tesla",
    platform: "youtube",
    url: "https://www.youtube.com/watch?v=DrNcXgoFv20",
    postedAt: "2024-10-18",
  },
  {
    id: "vid_cybercab-first-ride",
    title: "Tesla Cybercab First Ride: No Wheel, No Driver",
    platform: "youtube",
    url: "https://www.youtube.com/watch?v=0Rxb0mFq5io",
    postedAt: "2026-10-15",
  },
];

const PLATFORM_RE = /^[a-z0-9][a-z0-9-]{0,40}$/;

/** Tagged link back to the site for one registry video. */
export function taggedInboundLink(video: VideoRecord, origin = "https://pragvance.ai"): string {
  if (!VID_RE.test(video.id)) throw new Error("invalid video id");
  const platform = video.platform.trim().toLowerCase();
  if (!PLATFORM_RE.test(platform)) throw new Error("invalid platform");
  const url = new URL(origin);
  if (!url.pathname) url.pathname = "/";
  url.searchParams.set("utm_source", platform);
  url.searchParams.set("utm_medium", "video");
  url.searchParams.set("utm_content", video.id);
  return url.toString();
}

/** One line per video: id, then the tagged URL. Empty when the registry is empty. */
export function printTaggedLinks(videos: readonly VideoRecord[] = VIDEOS, origin?: string): string {
  return videos.map((video) => `${video.id}\t${taggedInboundLink(video, origin)}`).join("\n");
}
