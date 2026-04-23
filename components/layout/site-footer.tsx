import Link from "next/link";
import { Container } from "@/components/primitives/container";
import { Hairline } from "@/components/primitives/hairline";
import { getDictionary, type Locale } from "@/app/[lang]/dictionaries";

export async function SiteFooter({ lang }: { lang: Locale }) {
  const dict = await getDictionary(lang);

  const columns: {
    title: string;
    links: { href: string; label: string }[];
  }[] = [
    {
      title: dict.footer.columns.platform,
      links: [
        { href: `/${lang}/suppliers`, label: dict.nav.suppliers },
        { href: `/${lang}/agents`, label: dict.nav.agents },
        { href: `/${lang}/handyman`, label: dict.nav.handymen },
        { href: `/${lang}/logistics`, label: dict.nav.logistics },
        { href: `/${lang}/storage`, label: dict.nav.storage },
      ],
    },
    {
      title: dict.footer.columns.resources,
      links: [
        { href: "#", label: dict.footer.resources.howItWorks },
        { href: "#", label: dict.footer.resources.verification },
        { href: "#", label: dict.footer.resources.escrow },
        { href: "#", label: dict.footer.resources.api },
      ],
    },
    {
      title: dict.footer.columns.company,
      links: [
        { href: "#", label: dict.footer.company.about },
        { href: "#", label: dict.footer.company.press },
        { href: "#", label: dict.footer.company.contact },
        { href: "#", label: dict.footer.company.legal },
      ],
    },
  ];

  const copyright = dict.footer.copyright.replace(
    "{year}",
    String(new Date().getFullYear()),
  );

  return (
    <footer className="mt-32 border-t border-rule bg-paper">
      <Container>
        <div className="grid grid-cols-2 md:grid-cols-[2fr_repeat(3,1fr)] gap-12 py-16">
          <div className="col-span-2 md:col-span-1 max-w-sm">
            <p className="font-serif text-[32px] leading-[1.1] tracking-tightest text-ink">
              BuildConnect
            </p>
            <p className="mt-4 text-[14px] leading-[1.65] text-ink-2">
              {dict.footer.tagline}
            </p>
          </div>
          {columns.map((col) => (
            <div key={col.title}>
              <p className="font-mono text-[10px] uppercase tracking-wider text-ink-3">
                {col.title}
              </p>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="text-[13px] text-ink-2 hover:text-ink transition-colors"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <Hairline />
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 py-6">
          <p className="font-mono text-[10px] uppercase tracking-wider text-ink-3">
            {copyright}
          </p>
          <p className="font-mono text-[10px] uppercase tracking-wider text-ink-3">
            {dict.footer.builtFor}
          </p>
        </div>
      </Container>
    </footer>
  );
}
