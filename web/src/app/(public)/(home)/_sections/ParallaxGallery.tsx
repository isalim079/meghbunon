"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useGSAP } from "@gsap/react";
import { gsap, registerGsapPlugins } from "@/lib/gsap";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { galleryPool, type GalleryPhoto } from "@/data/gallery";

const COL_1: GalleryPhoto[] = [galleryPool[0], galleryPool[7], galleryPool[4]];
const COL_2: GalleryPhoto[] = [galleryPool[3], galleryPool[1], galleryPool[8]];
const COL_3: GalleryPhoto[] = [galleryPool[2], galleryPool[5], galleryPool[6]];

function ParallaxFrame({
  photo,
  aspectClass,
}: {
  photo: GalleryPhoto;
  aspectClass: string;
}) {
  return (
    <Link
      href={photo.href}
      className="group relative block overflow-hidden rounded-[var(--radius)] bg-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-4"
    >
      <div className={`relative w-full overflow-hidden ${aspectClass}`}>
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          sizes="(max-width:639px) 50vw, (max-width:1023px) 33vw, 30vw"
          className="object-cover object-top transition-transform duration-700 ease-[var(--ease-brand)] group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-teal-900/75 via-teal-900/10 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-95" />
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-4 text-ivory sm:p-5">
          <div>
            <p className="text-eyebrow text-gold">{photo.subtitle}</p>
            <p className="mt-1 text-body-sm font-medium text-ivory sm:text-h4">
              {photo.title}
            </p>
          </div>
          <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-gold/40 bg-teal-900/50 text-gold transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </span>
        </div>
      </div>
    </Link>
  );
}

export function ParallaxGallery() {
  const sectionRef = React.useRef<HTMLDivElement>(null);
  const col1Ref = React.useRef<HTMLDivElement>(null);
  const col2Ref = React.useRef<HTMLDivElement>(null);
  const col3Ref = React.useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      registerGsapPlugins();
      const scope = sectionRef.current;
      if (!scope) return;

      const mm = gsap.matchMedia();

      // Multi-speed counter-parallax on desktop/tablet
      mm.add(
        "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
        () => {
          if (col1Ref.current) {
            gsap.fromTo(
              col1Ref.current,
              { yPercent: -6 },
              {
                yPercent: 6,
                ease: "none",
                scrollTrigger: {
                  trigger: scope,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 1.1,
                },
              }
            );
          }
          if (col2Ref.current) {
            gsap.fromTo(
              col2Ref.current,
              { yPercent: 8 },
              {
                yPercent: -8,
                ease: "none",
                scrollTrigger: {
                  trigger: scope,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 1.1,
                },
              }
            );
          }
          if (col3Ref.current) {
            gsap.fromTo(
              col3Ref.current,
              { yPercent: -5 },
              {
                yPercent: 5,
                ease: "none",
                scrollTrigger: {
                  trigger: scope,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 1.1,
                },
              }
            );
          }
        }
      );

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set([col1Ref.current, col2Ref.current, col3Ref.current], {
          yPercent: 0,
          clearProps: "all",
        });
      });
    },
    { scope: sectionRef }
  );

  return (
    <Section variant="white" size="md">
      <Container>
        <SectionHeading
          eyebrow="Editorial parallax"
          title="Drape, light & handloom geometry"
          description="Scroll through our seasonal archive of Rupganj jamdani, Rajshahi silk, and tailored three-piece silhouettes."
          ctaLabel="View full collection"
          ctaHref="/shop"
        />

        <div
          ref={sectionRef}
          className="mt-10 overflow-hidden py-4 lg:mt-14 lg:py-8"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 md:gap-6 lg:gap-7">
            {/* Column 1 — downward parallax */}
            <div ref={col1Ref} className="flex flex-col gap-4 md:gap-6 lg:gap-7 will-change-transform">
              <ParallaxFrame photo={COL_1[0]} aspectClass="aspect-[3/4]" />
              <ParallaxFrame photo={COL_1[1]} aspectClass="aspect-[4/4]" />
              <ParallaxFrame photo={COL_1[2]} aspectClass="aspect-[3/4]" />
            </div>

            {/* Column 2 — upward counter-parallax */}
            <div ref={col2Ref} className="flex flex-col gap-4 md:gap-6 lg:gap-7 will-change-transform">
              <ParallaxFrame photo={COL_2[0]} aspectClass="aspect-[4/5]" />
              <ParallaxFrame photo={COL_2[1]} aspectClass="aspect-[3/4]" />
              <ParallaxFrame photo={COL_2[2]} aspectClass="aspect-[4/4]" />
            </div>

            {/* Column 3 — subtle downward parallax */}
            <div ref={col3Ref} className="hidden flex-col gap-4 md:flex md:gap-6 lg:gap-7 will-change-transform">
              <ParallaxFrame photo={COL_3[0]} aspectClass="aspect-[3/4]" />
              <ParallaxFrame photo={COL_3[1]} aspectClass="aspect-[4/5]" />
              <ParallaxFrame photo={COL_3[2]} aspectClass="aspect-[3/4]" />
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
