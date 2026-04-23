"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/primitives/container";

export function Hero() {
  return (
    <section className="relative pt-16 md:pt-28 pb-24 md:pb-40 overflow-hidden">
      <Container>
        <div className="grid md:grid-cols-12 gap-10 md:gap-0 items-end">
          <div className="md:col-span-8 md:col-start-2">
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-mono text-[11px] uppercase tracking-wider text-ink-2"
            >
              <span className="text-ink">00</span>
              <span className="mx-3 inline-block h-px w-8 align-middle bg-rule" />
              <span>A marketplace in one portal</span>
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 font-serif text-[56px] md:text-[112px] leading-[0.95] tracking-tightest text-ink"
            >
              Build.
              <br />
              Source.
              <br />
              <span className="italic">Connect.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="mt-10 max-w-xl text-[18px] md:text-[20px] leading-[1.5] text-ink-2"
            >
              BuildConnect is the single portal for real estate development —
              raw materials to final sale. Source lumber, book a trade, move a
              crane, stage a listing.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.7 }}
              className="mt-12 flex flex-wrap items-center gap-8"
            >
              <Link
                href="/suppliers"
                className="group inline-flex items-center gap-3 bg-ink text-paper px-6 py-4 text-[13px] tracking-tight hover:bg-accent transition-colors"
              >
                Browse suppliers
                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>
              <Link
                href="#categories"
                className="group inline-flex items-center gap-2 text-[13px] text-ink hover:text-accent transition-colors"
              >
                <span className="h-px w-8 bg-ink group-hover:bg-accent transition-colors" />
                All five categories
              </Link>
            </motion.div>
          </div>
        </div>
      </Container>

      {/* Decorative mono stamp bottom-right */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: 1 }}
        className="pointer-events-none absolute right-6 md:right-10 bottom-6 font-mono text-[10px] uppercase tracking-wider text-ink-3 text-right leading-relaxed"
      >
        <span>BUILDCONNECT / PDX · SEA · BEND</span>
        <br />
        <span>EST. 2026 · v0.1.0</span>
      </motion.div>
    </section>
  );
}
