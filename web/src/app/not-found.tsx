"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useGSAP } from "@gsap/react";
import { gsap, registerGsapPlugins } from "@/lib/gsap";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Button } from "@/components/ui/button";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default function NotFound() {
  const ref = React.useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      registerGsapPlugins();
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(el.children, {
          y: 24,
          opacity: 0,
          duration: 0.75,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform,opacity",
        });
      });
    },
    { scope: ref }
  );

  return (
    <div className="flex min-h-dvh flex-col bg-white">
      <AnnouncementBar />
      <Navbar />
      <main id="content" className="flex flex-1 items-center">
        <Section
          variant="ivory"
          size="lg"
          className="loom-weave w-full flex-1"
        >
          <Container size="narrow">
            <div
              ref={ref}
              className="rounded-[var(--radius)] border border-line bg-white p-8 text-center sm:p-14"
            >
              <Image
                src="/brand/loader-light.svg"
                alt="Meghbunon emblem"
                width={72}
                height={72}
                className="mx-auto"
              />
              <div className="mt-6">
                <Eyebrow className="justify-center">404 — Page not found</Eyebrow>
              </div>
              <h1 className="text-h1 mt-3 text-teal">
                This thread has wandered off the loom
              </h1>
              <p className="text-body-lg mx-auto mt-5 max-w-[46ch] text-ink-2">
                The page you are looking for may have moved or sold out. Explore
                our handwoven sharee and three-piece collections instead.
              </p>
              <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
                <Button variant="primary" size="lg" asChild>
                  <Link href="/shop/sharee">
                    <span>Shop sharee</span>
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link href="/shop/three-piece">Shop three-piece</Link>
                </Button>
              </div>
              <div className="mt-6 flex items-center justify-center gap-6 text-body-sm text-ink-3">
                <Link href="/" className="hover:text-teal">
                  Home
                </Link>
                <Link href="/lookbook" className="hover:text-teal">
                  Lookbook
                </Link>
                <Link href="/faq" className="hover:text-teal">
                  FAQ
                </Link>
              </div>
            </div>
          </Container>
        </Section>
      </main>
      <Footer />
    </div>
  );
}
