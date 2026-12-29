import * as React from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ChipProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  selected?: boolean;
  removable?: boolean;
}

export function Chip({
  selected = false,
  removable = false,
  className,
  children,
  ...props
}: ChipProps) {
  return (
    <button
      type="button"
      className={cn(
        "inline-flex min-h-10 items-center rounded-full border px-4 text-body-sm font-medium cursor-pointer transition-colors duration-[var(--dur)] ease-[var(--ease-brand)]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2",
        selected
          ? "border-teal bg-teal text-ivory"
          : "border-line bg-white text-ink-2 hover:border-teal hover:text-teal",
        className
      )}
      aria-pressed={selected}
      {...props}
    >
      <span>{children}</span>
      {removable && <X className="ml-1.5 size-3.5" aria-hidden="true" />}
    </button>
  );
}
