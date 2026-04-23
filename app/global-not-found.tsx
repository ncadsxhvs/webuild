"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Inter, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import {
  defaultLocale,
  hasLocale,
  type Locale,
} from "./[lang]/dictionaries";
import en from "./[lang]/dictionaries/en.json";
import zhCN from "./[lang]/dictionaries/zh-CN.json";
import "./globals.css";

const sans = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const serif = Instrument_Serif({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

const dicts: Record<Locale, typeof en> = {
  en,
  "zh-CN": zhCN,
};

export default function GlobalNotFound() {
  const pathname = usePathname() ?? `/${defaultLocale}`;
  const first = pathname.split("/").filter(Boolean)[0] ?? defaultLocale;
  const locale: Locale = hasLocale(first) ? first : defaultLocale;
  const dict = dicts[locale];

  return (
    <html
      lang={locale}
      className={`${sans.variable} ${serif.variable} ${mono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-paper text-ink">
        <main className="flex-1 py-32 md:py-48">
          <div className="mx-auto max-w-[1200px] px-6 md:px-10">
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
          </div>
        </main>
      </body>
    </html>
  );
}
