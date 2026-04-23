"use client";

import { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { toast } from "sonner";
import { ArrowRight, X } from "lucide-react";
import type { Supplier } from "@/lib/types";
import { cn } from "@/lib/utils";

export function RfqDialog({ supplier }: { supplier: Supplier }) {
  const [open, setOpen] = useState(false);
  const [material, setMaterial] = useState(supplier.materials[0]?.name ?? "");
  const [qty, setQty] = useState("500");
  const [deliverBy, setDeliverBy] = useState("");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setOpen(false);
    toast.success("RFQ SENT — bids within 4 hours");
  }

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <button className="group inline-flex items-center gap-3 bg-ink text-paper px-6 py-4 text-[13px] tracking-tight hover:bg-accent transition-colors">
          Request a quote
          <ArrowRight
            size={16}
            className="transition-transform group-hover:translate-x-1"
          />
        </button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay
          className={cn(
            "fixed inset-0 z-50 bg-ink/40 backdrop-blur-sm",
            "data-[state=open]:animate-in data-[state=open]:fade-in-0",
            "data-[state=closed]:animate-out data-[state=closed]:fade-out-0",
          )}
        />
        <Dialog.Content
          className={cn(
            "fixed left-1/2 top-1/2 z-50 w-full max-w-xl -translate-x-1/2 -translate-y-1/2",
            "bg-paper p-10 md:p-12 shadow-2xl",
            "data-[state=open]:animate-in data-[state=open]:fade-in-0",
            "data-[state=closed]:animate-out data-[state=closed]:fade-out-0",
          )}
        >
          <div className="flex items-start justify-between mb-8">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-wider text-ink-3">
                Request for quote · {supplier.name}
              </p>
              <Dialog.Title className="mt-3 font-serif text-[36px] leading-[1.05] tracking-tight text-ink">
                Post once.
                <br />
                <span className="italic">Receive bids.</span>
              </Dialog.Title>
            </div>
            <Dialog.Close className="text-ink-2 hover:text-ink transition-colors">
              <X size={20} />
            </Dialog.Close>
          </div>

          <Dialog.Description className="sr-only">
            Submit a material RFQ to this supplier and the top-matched bidders
            in the area.
          </Dialog.Description>

          <form onSubmit={submit} className="space-y-6">
            <div>
              <label className="font-mono text-[10px] uppercase tracking-wider text-ink-3">
                Material
              </label>
              <select
                value={material}
                onChange={(e) => setMaterial(e.target.value)}
                className="mt-2 w-full border-0 border-b border-rule bg-transparent py-2 focus:outline-none focus:border-ink text-ink"
              >
                {supplier.materials.map((m) => (
                  <option key={m.name} value={m.name}>
                    {m.name} {m.grade ? `· ${m.grade}` : ""}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="font-mono text-[10px] uppercase tracking-wider text-ink-3">
                  Quantity
                </label>
                <input
                  type="number"
                  value={qty}
                  onChange={(e) => setQty(e.target.value)}
                  required
                  min={1}
                  className="mt-2 w-full border-0 border-b border-rule bg-transparent py-2 focus:outline-none focus:border-ink text-ink"
                />
              </div>
              <div>
                <label className="font-mono text-[10px] uppercase tracking-wider text-ink-3">
                  Deliver by
                </label>
                <input
                  type="date"
                  value={deliverBy}
                  onChange={(e) => setDeliverBy(e.target.value)}
                  required
                  className="mt-2 w-full border-0 border-b border-rule bg-transparent py-2 focus:outline-none focus:border-ink text-ink"
                />
              </div>
            </div>

            <div className="pt-4 border-t border-rule flex items-center justify-between flex-wrap gap-4">
              <p className="font-mono text-[10px] uppercase tracking-wider text-ink-2">
                Sent to <span className="text-ink">{supplier.name}</span> + 2
                nearby matches
              </p>
              <button
                type="submit"
                className="group inline-flex items-center gap-3 bg-ink text-paper px-6 py-3 text-[13px] tracking-tight hover:bg-accent transition-colors"
              >
                Send RFQ
                <ArrowRight
                  size={14}
                  className="transition-transform group-hover:translate-x-1"
                />
              </button>
            </div>
          </form>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
