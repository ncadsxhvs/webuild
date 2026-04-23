import { notFound } from "next/navigation";
import { ProviderDetail } from "@/components/directory/provider-detail";
import { agents, getAgent } from "@/lib/data/agents";
import { getCategory } from "@/lib/types";

export function generateStaticParams() {
  return agents.map((a) => ({ id: a.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const a = getAgent(id);
  if (!a) return { title: "Not found — BuildConnect" };
  return { title: `${a.name} — BuildConnect`, description: a.tagline };
}

export default async function AgentDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const agent = getAgent(id);
  if (!agent) notFound();
  return <ProviderDetail meta={getCategory("agents")} provider={agent} />;
}
