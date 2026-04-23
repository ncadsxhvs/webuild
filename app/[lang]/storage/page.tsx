import { DirectoryShell } from "@/components/directory/directory-shell";
import { storage } from "@/lib/data/storage";
import { getCategory } from "@/lib/types";

export const metadata = {
  title: "Storage Solutions — BuildConnect",
  description: "On-site containers and off-site warehouse leasing.",
};

export default function StoragePage() {
  const meta = getCategory("storage");
  const set = new Set<string>();
  for (const s of storage) for (const t of s.storageType) set.add(t);

  return (
    <DirectoryShell
      meta={meta}
      providers={storage}
      availableTags={Array.from(set).sort()}
      tagColumnTitle="Type"
    />
  );
}
