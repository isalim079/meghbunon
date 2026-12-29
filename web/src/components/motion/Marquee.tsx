"use client";

import * as React from "react";
import { useGSAP } from "@gsap/react";
import { gsap, registerGsapPlugins } from "@/lib/gsap";

const ITEMS = [
  "Woven from Cloud & Thread",
  "Rupganj Handloom Jamdani",
  "Jessore Hand-Stitched Nokshi Katha",
  "Tailored Bangladeshi Three-Piece",
  "Reshmi & Kacher Churi",
  "Pathrail Tangail Taant",
  "Nationwide Delivery Across Bangladesh",
];

export function Marquee() {
  const trackRef = React.useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      registerGsapPlugins();
      const track = trackRef.current;
      if (!track) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.to(track, {
          xPercent: -50,
          duration: 28,
          ease: "none",
          repeat: -1,
        });
      });
    },
    { scope: trackRef }
  );

  return (
    <div
      className="overflow-hidden border-y border-gold/25 bg-teal py-3.5 text-ivory"
      aria-label="Meghbunon craft highlights"
    >
      <div ref={trackRef} className="flex w-max items-center gap-10">
        {[...ITEMS, ...ITEMS].map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center gap-10">
            <span className="text-eyebrow whitespace-nowrap text-ivory">
              {item}
            </span>
            <span
              className="inline-block size-1.5 rotate-45 bg-gold"
              aria-hidden="true"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
