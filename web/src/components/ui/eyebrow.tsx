import * as React from "react";
import { cn } from "@/lib/utils";

export interface EyebrowProps extends React.HTMLAttributes<HTMLParagraphElement> {
  tone?: "light" | "dark";
}

export function Eyebrow({
  tone = "light",
  className,
  children,
  ...props
}: EyebrowProps) {
  return (
    <p
      className={cn(
        "inline-flex items-center gap-3 text-eyebrow",
        tone === "dark" ? "text-gold" : "text-gold-700",
        className
      )}
      {...props}
    >
      <span
        className="eyebrow-rule inline-block h-px w-6 origin-left bg-gold"
        aria-hidden="true"
      />
      <span>{children}</span>
    </p>
  );
}
