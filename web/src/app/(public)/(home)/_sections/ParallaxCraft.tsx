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

export function ParallaxCraft() {
  const sectionRef = React.useRef<HTMLElement>(null);
  const bgRef = React.useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      registerGsapPlugins();
      const section = sectionRef.current;
      const bg = bgRef.current;
      if (!section || !bg) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          bg,
          { yPercent: -10, scale: 1.14 },
          {
            yPercent: 10,
            scale: 1.14,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(bg, { yPercent: 0, scale: 1, clearProps: "all" });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-teal-900 py-24 text-ivory sm:py-32 lg:py-40"
    >
      {/* Parallax Background Image */}
      <div
        ref={bgRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 will-change-transform"
      >
        <Image
          src="/images/home/editorial/rupganj-weaver.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center opacity-45"
        />
      </div>

      {/* Deep teal readability scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-teal-900/90 via-teal-900/75 to-teal-900/60"
      />

      <Container className="relative z-10">
        <div className="max-w-[58ch]">
          <Eyebrow tone="dark">Rupganj · Narayanganj</Eyebrow>
          <h2 className="text-h1 mt-4 text-ivory">
            Fourteen days on a wooden pit loom
          </h2>
          <p className="text-body-lg mt-5 text-teal-200 font-normal">
            Every Meghbunon jamdani motif is inserted by hand with a bamboo
            kandul — never printed, never rushed. That quiet human rhythm is
            what you feel when the cloth drapes across your shoulder.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button variant="gold" size="lg" asChild>
              <Link href="/lookbook/inside-rupganj-how-a-meghbunon-jamdani-is-woven">
                <span>Read the Rupganj story</span>
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </Button>
            <Button variant="inverted" size="lg" asChild>
              <Link href="/shop/sharee">Explore handloom sharees</Link>
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
