"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useGSAP } from "@gsap/react";
import { gsap, registerGsapPlugins } from "@/lib/gsap";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Button } from "@/components/ui/button";
import { SilkWeaveCanvas } from "@/components/motion/SilkWeaveCanvas";

interface CraftChapter {
  index: string;
  label: string;
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  href: string;
  cta: string;
  floatLeft: { title: string; detail: string };
  floatRight: { title: string; detail: string };
}

const CHAPTERS: CraftChapter[] = [
  {
    index: "01",
    label: "Jamdani",
    eyebrow: "Chapter 01 · Rupganj Pit Loom",
    title: "Hand-inserted zari suspended in airy cotton",
    description:
      "Every geometric diamond and floral buti is laid thread by thread with a bamboo kandul — giving Meghla Jamdani its featherlight, translucent drape.",
    image: "/images/home/editorial/jamdani-weaver.webp",
    alt: "Jamdani weaver working between taut warp threads on a traditional loom",
    href: "/product/meghla-jamdani-midnight-teal",
    cta: "Inspect Jamdani",
    floatLeft: {
      title: "84-Count Warp",
      detail: "Combed handloom cotton-silk",
    },
    floatRight: {
      title: "14 Loom Days",
      detail: "Discontinuous weft inlay",
    },
  },
  {
    index: "02",
    label: "Nokshi Katha",
    eyebrow: "Chapter 02 · Jessore & Jamalpur",
    title: "Four layers of cotton bound by living stitches",
    description:
      "Rhythmic hand-worked kantha running stitches sculpt padma lotus medallions and river waves into heirloom quilts and wearable tussar stoles.",
    image: "/images/home/editorial/kantha-panel.webp",
    alt: "Historic kantha panel with multicolored silk embroidery on layered cotton",
    href: "/shop/nokshi-katha",
    cta: "Explore Nokshi Katha",
    floatLeft: {
      title: "4-Ply Cotton",
      detail: "Unbleached breathable layers",
    },
    floatRight: {
      title: "6–8 Weeks",
      detail: "Hand-worked kantha ripple",
    },
  },
  {
    index: "03",
    label: "Three-Piece",
    eyebrow: "Chapter 03 · Dhaka Tailored Editions",
    title: "Fluid silhouettes cut for Bengal's monsoon & sun",
    description:
      "Breathable cotton-silk kameez, tailored trousers, and flowing 2.5-metre muslin ornas engineered for effortless all-day movement.",
    image: "/images/home/editorial/salwar-rose.webp",
    alt: "Rose-colored salwar kameez with a flowing patterned dupatta",
    href: "/shop/three-piece",
    cta: "Explore Three-Piece",
    floatLeft: {
      title: "Voile Lining",
      detail: "100% breathable cotton inside",
    },
    floatRight: {
      title: "2.5m Orna",
      detail: "Sheer bordered muslin drape",
    },
  },
  {
    index: "04",
    label: "Churi",
    eyebrow: "Chapter 04 · Old Dhaka Glass & Brass",
    title: "Matte reshmi glass & antique brass kankon",
    description:
      "Curated stacks of velvet-finish Reshmi Churi and translucent Kacher Churi designed to echo the quiet palette of our handloom sharees.",
    image: "/images/home/editorial/bangles-detail.webp",
    alt: "Close-up of colorful bangles stacked on a wrist",
    href: "/shop/churi",
    cta: "Explore Churi",
    floatLeft: {
      title: "Velvet Matte",
      detail: "Kiln-fired Reshmi glass",
    },
    floatRight: {
      title: "Brass Kankon",
      detail: "Hand-textured antique spacers",
    },
  },
];

export function WeaveMotionShowcase() {
  const wrapperRef = React.useRef<HTMLDivElement>(null);
  const progressRef = React.useRef<number>(0);
  const cardStageRef = React.useRef<HTMLDivElement>(null);
  const floatLeftRef = React.useRef<HTMLDivElement>(null);
  const floatRightRef = React.useRef<HTMLDivElement>(null);
  const progressBarRef = React.useRef<HTMLDivElement>(null);

  const [activeIndex, setActiveIndex] = React.useState(0);
  const [tilt, setTilt] = React.useState({ rx: 0, ry: 0 });

  useGSAP(
    () => {
      registerGsapPlugins();
      const wrapper = wrapperRef.current;
      if (!wrapper) return;

      const mm = gsap.matchMedia();

      // Desktop: pinned scroll-scrubbed 4-chapter textile motion showcase
      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          gsap.to(
            {},
            {
              scrollTrigger: {
                trigger: wrapper,
                start: "top top",
                end: "+=220%",
                pin: true,
                scrub: 0.8,
                onUpdate: (self) => {
                  const p = self.progress;
                  progressRef.current = p;

                  if (progressBarRef.current) {
                    progressBarRef.current.style.transform = `scaleX(${Math.max(0.04, p)})`;
                  }

                  const idx = Math.min(
                    CHAPTERS.length - 1,
                    Math.floor(p * CHAPTERS.length)
                  );
                  setActiveIndex((prev) => (prev === idx ? prev : idx));

                  // Counter-floating product callout physics
                  const wave = Math.sin(p * Math.PI * 4);
                  if (floatLeftRef.current) {
                    gsap.set(floatLeftRef.current, {
                      y: wave * -18,
                      x: Math.cos(p * Math.PI * 2) * -8,
                    });
                  }
                  if (floatRightRef.current) {
                    gsap.set(floatRightRef.current, {
                      y: wave * 20,
                      x: Math.cos(p * Math.PI * 2) * 8,
                    });
                  }
                },
              },
            }
          );
        }
      );

      // Gentle ambient floating loop for mobile / reduced-scroll contexts
      mm.add("(max-width: 1023px) and (prefers-reduced-motion: no-preference)", () => {
        if (floatLeftRef.current) {
          gsap.to(floatLeftRef.current, {
            y: -10,
            duration: 2.6,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          });
        }
        if (floatRightRef.current) {
          gsap.to(floatRightRef.current, {
            y: 10,
            duration: 3.1,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          });
        }
      });
    },
    { scope: wrapperRef }
  );

  const handleStageMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardStageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -ny * 9, ry: nx * 11 });
  };

  const handleStageLeave = () => setTilt({ rx: 0, ry: 0 });

  const chapter = CHAPTERS[activeIndex];

  return (
    <section
      ref={wrapperRef}
      aria-label="Anatomy of Bangladeshi Craft Motion Showcase"
      className="relative overflow-hidden bg-teal-900 py-16 text-ivory lg:flex lg:min-h-[100dvh] lg:items-center lg:py-20"
    >
      {/* Procedural 60fps Silk Wave & Golden Warp-Thread Canvas */}
      <SilkWeaveCanvas
        progressRef={progressRef}
        className="pointer-events-none absolute inset-0 h-full w-full"
      />

      <Container className="relative z-10">
        {/* Top chapter selector & scroll-scrub progress bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-5">
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            {CHAPTERS.map((item, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={item.index}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`inline-flex h-10 cursor-pointer items-center gap-2 rounded-[var(--radius)] border px-4 text-body-sm transition-all duration-300 ${
                    active
                      ? "border-gold bg-gold/15 text-ivory"
                      : "border-white/15 bg-transparent text-teal-200 hover:border-gold/50 hover:text-ivory"
                  }`}
                >
                  <span className="text-eyebrow text-gold">{item.index}</span>
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          <div className="hidden items-center gap-3 lg:flex">
            <span className="text-eyebrow text-teal-200">Scroll to weave</span>
            <div className="h-px w-28 overflow-hidden bg-white/15">
              <div
                ref={progressBarRef}
                className="h-full w-full origin-left bg-gold transition-transform duration-150"
                style={{
                  transform: `scaleX(${(activeIndex + 1) / CHAPTERS.length})`,
                }}
              />
            </div>
          </div>
        </div>

        {/* Main 2-column motion stage */}
        <div className="mt-10 grid items-center gap-10 lg:mt-12 lg:grid-cols-12 lg:gap-14">
          {/* Left: Chapter Editorial Narrative */}
          <div className="lg:col-span-5">
            <Eyebrow tone="dark">{chapter.eyebrow}</Eyebrow>
            <h2 className="text-h2 mt-4 text-ivory">{chapter.title}</h2>
            <p className="text-body-lg mt-5 text-teal-200 font-normal">
              {chapter.description}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button variant="gold" size="lg" asChild>
                <Link href={chapter.href}>
                  <span>{chapter.cta}</span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>

          {/* Right: 3D Perspective Floating Product Stage */}
          <div
            ref={cardStageRef}
            onMouseMove={handleStageMove}
            onMouseLeave={handleStageLeave}
            className="relative mx-auto w-full max-w-[440px] lg:col-span-7 lg:max-w-[500px]"
            style={{ perspective: "1200px" }}
          >
            {/* Floating Left Craft Callout */}
            <div
              ref={floatLeftRef}
              className="pointer-events-none absolute -left-2 top-8 z-20 hidden border border-gold/35 bg-teal-900/85 px-4 py-3 backdrop-blur-md sm:block lg:-left-10"
            >
              <p className="text-eyebrow text-gold">{chapter.floatLeft.title}</p>
              <p className="mt-1 text-body-sm text-ivory">
                {chapter.floatLeft.detail}
              </p>
            </div>

            {/* Center 3D Tilting Editorial Frame */}
            <div
              className="relative aspect-[3/4] w-full overflow-hidden rounded-[var(--radius)] border border-gold/30 bg-teal-800 shadow-[var(--shadow-lg)] transition-transform duration-500 ease-[var(--ease-brand)] will-change-transform"
              style={{
                transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
              }}
            >
              {CHAPTERS.map((item, idx) => (
                <div
                  key={item.index}
                  aria-hidden={idx !== activeIndex}
                  className={`absolute inset-0 transition-all duration-700 ease-[var(--ease-brand)] ${
                    idx === activeIndex
                      ? "scale-100 opacity-100"
                      : "pointer-events-none scale-105 opacity-0"
                  }`}
                >
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width:1023px) 90vw, 500px"
                    className="object-cover object-top"
                  />
                </div>
              ))}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-teal-900/50 via-transparent to-transparent" />
            </div>

            {/* Floating Right Craft Callout */}
            <div
              ref={floatRightRef}
              className="pointer-events-none absolute -right-2 bottom-10 z-20 hidden border border-gold/35 bg-teal-900/85 px-4 py-3 backdrop-blur-md sm:block lg:-right-10"
            >
              <p className="text-eyebrow text-gold">{chapter.floatRight.title}</p>
              <p className="mt-1 text-body-sm text-ivory">
                {chapter.floatRight.detail}
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
