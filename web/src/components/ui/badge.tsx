import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex h-7 items-center rounded-[var(--radius)] px-3 text-eyebrow tracking-widest",
  {
    variants: {
      variant: {
        new: "bg-gold-100 text-gold-700",
        soldOut: "bg-ink-5 text-ink-1",
        teal: "bg-teal text-ivory",
        outline: "border border-line bg-white text-ink-2",
        success: "bg-ivory text-success border border-line",
      },
    },
    defaultVariants: {
      variant: "outline",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}
