import { cn } from "@/lib/utils";

export function Hairline({
  className,
  orientation = "horizontal",
}: {
  className?: string;
  orientation?: "horizontal" | "vertical";
}) {
  return (
    <div
      role="separator"
      aria-orientation={orientation}
      className={cn(
        orientation === "horizontal"
          ? "h-px w-full bg-rule"
          : "w-px h-full bg-rule",
        className,
      )}
    />
  );
}
