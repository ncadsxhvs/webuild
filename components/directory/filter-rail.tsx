"use client";

import { Check, Search } from "lucide-react";
import { cn } from "@/lib/utils";

export type FilterValues = {
  query: string;
  verifiedOnly: boolean;
  minRating: number;
  tags: string[];
  sort: "featured" | "distance" | "rating" | "newest";
};

type Props = {
  values: FilterValues;
  onChange: (v: FilterValues) => void;
  availableTags: string[];
  onClear: () => void;
  tagColumnTitle?: string;
};

export function FilterRail({
  values,
  onChange,
  availableTags,
  onClear,
  tagColumnTitle = "Specialty",
}: Props) {
  const ratingOptions = [0, 4, 4.5, 4.8];

  return (
    <div className="space-y-10 text-[13px]">
      {/* Search */}
      <div>
        <p className="font-mono text-[10px] uppercase tracking-wider text-ink-3 mb-3">
          Search
        </p>
        <div className="relative">
          <Search
            size={14}
            className="absolute left-0 top-1/2 -translate-y-1/2 text-ink-3 pointer-events-none"
          />
          <input
            type="text"
            placeholder="Name, city, keyword"
            value={values.query}
            onChange={(e) => onChange({ ...values, query: e.target.value })}
            className="w-full border-0 border-b border-rule bg-transparent py-2 pl-6 focus:outline-none focus:border-ink transition-colors text-ink placeholder:text-ink-3"
          />
        </div>
      </div>

      {/* Verified */}
      <div>
        <p className="font-mono text-[10px] uppercase tracking-wider text-ink-3 mb-3">
          Trust
        </p>
        <label className="group flex items-center gap-3 cursor-pointer py-1">
          <span
            className={cn(
              "flex h-[18px] w-[18px] items-center justify-center border transition-colors",
              values.verifiedOnly
                ? "border-ink bg-ink"
                : "border-rule group-hover:border-ink",
            )}
          >
            {values.verifiedOnly && <Check size={12} className="text-paper" />}
          </span>
          <span className="text-ink">Verified only</span>
        </label>
        <input
          type="checkbox"
          checked={values.verifiedOnly}
          onChange={(e) =>
            onChange({ ...values, verifiedOnly: e.target.checked })
          }
          className="sr-only"
        />
      </div>

      {/* Rating */}
      <div>
        <p className="font-mono text-[10px] uppercase tracking-wider text-ink-3 mb-3">
          Minimum rating
        </p>
        <div className="flex flex-wrap gap-2">
          {ratingOptions.map((r) => (
            <button
              key={r}
              onClick={() => onChange({ ...values, minRating: r })}
              className={cn(
                "border px-3 py-1.5 font-mono text-[11px] tracking-wide transition-colors",
                values.minRating === r
                  ? "border-ink bg-ink text-paper"
                  : "border-rule text-ink-2 hover:border-ink hover:text-ink",
              )}
            >
              {r === 0 ? "ANY" : `${r}+`}
            </button>
          ))}
        </div>
      </div>

      {/* Tags */}
      {availableTags.length > 0 && (
        <div>
          <p className="font-mono text-[10px] uppercase tracking-wider text-ink-3 mb-3">
            {tagColumnTitle}
          </p>
          <div className="space-y-2">
            {availableTags.map((tag) => {
              const active = values.tags.includes(tag);
              return (
                <button
                  key={tag}
                  onClick={() =>
                    onChange({
                      ...values,
                      tags: active
                        ? values.tags.filter((t) => t !== tag)
                        : [...values.tags, tag],
                    })
                  }
                  className="flex items-center gap-3 group w-full text-left py-1"
                >
                  <span
                    className={cn(
                      "flex h-[18px] w-[18px] items-center justify-center border transition-colors",
                      active
                        ? "border-ink bg-ink"
                        : "border-rule group-hover:border-ink",
                    )}
                  >
                    {active && <Check size={12} className="text-paper" />}
                  </span>
                  <span
                    className={cn(
                      "text-[13px] transition-colors",
                      active ? "text-ink" : "text-ink-2 group-hover:text-ink",
                    )}
                  >
                    {tag}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Clear */}
      <button
        onClick={onClear}
        className="font-mono text-[11px] uppercase tracking-wider text-ink-2 hover:text-accent transition-colors"
      >
        Clear filters ×
      </button>
    </div>
  );
}
