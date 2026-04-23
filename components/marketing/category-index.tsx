import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/primitives/container";
import { SectionLabel } from "@/components/primitives/section-label";
import { CATEGORIES } from "@/lib/types";

export function CategoryIndex() {
  return (
    <section id="categories" className="border-t border-rule py-24 md:py-32">
      <Container>
        <div className="grid md:grid-cols-12 gap-10">
          <div className="md:col-span-3">
            <SectionLabel index="01">The index</SectionLabel>
            <p className="mt-8 font-serif text-[32px] leading-[1.1] tracking-tight text-ink max-w-sm">
              Five categories, one transparent marketplace.
            </p>
          </div>

          <div className="md:col-span-9">
            <ul className="border-t border-rule">
              {CATEGORIES.map((cat) => (
                <li key={cat.slug} className="border-b border-rule">
                  <Link
                    href={`/${cat.slug}`}
                    className="group grid grid-cols-[auto_1fr_auto] md:grid-cols-[64px_1fr_1fr_auto] items-start gap-6 md:gap-10 py-8 md:py-10 relative"
                  >
                    <span className="pointer-events-none absolute inset-y-0 left-0 w-0 bg-accent-soft -z-10 transition-[width] duration-500 ease-out group-hover:w-full" />

                    <span className="font-mono text-[12px] tracking-wide text-ink-2 mt-1 group-hover:text-accent transition-colors">
                      {cat.number}
                    </span>

                    <span className="font-serif text-[28px] md:text-[44px] leading-[1] tracking-tightest text-ink group-hover:text-accent transition-colors">
                      {cat.title}
                    </span>

                    <span className="hidden md:block max-w-md text-[14px] leading-[1.55] text-ink-2">
                      {cat.description}
                    </span>

                    <ArrowUpRight
                      size={22}
                      className="text-ink-3 group-hover:text-accent mt-2 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
