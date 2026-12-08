import type { MetadataRoute } from "next";
import { AGENTS, ALACARTE_CANONICAL, agentCanonical } from "@/lib/agents-a-la-carte";
import { CHIEF_OF_STAFF_CANONICAL } from "@/lib/chief-of-staff-page";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  // Preview pages stay out until approved: /consultation, /custom-app.
  const paths = [
    "",
    "/aiworkforce",
    "/pricing",
    "/done-for-you",
    "/gift",
    "/assessment",
    "/apps",
    "/contact",
    "/privacy",
    "/terms",
  ];
  // No per-page modified date is stored. Omit lastmod rather than stamp build time.
  const pages = paths.map((path) => ({
    url: `${SITE.url}${path || "/"}`,
    changeFrequency: path === "" ? ("weekly" as const) : ("monthly" as const),
    priority: path === "" ? 1 : 0.7,
  })) satisfies MetadataRoute.Sitemap;
  const alacarte = [ALACARTE_CANONICAL, ...AGENTS.map((agent) =>
    agent.slug === "chief-of-staff" ? CHIEF_OF_STAFF_CANONICAL : agentCanonical(agent.slug),
  )].map((url) => ({
    url,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));
  return [...pages, ...alacarte];
}
