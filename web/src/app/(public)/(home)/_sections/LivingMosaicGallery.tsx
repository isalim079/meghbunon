"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { galleryPool, type GalleryPhoto } from "@/data/gallery";
import { cn } from "@/lib/utils";

interface BentoTileConfig {
  id: string;
  spanClass: string;
  indices: number[];
  intervalMs: number;
  initialDelayMs: number;
}

// 10 varied small & large bento blocks cycling through all 24 curated photos
const BENTO_TILES: BentoTileConfig[] = [
  {
    id: "tile-1",
    spanClass: "col-span-2 row-span-2",
    indices: [0, 10, 1],
    intervalMs: 4400,
    initialDelayMs: 600,
  },
  {
    id: "tile-2",
    spanClass: "col-span-1 row-span-1",
    indices: [7, 14, 21],
    intervalMs: 3900,
    initialDelayMs: 1400,
  },
  {
    id: "tile-3",
    spanClass: "col-span-1 row-span-2",
    indices: [3, 6, 12],
    intervalMs: 5100,
    initialDelayMs: 2100,
  },
  {
    id: "tile-4",
    spanClass: "col-span-2 row-span-1",
    indices: [16, 17, 18],
    intervalMs: 4700,
    initialDelayMs: 900,
  },
  {
    id: "tile-5",
    spanClass: "col-span-1 row-span-1",
    indices: [8, 19, 20],
    intervalMs: 4200,
    initialDelayMs: 2600,
  },
  {
    id: "tile-6",
    spanClass: "col-span-1 row-span-2",
    indices: [2, 11, 22],
    intervalMs: 5400,
    initialDelayMs: 1700,
  },
  {
    id: "tile-7",
    spanClass: "col-span-1 row-span-1",
    indices: [9, 15, 23],
    intervalMs: 3800,
    initialDelayMs: 1100,
  },
  {
    id: "tile-8",
    spanClass: "col-span-2 row-span-2",
    indices: [13, 4, 5],
    intervalMs: 4900,
    initialDelayMs: 2300,
  },
  {
    id: "tile-9",
    spanClass: "col-span-1 row-span-1",
    indices: [18, 7, 14],
    intervalMs: 4500,
    initialDelayMs: 1900,
  },
  {
    id: "tile-10",
    spanClass: "col-span-2 row-span-1",
    indices: [10, 16, 19],
    intervalMs: 5200,
    initialDelayMs: 1300,
  },
];

function SwappingBentoTile({ config }: { config: BentoTileConfig }) {
  const photos: GalleryPhoto[] = config.indices.map(
    (idx) => galleryPool[idx % galleryPool.length]
  );

  const [activeSlot, setActiveSlot] = React.useState(0);
  const [hovered, setHovered] = React.useState(false);

  React.useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || hovered) return;

    let intervalId: number | undefined;
    const startTimeout = window.setTimeout(() => {
      intervalId = window.setInterval(() => {
        setActiveSlot((prev) => (prev + 1) % photos.length);
      }, config.intervalMs);
    }, config.initialDelayMs);

    return () => {
      window.clearTimeout(startTimeout);
      if (intervalId) window.clearInterval(intervalId);
    };
  }, [hovered, config.intervalMs, config.initialDelayMs, photos.length]);

  const current = photos[activeSlot];

  return (
    <Link
      href={current.href}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      className={cn(
        "group relative block overflow-hidden rounded-[var(--radius)] border border-line bg-ivory transition-colors duration-500 hover:border-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal",
        config.spanClass
      )}
    >
      {/* Stacked cross-fading image layers in-place */}
      {photos.map((photo, idx) => {
        const isActive = idx === activeSlot;
        return (
          <div
            key={`${config.id}-${photo.id}-${idx}`}
            aria-hidden={!isActive}
            className={cn(
              "absolute inset-0 transition-all duration-1000 ease-[var(--ease-brand)]",
              isActive
                ? "z-10 opacity-100 scale-100"
                : "z-0 opacity-0 scale-105"
            )}
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(max-width:639px) 50vw, (max-width:1023px) 33vw, 25vw"
              className="object-cover object-top transition-transform duration-700 ease-[var(--ease-brand)] group-hover:scale-106"
            />
          </div>
        );
      })}

      {/* Hover scrim & caption */}
      <div className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-t from-teal-900/80 via-teal-900/20 to-transparent opacity-0 transition-opacity duration-400 group-hover:opacity-100 group-focus-visible:opacity-100" />
      <div className="absolute inset-x-0 bottom-0 z-30 flex items-end justify-between gap-2 p-3.5 text-ivory opacity-0 translate-y-2 transition-all duration-400 ease-[var(--ease-brand)] group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 sm:p-4">
        <div className="min-w-0">
          <p className="truncate text-eyebrow text-gold">{current.subtitle}</p>
          <p className="mt-0.5 truncate text-body-sm font-medium text-ivory">
            {current.title}
          </p>
        </div>
        <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-full border border-gold/50 bg-teal-900/60 text-gold">
          <ArrowUpRight className="size-3.5" aria-hidden="true" />
        </span>
      </div>

      {/* Subtle gold indicator dots showing in-place swap */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-2.5 top-2.5 z-20 flex gap-1 opacity-70 transition-opacity group-hover:opacity-100"
      >
        {photos.map((_, idx) => (
          <span
            key={idx}
            className={cn(
              "h-1 rounded-full transition-all duration-500",
              idx === activeSlot ? "w-3.5 bg-gold" : "w-1 bg-white/60"
            )}
          />
        ))}
      </div>
    </Link>
  );
}

export function LivingMosaicGallery() {
  return (
    <Section variant="white" size="md">
      <Container>
        <SectionHeading
          eyebrow="Living archive · 24 frames"
          title="Inside the Meghbunon weave"
          description="Hover any frame to pause and inspect the piece — each tile cycles quietly through our sharee, three-piece, and Rupganj loom archive."
          ctaLabel="Browse all pieces"
          ctaHref="/shop"
        />

        <div className="mt-10 grid auto-rows-[135px] grid-flow-dense grid-cols-2 gap-2.5 sm:auto-rows-[165px] sm:grid-cols-4 sm:gap-3.5 lg:mt-14 lg:auto-rows-[190px] lg:grid-cols-6 lg:gap-4">
          {BENTO_TILES.map((tile) => (
            <SwappingBentoTile key={tile.id} config={tile} />
          ))}
        </div>
      </Container>
    </Section>
  );
}
