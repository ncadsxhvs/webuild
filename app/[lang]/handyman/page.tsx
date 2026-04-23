import type { Metadata } from "next";
import { DirectoryShell } from "@/components/directory/directory-shell";
import { handymen } from "@/lib/data/handymen";
import { getCategory } from "@/lib/types";
import { getDictionary, hasLocale } from "../dictionaries";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return {
    title: dict.meta.handyman.title,
    description: dict.meta.handyman.description,
  };
}

export default function HandymanPage() {
  const meta = getCategory("handyman");
  const set = new Set<string>();
  for (const h of handymen) for (const s of h.services) set.add(s);

  return (
    <DirectoryShell
      meta={meta}
      providers={handymen}
      availableTags={Array.from(set).sort()}
      tagColumnTitle="Service"
    />
  );
}
