import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AgentDetail from "@/components/agents/AgentDetail";
import {
  AGENTS,
  ALACARTE_INDEXABLE,
  ALACARTE_OG_IMAGE,
  agentBySlug,
  agentCanonical,
} from "@/lib/agents-a-la-carte";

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
  const description =
    agent.status === "verified" ? agent.summary : `Draft copy. ${agent.summary}`;
  const canonical = agentCanonical(agent.slug);
  return {
    title: `${agent.title} | Agents a la Carte`,
    description,
    robots: { index: ALACARTE_INDEXABLE, follow: ALACARTE_INDEXABLE },
    alternates: { canonical },
    openGraph: {
      title: `${agent.title} | Pragvance`,
      description,
      url: canonical,
      images: [{ url: ALACARTE_OG_IMAGE, width: 1280, height: 548, alt: "Pragvance" }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${agent.title} | Pragvance`,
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
  return <AgentDetail agent={agent} />;
}
