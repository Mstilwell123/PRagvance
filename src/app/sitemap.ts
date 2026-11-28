import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  // Preview pages stay out until approved: /consultation, /custom-app.
  const paths = ["", "/aiworkforce", "/pricing", "/done-for-you", "/gift", "/assessment", "/apps", "/contact", "/privacy", "/terms"];
  const now = new Date();
  return paths.map((path) => ({
    url: `${SITE.url}${path || "/"}`,
    lastModified: now,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}
