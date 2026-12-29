"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { RotateCcw } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { useGSAP } from "@gsap/react";
import { gsap, registerGsapPlugins } from "@/lib/gsap";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Button } from "@/components/ui/button";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const ref = React.useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      registerGsapPlugins();
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(el.children, {
          y: 22,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform,opacity",
        });
      });
    },
    { scope: ref }
  );

  return (
    <Section
      variant="ivory"
      size="lg"
      className="loom-weave flex min-h-[75dvh] items-center"
    >
      <Container size="narrow">
        <div
          ref={ref}
          className="rounded-[var(--radius)] border border-line bg-white p-8 text-center sm:p-12"
        >
          <Image
            src="/brand/icon.svg"
            alt="Meghbunon emblem"
            width={52}
            height={52}
            className="mx-auto"
          />
          <div className="mt-6">
            <Eyebrow className="justify-center">Unexpected interruption</Eyebrow>
          </div>
          <h1 className="text-h2 mt-3 text-teal">
            A thread slipped on our end
          </h1>
          <p className="text-body-lg mx-auto mt-4 max-w-[46ch] text-ink-2">
            We could not load this section right now. You can retry immediately,
            return to the homepage, or message our Dhaka studio on WhatsApp.
          </p>
          {error.digest && (
            <p className="mt-3 text-body-sm text-ink-4">
              Reference: {error.digest}
            </p>
          )}
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button variant="primary" size="lg" onClick={() => reset()}>
              <RotateCcw className="size-4" aria-hidden="true" />
              <span>Try again</span>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link href="/">Return home</Link>
            </Button>
            <Button variant="whatsapp" size="lg" asChild>
              <a
                href={buildGeneralWhatsAppUrl(
                  "Hello Meghbunon! I encountered an error on meghbunon.com and need assistance."
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon className="size-4" />
                <span>WhatsApp help</span>
              </a>
            </Button>
          </div>
        </div>
      </Container>
    </Section>
  );
}
