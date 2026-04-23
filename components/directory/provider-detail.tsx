import Link from "next/link";
import { ArrowLeft, BadgeCheck, MapPin, Star } from "lucide-react";
import { Container } from "@/components/primitives/container";
import { Hairline } from "@/components/primitives/hairline";
import { Reveal } from "@/components/primitives/reveal";
import { RfqDialog } from "./rfq-dialog";
import type { CategoryMeta, Provider } from "@/lib/types";

type Props = {
  meta: CategoryMeta;
  provider: Provider;
};

function renderSidePanel(p: Provider) {
  switch (p.category) {
    case "suppliers":
      return (
        <div>
          <div className="flex items-baseline justify-between mb-4">
            <p className="font-mono text-[10px] uppercase tracking-wider text-ink-3">
              Catalog · {p.materials.length} items
            </p>
            <p className="font-mono text-[10px] uppercase tracking-wider text-ink-3">
              Min order · {p.minOrder}
            </p>
          </div>
          <table className="w-full text-[13px]">
            <thead>
              <tr className="text-left font-mono text-[10px] uppercase tracking-wider text-ink-3 border-b border-rule">
                <th className="pb-3 font-normal">Item</th>
                <th className="pb-3 font-normal text-right">Price</th>
                <th className="pb-3 font-normal text-right">Lead</th>
              </tr>
            </thead>
            <tbody>
              {p.materials.map((m) => (
                <tr key={m.name} className="border-b border-rule">
                  <td className="py-4 pr-2">
                    <div className="font-sans text-ink">{m.name}</div>
                    {m.grade && (
                      <div className="font-mono text-[10px] uppercase tracking-wider text-ink-3 mt-0.5">
                        {m.grade} · {m.inStock ? "In stock" : "Ship-to-order"}
                      </div>
                    )}
                  </td>
                  <td className="py-4 text-right font-mono text-[12px] text-ink whitespace-nowrap">
                    ${m.price.toFixed(2)}
                    <span className="text-ink-3">/{m.unit}</span>
                  </td>
                  <td className="py-4 text-right font-mono text-[11px] text-ink-2 whitespace-nowrap">
                    {m.leadTime}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="mt-10">
            <RfqDialog supplier={p} />
          </div>
        </div>
      );
    case "agents":
      return (
        <div className="space-y-8">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-wider text-ink-3">
              License
            </p>
            <p className="mt-2 font-mono text-[13px] text-ink">{p.license}</p>
          </div>
          <div className="grid grid-cols-2 gap-6 border-t border-rule pt-6">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-wider text-ink-3">
                Active listings
              </p>
              <p className="mt-2 font-serif text-[48px] leading-none tracking-tight text-ink">
                {p.listingsActive}
              </p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-wider text-ink-3">
                Avg price
              </p>
              <p className="mt-2 font-serif text-[48px] leading-none tracking-tight text-ink">
                {p.avgPrice}
              </p>
            </div>
          </div>
          <div className="border-t border-rule pt-6">
            <p className="font-mono text-[10px] uppercase tracking-wider text-ink-3">
              Specialties
            </p>
            <ul className="mt-3 space-y-2">
              {p.specialties.map((s) => (
                <li key={s} className="text-[14px] text-ink">
                  {s}
                </li>
              ))}
            </ul>
          </div>
          <div className="pt-2">
            <button className="group inline-flex items-center gap-3 bg-ink text-paper px-6 py-4 text-[13px] tracking-tight hover:bg-accent transition-colors">
              Request introduction →
            </button>
          </div>
        </div>
      );
    case "handyman":
      return (
        <div className="space-y-8">
          <div className="grid grid-cols-2 gap-6">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-wider text-ink-3">
                Hourly
              </p>
              <p className="mt-2 font-serif text-[56px] leading-none tracking-tightest text-ink">
                ${p.hourlyRate}
              </p>
              <p className="font-mono text-[10px] uppercase tracking-wider text-ink-3">
                per hour
              </p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-wider text-ink-3">
                Response
              </p>
              <p className="mt-2 font-serif text-[20px] leading-tight text-ink">
                {p.responseTime}
              </p>
            </div>
          </div>
          <div className="border-t border-rule pt-6">
            <p className="font-mono text-[10px] uppercase tracking-wider text-ink-3">
              Services
            </p>
            <ul className="mt-3 space-y-2">
              {p.services.map((s) => (
                <li key={s} className="text-[14px] text-ink">
                  {s}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <button className="group inline-flex items-center gap-3 bg-ink text-paper px-6 py-4 text-[13px] tracking-tight hover:bg-accent transition-colors">
              Book on calendar →
            </button>
          </div>
        </div>
      );
    case "logistics":
      return (
        <div className="space-y-8">
          <div className="grid grid-cols-2 gap-6">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-wider text-ink-3">
                Coverage
              </p>
              <p className="mt-2 font-serif text-[56px] leading-none tracking-tightest text-ink">
                {p.coverageRadius}
                <span className="text-[24px] text-ink-2"> mi</span>
              </p>
            </div>
            {p.hourlyRate > 0 && (
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-ink-3">
                  Rate
                </p>
                <p className="mt-2 font-serif text-[56px] leading-none tracking-tightest text-ink">
                  ${p.hourlyRate}
                  <span className="text-[18px] text-ink-2">/hr</span>
                </p>
              </div>
            )}
          </div>
          <div className="border-t border-rule pt-6">
            <p className="font-mono text-[10px] uppercase tracking-wider text-ink-3">
              Fleet
            </p>
            <ul className="mt-3 space-y-2">
              {p.fleet.map((f) => (
                <li key={f} className="text-[14px] text-ink">
                  {f}
                </li>
              ))}
            </ul>
          </div>
          <div className="border-t border-rule pt-6">
            <p className="font-mono text-[10px] uppercase tracking-wider text-ink-3">
              Services
            </p>
            <ul className="mt-3 space-y-2">
              {p.services.map((s) => (
                <li key={s} className="text-[14px] text-ink">
                  {s}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <button className="group inline-flex items-center gap-3 bg-ink text-paper px-6 py-4 text-[13px] tracking-tight hover:bg-accent transition-colors">
              Request dispatch →
            </button>
          </div>
        </div>
      );
    case "storage":
      return (
        <div className="space-y-8">
          <div className="grid grid-cols-2 gap-6">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-wider text-ink-3">
                From
              </p>
              <p className="mt-2 font-serif text-[56px] leading-none tracking-tightest text-ink">
                ${p.monthlyRate}
              </p>
              <p className="font-mono text-[10px] uppercase tracking-wider text-ink-3">
                per month
              </p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-wider text-ink-3">
                Min term
              </p>
              <p className="mt-2 font-serif text-[20px] leading-tight text-ink">
                {p.minTerm}
              </p>
            </div>
          </div>
          <div className="border-t border-rule pt-6">
            <p className="font-mono text-[10px] uppercase tracking-wider text-ink-3">
              Sizes available
            </p>
            <ul className="mt-3 space-y-2">
              {p.containerSizes.map((s) => (
                <li key={s} className="text-[14px] text-ink">
                  {s}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <button className="group inline-flex items-center gap-3 bg-ink text-paper px-6 py-4 text-[13px] tracking-tight hover:bg-accent transition-colors">
              Check availability →
            </button>
          </div>
        </div>
      );
  }
}

export function ProviderDetail({ meta, provider }: Props) {
  return (
    <>
      <section className="pt-10 md:pt-16">
        <Container>
          <Link
            href={`/${meta.slug}`}
            className="group inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-ink-2 hover:text-ink transition-colors"
          >
            <ArrowLeft
              size={14}
              className="transition-transform group-hover:-translate-x-0.5"
            />
            Back to {meta.short}
          </Link>
        </Container>
      </section>

      <section className="py-12 md:py-20">
        <Container>
          <div className="grid md:grid-cols-12 gap-12 md:gap-20">
            {/* Left column: identity */}
            <div className="md:col-span-7">
              <Reveal>
                <p className="font-mono text-[11px] uppercase tracking-wider text-ink-3">
                  {meta.number} · {meta.title}
                </p>
                <div className="mt-6 flex items-baseline gap-4 flex-wrap">
                  <h1 className="font-serif text-[56px] md:text-[88px] leading-[0.98] tracking-tightest text-ink">
                    {provider.name}
                  </h1>
                  {provider.verified && (
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-ink-2">
                      <BadgeCheck size={14} />
                      Verified
                    </span>
                  )}
                </div>
                <p className="mt-6 text-[20px] leading-[1.4] text-ink-2 max-w-2xl">
                  {provider.tagline}
                </p>

                <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[12px] text-ink-2">
                    <MapPin size={12} />
                    {provider.city}, {provider.state} ·{" "}
                    {provider.distance.toFixed(1)} mi
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[12px] text-ink-2">
                    <Star size={12} fill="currentColor" className="text-ink" />
                    {provider.rating.toFixed(1)} ({provider.reviewCount}{" "}
                    reviews)
                  </span>
                  <span className="font-mono text-[12px] text-ink-2">
                    Est. {provider.established}
                  </span>
                </div>

                <p className="mt-12 text-[17px] leading-[1.7] text-ink max-w-2xl">
                  {provider.about}
                </p>

                <div className="mt-10 flex flex-wrap gap-2">
                  {provider.tags.map((t) => (
                    <span
                      key={t}
                      className="inline-flex items-center border border-rule px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-ink-2"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </Reveal>
            </div>

            {/* Right column: category-specific */}
            <aside className="md:col-span-5 md:border-l md:border-rule md:pl-10">
              <Reveal delay={0.15}>{renderSidePanel(provider)}</Reveal>
            </aside>
          </div>
        </Container>
      </section>

      {provider.reviews.length > 0 && (
        <>
          <Hairline />
          <section className="py-20 md:py-28">
            <Container>
              <div className="grid md:grid-cols-12 gap-10">
                <div className="md:col-span-3">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-ink-3">
                    Reviews · {provider.reviewCount}
                  </p>
                </div>
                <div className="md:col-span-9 space-y-12">
                  {provider.reviews.map((r, i) => (
                    <Reveal key={i} delay={i * 0.08}>
                      <figure>
                        <blockquote className="font-serif text-[28px] md:text-[36px] leading-[1.25] tracking-tight text-ink max-w-3xl">
                          &ldquo;{r.quote}&rdquo;
                        </blockquote>
                        <figcaption className="mt-6 flex items-center gap-3 font-mono text-[11px] uppercase tracking-wider text-ink-2">
                          <span className="text-ink">{r.author}</span>
                          <span className="text-ink-3">·</span>
                          <span>{r.role}</span>
                          <span className="text-ink-3">·</span>
                          <span>{r.date}</span>
                        </figcaption>
                      </figure>
                    </Reveal>
                  ))}
                </div>
              </div>
            </Container>
          </section>
        </>
      )}
    </>
  );
}
