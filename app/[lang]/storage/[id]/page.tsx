import { notFound } from "next/navigation";
import { ProviderDetail } from "@/components/directory/provider-detail";
import { storage, getStorage } from "@/lib/data/storage";
import { getCategory } from "@/lib/types";

export function generateStaticParams() {
  return storage.map((s) => ({ id: s.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const s = getStorage(id);
  if (!s) return { title: "Not found — BuildConnect" };
  return { title: `${s.name} — BuildConnect`, description: s.tagline };
}

export default async function StorageDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const s = getStorage(id);
  if (!s) notFound();
  return <ProviderDetail meta={getCategory("storage")} provider={s} />;
}
