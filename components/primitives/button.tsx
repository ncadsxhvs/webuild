import * as React from "react";
import Link from "next/link";
import { cva, type VariantProps } from "class-variance-authority";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const button = cva(
  "group inline-flex items-center gap-2 font-sans text-[13px] tracking-tight transition-colors duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-paper disabled:cursor-not-allowed disabled:opacity-50",
  {
    variants: {
      variant: {
        primary:
          "bg-ink text-paper px-5 py-3 hover:bg-accent",
        ghost:
          "text-ink hover:text-accent px-0 py-0",
        outline:
          "border border-rule text-ink px-5 py-3 hover:border-ink",
        minimal:
          "text-ink-2 hover:text-ink px-0 py-0 uppercase font-mono text-[11px] tracking-wider",
      },
    },
    defaultVariants: { variant: "primary" },
  },
);

type ButtonBaseProps = VariantProps<typeof button> & {
  className?: string;
  children: React.ReactNode;
  arrow?: boolean;
};

type ButtonProps = ButtonBaseProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, keyof ButtonBaseProps>;

export function Button({
  variant,
  className,
  children,
  arrow = false,
  ...rest
}: ButtonProps) {
  return (
    <button className={cn(button({ variant }), className)} {...rest}>
      {children}
      {arrow && (
        <ArrowRight
          size={14}
          className="transition-transform duration-200 group-hover:translate-x-0.5"
          aria-hidden
        />
      )}
    </button>
  );
}

type LinkButtonProps = ButtonBaseProps & {
  href: string;
  target?: string;
  rel?: string;
};

export function LinkButton({
  variant,
  className,
  children,
  arrow = false,
  href,
  ...rest
}: LinkButtonProps) {
  return (
    <Link href={href} className={cn(button({ variant }), className)} {...rest}>
      {children}
      {arrow && (
        <ArrowRight
          size={14}
          className="transition-transform duration-200 group-hover:translate-x-0.5"
          aria-hidden
        />
      )}
    </Link>
  );
}
