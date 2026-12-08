import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AgentDetail from "@/components/agents/AgentDetail";
import ChiefOfStaffDetail from "@/components/agents/ChiefOfStaffDetail";
import {
  AGENTS,
  ALACARTE_INDEXABLE,
  ALACARTE_OG_IMAGE,
  agentBySlug,
  agentCanonical,
} from "@/lib/agents-a-la-carte";
import { chiefOfStaffMetadata } from "@/lib/chief-of-staff-page";
import { SITE } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return AGENTS.map((agent) => ({ slug: agent.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const agent = agentBySlug(slug);
  if (!agent) {
    return { title: "Agent | Pragvance", robots: { index: false, follow: false } };
  }
  if (agent.slug === "chief-of-staff") return chiefOfStaffMetadata();
  const description = agent.summary;
  const canonical = agentCanonical(agent.slug);
  const pageTitle = `${agent.title} | Agents a la Carte | ${SITE.name}`;
  return {
    title: `${agent.title} | Agents a la Carte`,
    description,
    robots: { index: ALACARTE_INDEXABLE, follow: ALACARTE_INDEXABLE },
    alternates: { canonical },
    openGraph: {
      title: pageTitle,
      description,
      url: canonical,
      type: "website",
      siteName: SITE.name,
      images: [{ url: ALACARTE_OG_IMAGE, width: 1200, height: 630, alt: `${SITE.name} — ${SITE.tagline}` }],
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description,
      images: [ALACARTE_OG_IMAGE],
    },
  };
}

export default async function AgentDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const agent = agentBySlug(slug);
  if (!agent) notFound();
  if (agent.slug === "chief-of-staff") return <ChiefOfStaffDetail />;
  return <AgentDetail agent={agent} />;
}
