import { Container } from "@/components/primitives/container";
import { SectionLabel } from "@/components/primitives/section-label";
import { Reveal } from "@/components/primitives/reveal";

const props = [
  {
    num: "01",
    title: "Verified",
    body: "Licenses checked. Insurance confirmed. Background-screened when it matters. No shortcuts.",
  },
  {
    num: "02",
    title: "Local-first",
    body: "Geo-fenced search. Distance, lead-time, and delivery cost — surfaced before the handshake.",
  },
  {
    num: "03",
    title: "Escrow-backed",
    body: "Milestone-released funds. Protection for owners. Certainty for vendors. Every transaction.",
  },
];

export function ValueProps() {
  return (
    <section className="border-t border-rule py-24 md:py-32">
      <Container>
        <div className="grid md:grid-cols-12 gap-10">
          <div className="md:col-span-3">
            <SectionLabel index="02">Why BuildConnect</SectionLabel>
          </div>
          <div className="md:col-span-9">
            <div className="grid md:grid-cols-3 gap-10 md:gap-16">
              {props.map((p, i) => (
                <Reveal key={p.num} delay={i * 0.08}>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-ink-3">
                      {p.num}
                    </p>
                    <h3 className="mt-4 font-serif text-[32px] leading-[1.1] tracking-tight text-ink">
                      {p.title}
                    </h3>
                    <p className="mt-4 text-[15px] leading-[1.65] text-ink-2 max-w-xs">
                      {p.body}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
