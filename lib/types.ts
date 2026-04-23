export type Category =
  | "suppliers"
  | "agents"
  | "handyman"
  | "logistics"
  | "storage";

export type CategoryMeta = {
  slug: Category;
  number: string;
  title: string;
  short: string;
  tagline: string;
  description: string;
};

export const CATEGORIES: CategoryMeta[] = [
  {
    slug: "suppliers",
    number: "01",
    title: "Construction Suppliers",
    short: "Suppliers",
    tagline: "Bulk materials, bid-ready.",
    description:
      "Lumber, steel, electrical, and plumbing — sourced from verified yards, priced transparently.",
  },
  {
    slug: "agents",
    number: "02",
    title: "Real Estate Agents",
    short: "Agents",
    tagline: "Move-in ready listings.",
    description:
      "License-verified agents with MLS integrations and virtual tour hosting built in.",
  },
  {
    slug: "handyman",
    number: "03",
    title: "Handyman Services",
    short: "Handymen",
    tagline: "On-demand trades, vetted.",
    description:
      "Repairs, paint, installs — insurance-verified professionals booked on a calendar.",
  },
  {
    slug: "logistics",
    number: "04",
    title: "Logistics",
    short: "Logistics",
    tagline: "From yard to site.",
    description:
      "Heavy haul, site debris, last-mile. Track every load with live ETAs and geo-fencing.",
  },
  {
    slug: "storage",
    number: "05",
    title: "Storage Solutions",
    short: "Storage",
    tagline: "On-site & off-site.",
    description:
      "Container rentals for the jobsite and warehouse leasing when the project closes.",
  },
];

export function getCategory(slug: Category): CategoryMeta {
  const c = CATEGORIES.find((c) => c.slug === slug);
  if (!c) throw new Error(`Unknown category: ${slug}`);
  return c;
}

export type Review = {
  author: string;
  role: string;
  rating: number;
  date: string;
  quote: string;
};

export type Material = {
  name: string;
  grade?: string;
  unit: string;
  price: number;
  leadTime: string;
  inStock: boolean;
};

type ProviderBase = {
  id: string;
  name: string;
  tagline: string;
  city: string;
  state: string;
  distance: number; // miles from "site"
  rating: number;
  reviewCount: number;
  verified: boolean;
  established: number;
  about: string;
  tags: string[];
  reviews: Review[];
};

export type Supplier = ProviderBase & {
  category: "suppliers";
  materialTypes: string[];
  minOrder: string;
  materials: Material[];
};

export type Agent = ProviderBase & {
  category: "agents";
  license: string;
  listingsActive: number;
  listingsClosed: number;
  specialties: string[];
  avgPrice: string;
};

export type Handyman = ProviderBase & {
  category: "handyman";
  services: string[];
  hourlyRate: number;
  insuranceVerified: boolean;
  responseTime: string;
};

export type Logistics = ProviderBase & {
  category: "logistics";
  fleet: string[];
  services: string[];
  coverageRadius: number;
  hourlyRate: number;
};

export type Storage = ProviderBase & {
  category: "storage";
  storageType: string[];
  containerSizes: string[];
  monthlyRate: number;
  minTerm: string;
};

export type Provider = Supplier | Agent | Handyman | Logistics | Storage;

export type FilterState = {
  query: string;
  verifiedOnly: boolean;
  minRating: number;
  tags: string[];
  sort: "featured" | "distance" | "rating" | "newest";
};

export const DEFAULT_FILTER: FilterState = {
  query: "",
  verifiedOnly: false,
  minRating: 0,
  tags: [],
  sort: "featured",
};
