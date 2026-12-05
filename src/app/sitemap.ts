import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  // Preview pages stay out until approved: /consultation, /custom-app.
  // /agents-a-la-carte is listed for this draft PR. The page itself is noindex
  // until Mark says go. Individual agent URLs stay out of the sitemap while
  // descriptions are still draft.
  const paths = [
    "",
    "/aiworkforce",
    "/pricing",
    "/done-for-you",
    "/gift",
    "/assessment",
    "/apps",
    "/agents-a-la-carte",
    "/contact",
    "/privacy",
    "/terms",
  ];
  const now = new Date();
  return paths.map((path) => ({
    url: `${SITE.url}${path || "/"}`,
    lastModified: now,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}
