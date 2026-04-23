"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { locales, type Locale } from "@/app/[lang]/dictionaries";

const labels: Record<Locale, string> = {
  en: "EN",
  "zh-CN": "中文",
};

function swapLocale(pathname: string, target: Locale): string {
  const parts = pathname.split("/").filter(Boolean);
  if (parts.length === 0) return `/${target}`;
  const [, ...rest] = parts;
  return "/" + [target, ...rest].join("/");
}

export function LanguageSwitcher({ currentLang }: { currentLang: Locale }) {
  const pathname = usePathname() ?? `/${currentLang}`;
  return (
    <div
      className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider"
      role="group"
      aria-label="Language"
    >
      {locales.map((loc, i) => {
        const isActive = loc === currentLang;
        return (
          <span key={loc} className="flex items-center gap-2">
            {i > 0 ? <span className="text-ink-3">/</span> : null}
            <Link
              href={swapLocale(pathname, loc)}
              aria-current={isActive ? "true" : undefined}
              className={
                isActive
                  ? "text-ink"
                  : "text-ink-3 hover:text-ink transition-colors"
              }
            >
              {labels[loc]}
            </Link>
          </span>
        );
      })}
    </div>
  );
}
