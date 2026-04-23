import { DirectoryShell } from "@/components/directory/directory-shell";
import { suppliers } from "@/lib/data/suppliers";
import { getCategory } from "@/lib/types";

export const metadata = {
  title: "Construction Suppliers — BuildConnect",
  description:
    "Vetted suppliers for lumber, steel, electrical, plumbing, concrete, and more. Request a quote in under 60 seconds.",
};

export default function SuppliersPage() {
  const meta = getCategory("suppliers");

  const tagSet = new Set<string>();
  for (const s of suppliers) for (const t of s.materialTypes) tagSet.add(t);
  const materialTags = Array.from(tagSet).sort();

  return (
    <DirectoryShell
      meta={meta}
      providers={suppliers}
      availableTags={materialTags}
      tagColumnTitle="Material"
    />
  );
}
