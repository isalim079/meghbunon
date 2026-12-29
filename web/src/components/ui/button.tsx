import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  [
    "inline-flex items-center justify-center gap-2 whitespace-nowrap",
    "rounded-[var(--radius)] text-btn cursor-pointer select-none",
    "transition-all duration-[var(--dur)] ease-[var(--ease-brand)]",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2",
    "active:scale-[0.98]",
    "disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed",
    "[&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:pointer-events-none",
  ].join(" "),
  {
    variants: {
      variant: {
        primary:
          "bg-teal text-ivory hover:bg-teal-800 hover:-translate-y-0.5 hover:shadow-[var(--shadow-md)] active:translate-y-0",
        gold: "bg-gold text-teal-900 hover:bg-gold-600 hover:-translate-y-0.5 hover:shadow-[var(--shadow-md)] active:translate-y-0",
        outline:
          "btn-outline border border-teal text-teal bg-transparent hover:text-ivory",
        ghost: "text-teal bg-transparent hover:bg-line-soft",
        link: "btn-link text-teal p-0 h-auto normal-case tracking-normal font-medium hover:text-teal-800",
        whatsapp:
          "bg-whatsapp text-white hover:brightness-95 hover:-translate-y-0.5 hover:shadow-[var(--shadow-md)] active:translate-y-0",
        icon: "bg-white border border-line text-ink-2 hover:border-teal hover:text-teal",
        inverted:
          "bg-ivory text-teal hover:bg-white hover:-translate-y-0.5 hover:shadow-[var(--shadow-md)] active:translate-y-0 focus-visible:ring-gold focus-visible:ring-offset-teal",
      },
      size: {
        sm: "h-9 px-4 sm:h-10 sm:px-5",
        md: "h-11 px-5 sm:h-12 sm:px-7",
        lg: "h-11 px-6 sm:h-12 sm:px-8 lg:h-13 lg:px-9",
        xl: "h-12 px-7 sm:h-13 sm:px-9 lg:h-14 lg:px-11",
      },
      iconOnly: {
        true: "px-0",
        false: "",
      },
      fullWidth: {
        true: "w-full",
        false: "",
      },
    },
    compoundVariants: [
      { iconOnly: true, size: "sm", className: "size-10" },
      { iconOnly: true, size: "md", className: "size-12" },
      { iconOnly: true, size: "lg", className: "size-14" },
      { variant: "link", className: "h-auto px-0" },
    ],
    defaultVariants: {
      variant: "primary",
      size: "md",
      iconOnly: false,
      fullWidth: false,
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  loading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      iconOnly,
      fullWidth,
      asChild = false,
      loading = false,
      disabled,
      children,
      ...props
    },
    ref
  ) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        ref={ref}
        className={cn(
          buttonVariants({ variant, size, iconOnly, fullWidth }),
          className
        )}
        disabled={disabled || loading}
        aria-busy={loading || undefined}
        {...props}
      >
        {asChild ? (
          children
        ) : (
          <>
            {loading && <Loader2 className="animate-spin" aria-hidden="true" />}
            {children}
          </>
        )}
      </Comp>
    );
  }
);
Button.displayName = "Button";
