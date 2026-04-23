import { DirectoryShell } from "@/components/directory/directory-shell";
import { agents } from "@/lib/data/agents";
import { getCategory } from "@/lib/types";

export const metadata = {
  title: "Real Estate Agents — BuildConnect",
  description: "License-verified agents for new builds, luxury, and investment.",
};

export default function AgentsPage() {
  const meta = getCategory("agents");
  const set = new Set<string>();
  for (const a of agents) for (const s of a.specialties) set.add(s);

  return (
    <DirectoryShell
      meta={meta}
      providers={agents}
      availableTags={Array.from(set).sort()}
      tagColumnTitle="Specialty"
    />
  );
}
