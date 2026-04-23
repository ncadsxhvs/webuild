"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, BadgeCheck, MapPin, Star } from "lucide-react";
import type { Provider } from "@/lib/types";
import { cn } from "@/lib/utils";

type Props = {
  provider: Provider;
  index: number;
  href: string;
};

function getSecondaryLabel(p: Provider): string {
  switch (p.category) {
    case "suppliers":
      return p.materialTypes.join(" · ");
    case "agents":
      return p.specialties.join(" · ");
    case "handyman":
      return p.services.slice(0, 3).join(" · ");
    case "logistics":
      return p.services.join(" · ");
    case "storage":
      return p.storageType.join(" · ");
  }
}

function getMetric(p: Provider): string {
  switch (p.category) {
    case "suppliers":
      return `Min ${p.minOrder}`;
    case "agents":
      return `${p.listingsActive} active · avg ${p.avgPrice}`;
    case "handyman":
      return `$${p.hourlyRate}/hr · ${p.responseTime}`;
    case "logistics":
      return p.hourlyRate
        ? `$${p.hourlyRate}/hr · ${p.coverageRadius}mi`
        : `${p.coverageRadius} mi radius`;
    case "storage":
      return `From $${p.monthlyRate}/mo · ${p.minTerm}`;
  }
}

export function ProviderRow({ provider, index, href }: Props) {
  return (
    <motion.li
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.04, 0.3) }}
      className="border-b border-rule"
    >
      <Link
        href={href}
        className="group relative grid grid-cols-[auto_1fr_auto] md:grid-cols-[52px_1fr_1.2fr_auto_24px] items-start md:items-center gap-4 md:gap-8 py-7 md:py-8 transition-colors"
      >
        {/* accent hover bar */}
        <span
          className="pointer-events-none absolute inset-y-0 left-0 w-0 bg-accent-soft -z-10 transition-[width] duration-500 ease-out group-hover:w-full"
          aria-hidden
        />

        {/* index */}
        <span className="font-mono text-[11px] tracking-wide text-ink-3 mt-1 md:mt-0 group-hover:text-accent transition-colors">
          {(index + 1).toString().padStart(2, "0")}
        </span>

        {/* name + tagline */}
        <div className="min-w-0">
          <div className="flex items-baseline gap-3 flex-wrap">
            <h3 className="font-serif text-[22px] md:text-[28px] leading-[1.1] tracking-tight text-ink group-hover:text-accent transition-colors">
              {provider.name}
            </h3>
            {provider.verified && (
              <BadgeCheck size={14} className="text-ink-2" aria-label="Verified" />
            )}
          </div>
          <p className="mt-1.5 text-[13px] leading-[1.5] text-ink-2 max-w-lg">
            {provider.tagline}
          </p>
        </div>

        {/* metadata */}
        <div className="hidden md:flex flex-col gap-1.5 min-w-0">
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-wide text-ink-2">
            <MapPin size={11} />
            {provider.city}, {provider.state}
            <span className="text-ink-3">· {provider.distance.toFixed(1)} mi</span>
          </span>
          <span className="text-[12px] text-ink-2 truncate">
            {getSecondaryLabel(provider)}
          </span>
          <span className="font-mono text-[11px] tracking-wide text-ink-3">
            {getMetric(provider)}
          </span>
        </div>

        {/* rating */}
        <div className="hidden md:flex flex-col items-end gap-1">
          <span className="inline-flex items-center gap-1.5 font-mono text-[13px] text-ink">
            <Star size={12} fill="currentColor" className="text-ink" />
            {provider.rating.toFixed(1)}
          </span>
          <span className="font-mono text-[10px] uppercase tracking-wider text-ink-3">
            {provider.reviewCount} reviews
          </span>
        </div>

        <ArrowUpRight
          size={18}
          className={cn(
            "text-ink-3 group-hover:text-accent transition-all duration-300",
            "group-hover:-translate-y-0.5 group-hover:translate-x-0.5 mt-1 md:mt-0",
          )}
        />
      </Link>

      {/* mobile-only metric line */}
      <div className="md:hidden flex items-center gap-3 px-14 pb-6 font-mono text-[10px] uppercase tracking-wider text-ink-3">
        <span>{provider.city}, {provider.state}</span>
        <span>·</span>
        <span>{provider.distance.toFixed(1)}mi</span>
        <span>·</span>
        <span>★ {provider.rating.toFixed(1)}</span>
      </div>
    </motion.li>
  );
}
