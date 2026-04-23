import Link from "next/link";
import { Container } from "@/components/primitives/container";
import { Hairline } from "@/components/primitives/hairline";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { getDictionary, type Locale } from "@/app/[lang]/dictionaries";

export async function SiteHeader({ lang }: { lang: Locale }) {
  const dict = await getDictionary(lang);
  const nav = [
    { href: `/${lang}/suppliers`, label: dict.nav.suppliers },
    { href: `/${lang}/agents`, label: dict.nav.agents },
    { href: `/${lang}/handyman`, label: dict.nav.handymen },
    { href: `/${lang}/logistics`, label: dict.nav.logistics },
    { href: `/${lang}/storage`, label: dict.nav.storage },
  ];

  return (
    <header className="sticky top-0 z-40 bg-paper/80 backdrop-blur supports-[backdrop-filter]:bg-paper/70">
      <Container>
        <div className="flex h-16 items-center justify-between">
          <Link
            href={`/${lang}`}
            className="flex items-baseline gap-2 text-ink hover:text-accent transition-colors"
          >
            <span className="font-serif text-[22px] leading-none tracking-tightest">
              BuildConnect
            </span>
            <span className="font-mono text-[10px] uppercase tracking-wider text-ink-3">
              v0.1
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="font-mono text-[11px] uppercase tracking-wider text-ink-2 hover:text-ink transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-6">
            <LanguageSwitcher currentLang={lang} />
            <Link
              href={`/${lang}/suppliers`}
              className="font-mono text-[11px] uppercase tracking-wider text-ink hover:text-accent transition-colors"
            >
              {dict.nav.signIn} <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </Container>
      <Hairline />
    </header>
  );
}
