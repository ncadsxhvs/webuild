import { notFound } from "next/navigation";
import { ProviderDetail } from "@/components/directory/provider-detail";
import { logistics, getLogistics } from "@/lib/data/logistics";
import { getCategory } from "@/lib/types";

export function generateStaticParams() {
  return logistics.map((l) => ({ id: l.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const l = getLogistics(id);
  if (!l) return { title: "Not found — BuildConnect" };
  return { title: `${l.name} — BuildConnect`, description: l.tagline };
}

export default async function LogisticsDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const l = getLogistics(id);
  if (!l) notFound();
  return <ProviderDetail meta={getCategory("logistics")} provider={l} />;
}
