"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { AmbientVideo } from "@/components/motion/AmbientVideo";
import { mosaicPhotos } from "@/data/gallery";
import { cn } from "@/lib/utils";

interface BentoTileConfig {
  id: string;
  spanClass: string;
  indices: number[];
  intervalMs: number;
  initialDelayMs: number;
}

const BENTO_TILES: BentoTileConfig[] = [
  {
    id: "tile-2",
    spanClass: "col-span-1 row-span-1",
    indices: [0, 9],
    intervalMs: 3900,
    initialDelayMs: 1400,
  },
  {
    id: "tile-3",
    spanClass: "col-span-1 row-span-2",
    indices: [1, 10],
    intervalMs: 5100,
    initialDelayMs: 2100,
  },
  {
    id: "tile-4",
    spanClass: "col-span-2 row-span-1",
    indices: [2, 11],
    intervalMs: 4700,
    initialDelayMs: 900,
  },
  {
    id: "tile-5",
    spanClass: "col-span-1 row-span-1",
    indices: [3, 12],
    intervalMs: 4200,
    initialDelayMs: 2600,
  },
  {
    id: "tile-6",
    spanClass: "col-span-1 row-span-2",
    indices: [4, 13],
    intervalMs: 5400,
    initialDelayMs: 1700,
  },
  {
    id: "tile-7",
    spanClass: "col-span-1 row-span-1",
    indices: [5, 14],
    intervalMs: 3800,
    initialDelayMs: 1100,
  },
  {
    id: "tile-8",
    spanClass: "col-span-2 row-span-2",
    indices: [6, 15],
    intervalMs: 4900,
    initialDelayMs: 2300,
  },
  {
    id: "tile-9",
    spanClass: "col-span-1 row-span-1",
    indices: [7, 16],
    intervalMs: 4500,
    initialDelayMs: 1900,
  },
  {
    id: "tile-10",
    spanClass: "col-span-2 row-span-1",
    indices: [8, 17],
    intervalMs: 5200,
    initialDelayMs: 1300,
  },
];

function SwappingBentoTile({ config }: { config: BentoTileConfig }) {
  const photos = config.indices.map((idx) => mosaicPhotos[idx]);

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
              className="object-cover object-[center_25%] transition-transform duration-700 ease-[var(--ease-brand)] group-hover:scale-106"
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
          eyebrow="Living archive"
          title="Inside the Meghbunon weave"
          description="Hover any frame to pause and inspect the piece — each tile cycles quietly through sharee drapes, three-piece styling, and handloom photography."
          ctaLabel="Browse all pieces"
          ctaHref="/shop"
        />

        <div className="mt-10 grid auto-rows-[135px] grid-flow-dense grid-cols-2 gap-2.5 sm:auto-rows-[165px] sm:grid-cols-4 sm:gap-3.5 lg:mt-14 lg:auto-rows-[190px] lg:grid-cols-6 lg:gap-4">
          {/* Featured 2x2 Autoplay Cinema Motion Tile in Bottom Gallery */}
          <Link
            href="/product/nilambari-georgette-three-piece-teal"
            className="group relative col-span-2 row-span-2 block overflow-hidden rounded-[var(--radius)] bg-teal-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-4"
          >
            <AmbientVideo
              src="/videos/meghbunon-brand-film.mp4"
              poster="/images/home/editorial/mosaic-loom-film-poster.webp"
              alt="Meghbunon Nilambari Three-Piece — weave to silky soft fabric brand film"
              className="object-center"
            />
            <div className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-t from-teal-900/75 via-transparent to-transparent" />
            <div className="absolute inset-x-0 bottom-0 z-30 flex items-end justify-between gap-2 p-4 text-ivory">
              <div className="min-w-0">
                <p className="truncate text-eyebrow text-gold">
                  Brand Film · Nilambari
                </p>
                <p className="mt-0.5 truncate text-h4 text-ivory">
                  Weave to Silky Drape
                </p>
              </div>
              <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-gold/50 bg-teal-900/60 text-gold transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </span>
            </div>
          </Link>

          {BENTO_TILES.map((tile) => (
            <SwappingBentoTile key={tile.id} config={tile} />
          ))}
        </div>

        <details className="mt-6 text-body-sm text-ink-3">
          <summary className="w-fit cursor-pointer underline underline-offset-4">
            Homepage photo credits
          </summary>
          <ul className="mt-3 space-y-2">
            <li>
              <a className="underline" href="https://commons.wikimedia.org/wiki/File:Weaving_Jamdani_01.jpg">
                Weaving Jamdani
              </a>{" "}
              by Ronju65 and{" "}
              <a className="underline" href="https://commons.wikimedia.org/wiki/File:A_traditional_Jamdani_weaver_working_at_his_handloom_in_Narayanganj,_Dhaka,_Bangladesh.jpg">
                Jamdani weaver in Narayanganj
              </a>{" "}
              by Syed Sajidul Islam, both under{" "}
              <a className="underline" href="https://creativecommons.org/licenses/by-sa/4.0/">
                CC BY-SA 4.0
              </a>. Resized and converted to WebP, with crops for display.
            </li>
            <li>
              <a className="underline" href="https://commons.wikimedia.org/wiki/File:%E0%A6%9C%E0%A6%BE%E0%A6%AE%E0%A6%A6%E0%A6%BE%E0%A6%A8%E0%A7%80_%E0%A6%B6%E0%A6%BE%E0%A6%A1%E0%A6%BC%E0%A7%80.jpg">
                Jamdani sarees at Sonargaon
              </a>{" "}
              by Salim Khandoker,{" "}
              <a className="underline" href="https://creativecommons.org/publicdomain/zero/1.0/">
                CC0 1.0
              </a>.
            </li>
            <li>
              Public-domain kantha photographs from{" "}
              <a className="underline" href="https://commons.wikimedia.org/wiki/File:Kantha_(Quilt)_LACMA_AC1994.131.1.jpg">LACMA</a>,{" "}
              <a className="underline" href="https://commons.wikimedia.org/wiki/File:Textile,_Kantha_cloth,_18th-19th_century_(CH_18452745).jpg">Cooper Hewitt</a>,{" "}
              and the{" "}
              <a className="underline" href="https://commons.wikimedia.org/wiki/File:Artist,_maker_unknown,_Bengali_-_Kantha_(Embroidered_Quilt)_-_Google_Art_Project.jpg">Philadelphia Museum of Art</a>.
            </li>
            <li>
              Additional editorial photography from{" "}
              <a className="underline" href="https://www.pexels.com/license/">Pexels</a>.
            </li>
          </ul>
        </details>
      </Container>
    </Section>
  );
}
