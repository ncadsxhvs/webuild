import { notFound } from "next/navigation";
import { ProviderDetail } from "@/components/directory/provider-detail";
import { getSupplier, suppliers } from "@/lib/data/suppliers";
import { getCategory } from "@/lib/types";

export function generateStaticParams() {
  return suppliers.map((s) => ({ id: s.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const s = getSupplier(id);
  if (!s) return { title: "Not found — BuildConnect" };
  return {
    title: `${s.name} — BuildConnect`,
    description: s.tagline,
  };
}

export default async function SupplierDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supplier = getSupplier(id);
  if (!supplier) notFound();

  const meta = getCategory("suppliers");
  return <ProviderDetail meta={meta} provider={supplier} />;
}
