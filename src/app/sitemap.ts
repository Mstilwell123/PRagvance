import type { MetadataRoute } from "next";
import { AGENTS, ALACARTE_CANONICAL, agentCanonical } from "@/lib/agents-a-la-carte";
import { CHIEF_OF_STAFF_CANONICAL } from "@/lib/chief-of-staff-page";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  // Preview pages stay out until approved: /consultation, /custom-app.
  const paths = [
    "",
    "/about",
    "/aiworkforce",
    "/pricing",
    "/done-for-you",
    "/agentos",
    "/gift",
    "/assessment",
    "/ai-audit",
    "/apps",
    "/contact",
    "/privacy",
    "/terms",
  ];
  const now = new Date();
  const pages = paths.map((path) => ({
    url: `${SITE.url}${path || "/"}`,
    lastModified: now,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.7,
  })) satisfies MetadataRoute.Sitemap;
  const alacarte = [ALACARTE_CANONICAL, ...AGENTS.map((agent) =>
    agent.slug === "chief-of-staff" ? CHIEF_OF_STAFF_CANONICAL : agentCanonical(agent.slug),
  )].map((url) => ({
    url,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));
  return [...pages, ...alacarte];
}
