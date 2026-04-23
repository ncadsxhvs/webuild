import { Container } from "@/components/primitives/container";
import { Reveal } from "@/components/primitives/reveal";

const stats = [
  { k: "Active RFQs", v: "1,284", u: "this week" },
  { k: "Verified vendors", v: "12,400", u: "across 5 categories" },
  { k: "Avg time to bid", v: "4.2h", u: "from post to first offer" },
  { k: "Escrow released", v: "$284M", u: "to date" },
];

export function StatsBand() {
  return (
    <section className="border-t border-rule bg-ink text-paper">
      <Container>
        <div className="grid grid-cols-2 md:grid-cols-4 divide-ink-2/20">
          {stats.map((s, i) => (
            <Reveal
              key={s.k}
              delay={i * 0.08}
              className={`py-12 md:py-20 ${
                i !== 0 ? "md:border-l border-white/10" : ""
              } ${i % 2 === 1 ? "border-l border-white/10 md:border-l" : ""} ${
                i > 1 ? "border-t border-white/10 md:border-t-0" : ""
              } px-4 md:px-8`}
            >
              <p className="font-mono text-[10px] uppercase tracking-wider text-paper/50">
                {s.k}
              </p>
              <p className="mt-3 font-serif text-[48px] md:text-[72px] leading-[1] tracking-tightest text-paper">
                {s.v}
              </p>
              <p className="mt-3 font-mono text-[11px] uppercase tracking-wider text-paper/50">
                {s.u}
              </p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
