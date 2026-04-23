import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/primitives/container";

export function CtaBanner() {
  return (
    <section className="border-t border-rule py-24 md:py-40">
      <Container>
        <div className="grid md:grid-cols-12 gap-10 items-center">
          <div className="md:col-span-8 md:col-start-2">
            <p className="font-mono text-[11px] uppercase tracking-wider text-ink-3">
              04 — The offer
            </p>
            <h2 className="mt-6 font-serif text-[48px] md:text-[88px] leading-[0.98] tracking-tightest text-ink">
              Start with a{" "}
              <span className="italic">single</span>
              <br />
              request for quote.
            </h2>
            <p className="mt-8 max-w-xl text-[16px] leading-[1.65] text-ink-2">
              Post a spec. Receive bids from vetted suppliers within hours. Pay
              when the materials land on your site — not before.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-8">
              <Link
                href="/suppliers"
                className="group inline-flex items-center gap-3 bg-ink text-paper px-6 py-4 text-[13px] tracking-tight hover:bg-accent transition-colors"
              >
                Post your first RFQ
                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>
              <Link
                href="/handyman"
                className="group inline-flex items-center gap-2 text-[13px] text-ink hover:text-accent transition-colors"
              >
                <span className="h-px w-8 bg-ink group-hover:bg-accent transition-colors" />
                Or book a handyman
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
