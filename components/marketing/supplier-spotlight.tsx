import Link from "next/link";
import { ArrowRight, Circle } from "lucide-react";
import { Container } from "@/components/primitives/container";
import { SectionLabel } from "@/components/primitives/section-label";
import { Reveal } from "@/components/primitives/reveal";
import { suppliers } from "@/lib/data/suppliers";

export function SupplierSpotlight() {
  const featured = suppliers[0];

  return (
    <section className="border-t border-rule py-24 md:py-32">
      <Container>
        <div className="grid md:grid-cols-12 gap-10">
          <div className="md:col-span-3">
            <SectionLabel index="03">Featured</SectionLabel>
          </div>
          <div className="md:col-span-9">
            <Reveal>
              <p className="font-mono text-[11px] uppercase tracking-wider text-ink-3">
                {featured.city}, {featured.state} · Est. {featured.established}
              </p>
              <h3 className="mt-4 font-serif text-[44px] md:text-[64px] leading-[1.02] tracking-tightest text-ink max-w-3xl">
                {featured.name}
              </h3>
              <p className="mt-6 max-w-2xl text-[18px] leading-[1.6] text-ink-2">
                {featured.about}
              </p>

              <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10">
                {featured.materials.slice(0, 4).map((m) => (
                  <div key={m.name} className="border-t border-rule pt-5">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-ink-3">
                      {m.grade ?? "Stock"}
                    </p>
                    <p className="mt-2 font-serif text-[22px] leading-[1.2] text-ink">
                      {m.name}
                    </p>
                    <p className="mt-2 font-mono text-[12px] text-ink-2">
                      ${m.price.toFixed(2)}/{m.unit}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-12 flex flex-wrap items-center gap-6">
                <Link
                  href={`/suppliers/${featured.id}`}
                  className="group inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-ink hover:text-accent transition-colors"
                >
                  View supplier
                  <ArrowRight
                    size={14}
                    className="transition-transform group-hover:translate-x-0.5"
                  />
                </Link>
                <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-ink-2">
                  <Circle size={6} fill="currentColor" />
                  {featured.rating} · {featured.reviewCount} reviews
                </span>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
