import * as React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Button } from "@/components/ui/button";

export interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  ctaLabel?: string;
  ctaHref?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  ctaLabel,
  ctaHref,
  align = "left",
  tone = "light",
  className,
}: SectionHeadingProps) {
  const isCenter = align === "center";
  const isDark = tone === "dark";

  return (
    <div
      className={cn(
        "flex flex-col gap-6",
        !isCenter && "lg:flex-row lg:items-end lg:justify-between",
        isCenter && "items-center text-center",
        className
      )}
    >
      <div className={cn(isCenter ? "max-w-[56ch]" : "max-w-[640px]")}>
        {eyebrow && <Eyebrow tone={tone}>{eyebrow}</Eyebrow>}
        <h2
          className={cn(
            "text-h2 mt-3",
            isDark ? "text-ivory" : "text-teal"
          )}
        >
          {title}
        </h2>
        {description && (
          <p
            className={cn(
              "text-body-lg mt-4 lg:mt-5",
              isDark ? "text-teal-200 font-normal" : "text-ink-2"
            )}
          >
            {description}
          </p>
        )}
      </div>

      {ctaLabel && ctaHref && (
        <Button
          variant="link"
          asChild
          className={cn(
            "self-start lg:self-end",
            isDark && "text-gold hover:text-gold-300"
          )}
        >
          <Link href={ctaHref}>
            <span>{ctaLabel}</span>
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </Button>
      )}
    </div>
  );
}
