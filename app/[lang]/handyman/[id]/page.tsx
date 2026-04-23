import { notFound } from "next/navigation";
import { ProviderDetail } from "@/components/directory/provider-detail";
import { handymen, getHandyman } from "@/lib/data/handymen";
import { getCategory } from "@/lib/types";

export function generateStaticParams() {
  return handymen.map((h) => ({ id: h.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const h = getHandyman(id);
  if (!h) return { title: "Not found — BuildConnect" };
  return { title: `${h.name} — BuildConnect`, description: h.tagline };
}

export default async function HandymanDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const h = getHandyman(id);
  if (!h) notFound();
  return <ProviderDetail meta={getCategory("handyman")} provider={h} />;
}
