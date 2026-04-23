import { cn } from "@/lib/utils";

export function SectionLabel({
  index,
  children,
  className,
}: {
  index?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex items-center gap-3 font-mono text-[11px] uppercase tracking-wider text-ink-2",
        className,
      )}
    >
      {index && <span className="text-ink">{index}</span>}
      <span className="h-px w-8 bg-rule" aria-hidden />
      <span>{children}</span>
    </div>
  );
}
