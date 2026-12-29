import * as React from "react";
import { cn } from "@/lib/utils";

export interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  variant?: "white" | "ivory" | "teal" | "tealDark";
  size?: "sm" | "md" | "lg";
}

const variantClasses = {
  white: "bg-white text-ink-2",
  ivory: "bg-ivory text-ink-2",
  teal: "bg-teal text-ivory",
  tealDark: "bg-teal-900 text-ivory",
};

const sizeClasses = {
  sm: "py-10 sm:py-14 lg:py-20",
  md: "py-14 sm:py-20 lg:py-28 xl:py-32",
  lg: "py-16 sm:py-24 lg:py-36 xl:py-40",
};

export function Section({
  variant = "white",
  size = "md",
  className,
  ...props
}: SectionProps) {
  return (
    <section
      className={cn(
        "overflow-x-clip",
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
      {...props}
    />
  );
}
