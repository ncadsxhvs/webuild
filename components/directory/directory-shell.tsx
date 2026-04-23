"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import * as Dialog from "@radix-ui/react-dialog";
import { ChevronDown, SlidersHorizontal, X } from "lucide-react";
import { Container } from "@/components/primitives/container";
import { SectionLabel } from "@/components/primitives/section-label";
import { Hairline } from "@/components/primitives/hairline";
import { FilterRail, type FilterValues } from "./filter-rail";
import { ProviderRow } from "./provider-row";
import type { CategoryMeta, Provider } from "@/lib/types";
import { cn } from "@/lib/utils";

const DEFAULT_FILTERS: FilterValues = {
  query: "",
  verifiedOnly: false,
  minRating: 0,
  tags: [],
  sort: "featured",
};

const SORT_OPTIONS: { value: FilterValues["sort"]; label: string }[] = [
  { value: "featured", label: "Featured" },
  { value: "distance", label: "Nearest" },
  { value: "rating", label: "Highest rated" },
  { value: "newest", label: "Newest" },
];

type Props = {
  meta: CategoryMeta;
  providers: Provider[];
  availableTags: string[];
  tagColumnTitle: string;
};

function providerFacets(p: Provider): string[] {
  switch (p.category) {
    case "suppliers":
      return p.materialTypes;
    case "agents":
      return p.specialties;
    case "handyman":
      return p.services;
    case "logistics":
      return p.services;
    case "storage":
      return p.storageType;
  }
}

function matches(p: Provider, q: string): boolean {
  if (!q) return true;
  const needle = q.toLowerCase();
  return (
    p.name.toLowerCase().includes(needle) ||
    p.city.toLowerCase().includes(needle) ||
    p.state.toLowerCase().includes(needle) ||
    p.tags.some((t) => t.toLowerCase().includes(needle)) ||
    p.tagline.toLowerCase().includes(needle)
  );
}

export function DirectoryShell({
  meta,
  providers,
  availableTags,
  tagColumnTitle,
}: Props) {
  const [filters, setFilters] = useState<FilterValues>(DEFAULT_FILTERS);
  const [sortOpen, setSortOpen] = useState(false);

  const filtered = useMemo(() => {
    const out = providers.filter((p) => {
      if (filters.verifiedOnly && !p.verified) return false;
      if (p.rating < filters.minRating) return false;
      if (!matches(p, filters.query)) return false;
      if (filters.tags.length > 0) {
        const pTags = providerFacets(p);
        const hasAny = filters.tags.some((t) => pTags.includes(t));
        if (!hasAny) return false;
      }
      return true;
    });

    switch (filters.sort) {
      case "distance":
        out.sort((a, b) => a.distance - b.distance);
        break;
      case "rating":
        out.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
        break;
      case "newest":
        out.sort((a, b) => b.established - a.established);
        break;
      default:
        out.sort((a, b) => (b.verified ? 1 : 0) - (a.verified ? 1 : 0));
    }
    return out;
  }, [filters, providers]);

  const activeSort =
    SORT_OPTIONS.find((s) => s.value === filters.sort) ?? SORT_OPTIONS[0];

  return (
    <>
      {/* Header */}
      <section className="pt-16 md:pt-20 pb-10 md:pb-14">
        <Container>
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-ink-2 mb-8">
            <Link href="/" className="hover:text-ink transition-colors">
              Home
            </Link>
            <span className="text-ink-3">/</span>
            <span className="text-ink">{meta.number} · {meta.short}</span>
          </div>

          <SectionLabel index={meta.number}>{meta.tagline}</SectionLabel>
          <h1 className="mt-6 font-serif text-[56px] md:text-[88px] leading-[0.98] tracking-tightest text-ink">
            {meta.title}
          </h1>
          <p className="mt-6 max-w-xl text-[16px] leading-[1.6] text-ink-2">
            {meta.description}
          </p>

          <div className="mt-10 flex items-center justify-between flex-wrap gap-4">
            <p className="font-mono text-[11px] uppercase tracking-wider text-ink-2">
              <span className="text-ink">{filtered.length}</span>
              <span className="mx-3 text-ink-3">/</span>
              <span>{providers.length} listed</span>
            </p>

            <div className="flex items-center gap-6">
              {/* mobile filters */}
              <Dialog.Root>
                <Dialog.Trigger className="md:hidden inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-ink hover:text-accent transition-colors">
                  <SlidersHorizontal size={14} />
                  Filters
                </Dialog.Trigger>
                <Dialog.Portal>
                  <Dialog.Overlay className="fixed inset-0 bg-ink/30 z-50" />
                  <Dialog.Content className="fixed inset-y-0 right-0 w-full max-w-sm bg-paper z-50 p-8 overflow-y-auto">
                    <div className="flex items-center justify-between mb-10">
                      <Dialog.Title className="font-serif text-[28px] tracking-tight">
                        Filters
                      </Dialog.Title>
                      <Dialog.Close className="text-ink-2 hover:text-ink">
                        <X size={20} />
                      </Dialog.Close>
                    </div>
                    <FilterRail
                      values={filters}
                      onChange={setFilters}
                      availableTags={availableTags}
                      tagColumnTitle={tagColumnTitle}
                      onClear={() => setFilters(DEFAULT_FILTERS)}
                    />
                  </Dialog.Content>
                </Dialog.Portal>
              </Dialog.Root>

              {/* sort */}
              <div className="relative">
                <button
                  onClick={() => setSortOpen((v) => !v)}
                  onBlur={() => setTimeout(() => setSortOpen(false), 150)}
                  className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-ink hover:text-accent transition-colors"
                >
                  Sort · {activeSort.label}
                  <ChevronDown
                    size={12}
                    className={cn(
                      "transition-transform",
                      sortOpen && "rotate-180",
                    )}
                  />
                </button>
                {sortOpen && (
                  <div className="absolute right-0 top-full mt-3 min-w-[180px] bg-paper-raised border border-rule shadow-lg z-20">
                    {SORT_OPTIONS.map((opt) => (
                      <button
                        key={opt.value}
                        onMouseDown={() => {
                          setFilters({ ...filters, sort: opt.value });
                          setSortOpen(false);
                        }}
                        className={cn(
                          "block w-full text-left px-4 py-3 text-[13px] transition-colors",
                          filters.sort === opt.value
                            ? "bg-ink text-paper"
                            : "hover:bg-rule-soft text-ink",
                        )}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </Container>
      </section>

      <Hairline />

      {/* Body: filter rail + results */}
      <section className="py-8 md:py-12">
        <Container>
          <div className="grid md:grid-cols-[240px_1fr] gap-10 md:gap-16">
            <aside className="hidden md:block sticky top-24 self-start">
              <FilterRail
                values={filters}
                onChange={setFilters}
                availableTags={availableTags}
                tagColumnTitle={tagColumnTitle}
                onClear={() => setFilters(DEFAULT_FILTERS)}
              />
            </aside>

            <div>
              {filtered.length === 0 ? (
                <div className="py-24 text-center">
                  <p className="font-serif text-[28px] tracking-tight text-ink">
                    Nothing matches those filters.
                  </p>
                  <button
                    onClick={() => setFilters(DEFAULT_FILTERS)}
                    className="mt-6 font-mono text-[11px] uppercase tracking-wider text-ink-2 hover:text-accent transition-colors"
                  >
                    Clear filters ×
                  </button>
                </div>
              ) : (
                <ul className="border-t border-rule">
                  {filtered.map((p, i) => (
                    <ProviderRow
                      key={p.id}
                      provider={p}
                      index={i}
                      href={`/${meta.slug}/${p.id}`}
                    />
                  ))}
                </ul>
              )}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
