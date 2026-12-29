import * as React from "react";
import { cn } from "@/lib/utils";

export interface LabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {
  required?: boolean;
}

export function Label({
  required,
  className,
  children,
  ...props
}: LabelProps) {
  return (
    <label
      className={cn(
        "mb-2 block text-body-sm font-medium text-ink-2",
        className
      )}
      {...props}
    >
      {children}
      {required && (
        <span className="ml-1 text-gold-700" aria-hidden="true">
          *
        </span>
      )}
    </label>
  );
}

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, error, ...props }, ref) => {
    return (
      <input
        ref={ref}
        aria-invalid={Boolean(error) || undefined}
        className={cn(
          "h-12 w-full rounded-[var(--radius)] border bg-white px-4 text-body text-ink-1 placeholder:text-ink-4",
          "transition-colors duration-[var(--dur)]",
          "focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/15",
          "disabled:cursor-not-allowed disabled:bg-line-soft disabled:text-ink-4",
          error
            ? "border-danger focus:border-danger focus:ring-danger/15"
            : "border-line",
          className
        )}
        {...props}
      />
    );
  }
);
Input.displayName = "Input";

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: string;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, error, ...props }, ref) => {
    return (
      <textarea
        ref={ref}
        aria-invalid={Boolean(error) || undefined}
        className={cn(
          "min-h-36 w-full rounded-[var(--radius)] border bg-white px-4 py-3 text-body text-ink-1 placeholder:text-ink-4",
          "transition-colors duration-[var(--dur)]",
          "focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/15",
          "disabled:cursor-not-allowed disabled:bg-line-soft disabled:text-ink-4",
          error
            ? "border-danger focus:border-danger focus:ring-danger/15"
            : "border-line",
          className
        )}
        {...props}
      />
    );
  }
);
Textarea.displayName = "Textarea";
