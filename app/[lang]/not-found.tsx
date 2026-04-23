"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Container } from "@/components/primitives/container";
import { defaultLocale, hasLocale, type Locale } from "./dictionaries";
import en from "./dictionaries/en.json";
import zhCN from "./dictionaries/zh-CN.json";

const dicts: Record<Locale, typeof en> = {
  en,
  "zh-CN": zhCN,
};

export default function NotFound() {
  const pathname = usePathname() ?? `/${defaultLocale}`;
  const first = pathname.split("/").filter(Boolean)[0] ?? defaultLocale;
  const locale: Locale = hasLocale(first) ? first : defaultLocale;
  const dict = dicts[locale];

  return (
    <section className="py-32 md:py-48">
      <Container>
        <p className="font-mono text-[11px] uppercase tracking-wider text-ink-3">
          {dict.notFound.code}
        </p>
        <h1 className="mt-6 font-serif text-[72px] md:text-[128px] leading-[0.95] tracking-tightest text-ink">
          {dict.notFound.title}
          <br />
          <span className="italic">{dict.notFound.titleItalic}</span>
        </h1>
        <p className="mt-8 max-w-md text-[16px] leading-[1.6] text-ink-2">
          {dict.notFound.body}
        </p>
        <div className="mt-12">
          <Link
            href={`/${locale}`}
            className="group inline-flex items-center gap-3 bg-ink text-paper px-6 py-4 text-[13px] tracking-tight hover:bg-accent transition-colors"
          >
            {dict.notFound.cta}
          </Link>
        </div>
      </Container>
    </section>
  );
}
