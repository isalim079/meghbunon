"use client";

import * as React from "react";
import Image from "next/image";
import type { ProductImage } from "@/types/product";
import { cn } from "@/lib/utils";

export function ProductGallery({ images }: { images: ProductImage[] }) {
  const [activeIndex, setActiveIndex] = React.useState(0);
  const current = images[activeIndex] ?? images[0];

  if (!current) return null;

  return (
    <div className="grid gap-4 lg:grid-cols-[88px_1fr]">
      {/* Thumbnails (vertical rail at lg, horizontal strip below lg) */}
      {images.length > 1 && (
        <div className="order-2 flex gap-3 overflow-x-auto pb-1 lg:order-1 lg:flex-col lg:overflow-visible">
          {images.map((img, idx) => (
            <button
              key={`${img.src}-${idx}`}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`View image ${idx + 1} of ${images.length}`}
              aria-current={idx === activeIndex ? "true" : undefined}
              className={cn(
                "relative aspect-[3/4] w-20 shrink-0 overflow-hidden rounded-[var(--radius)] border bg-ivory cursor-pointer transition-colors lg:w-full",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal",
                idx === activeIndex
                  ? "border-teal ring-1 ring-teal"
                  : "border-line hover:border-gold"
              )}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="96px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}

      {/* Main image */}
      <div className="order-1 lg:order-2">
        <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[var(--radius)] bg-ivory">
          <Image
            src={current.src}
            alt={current.alt}
            fill
            sizes="(max-width:1023px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </div>
    </div>
  );
}
