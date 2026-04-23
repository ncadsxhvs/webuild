import type { Category, Provider } from "@/lib/types";
import { suppliers, getSupplier } from "./suppliers";
import { agents, getAgent } from "./agents";
import { handymen, getHandyman } from "./handymen";
import { logistics, getLogistics } from "./logistics";
import { storage, getStorage } from "./storage";

export { suppliers, agents, handymen, logistics, storage };
export { getSupplier, getAgent, getHandyman, getLogistics, getStorage };

export function providersFor(category: Category): Provider[] {
  switch (category) {
    case "suppliers":
      return suppliers;
    case "agents":
      return agents;
    case "handyman":
      return handymen;
    case "logistics":
      return logistics;
    case "storage":
      return storage;
  }
}

export function providerById(
  category: Category,
  id: string,
): Provider | undefined {
  switch (category) {
    case "suppliers":
      return getSupplier(id);
    case "agents":
      return getAgent(id);
    case "handyman":
      return getHandyman(id);
    case "logistics":
      return getLogistics(id);
    case "storage":
      return getStorage(id);
  }
}

export function allTagsFor(category: Category): string[] {
  const providers = providersFor(category);
  const set = new Set<string>();
  for (const p of providers) for (const t of p.tags) set.add(t);
  return Array.from(set).sort();
}
