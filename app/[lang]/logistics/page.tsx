import { DirectoryShell } from "@/components/directory/directory-shell";
import { logistics } from "@/lib/data/logistics";
import { getCategory } from "@/lib/types";

export const metadata = {
  title: "Logistics — BuildConnect",
  description: "Heavy haul, debris, last-mile — with live tracking.",
};

export default function LogisticsPage() {
  const meta = getCategory("logistics");
  const set = new Set<string>();
  for (const l of logistics) for (const s of l.services) set.add(s);

  return (
    <DirectoryShell
      meta={meta}
      providers={logistics}
      availableTags={Array.from(set).sort()}
      tagColumnTitle="Service"
    />
  );
}
