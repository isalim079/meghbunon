"use client";

import * as React from "react";
import { useGSAP } from "@gsap/react";
import { gsap, registerGsapPlugins } from "@/lib/gsap";

interface ThreadWeaveDividerProps {
  /** Surface tone behind the divider */
  tone?: "light" | "dark";
  label?: string;
}

/**
 * Scroll-scrubbed macro loom-thread motif inspired by interlocking warp & weft
 * motion graphics. Threads gently draw and tension across the viewport as the
 * user scrolls.
 */
export function ThreadWeaveDivider({
  tone = "light",
  label = "MEGH · BUNON",
}: ThreadWeaveDividerProps) {
  const wrapRef = React.useRef<HTMLDivElement>(null);
  const pathsRef = React.useRef<SVGSVGElement>(null);

  useGSAP(
    () => {
      registerGsapPlugins();
      const wrap = wrapRef.current;
      const svg = pathsRef.current;
      if (!wrap || !svg) return;

      const paths = Array.from(svg.querySelectorAll("path"));
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        paths.forEach((p, idx) => {
          const len = p.getTotalLength();
          gsap.set(p, {
            strokeDasharray: len,
            strokeDashoffset: len * 0.65,
          });
          gsap.to(p, {
            strokeDashoffset: 0,
            ease: "none",
            scrollTrigger: {
              trigger: wrap,
              start: "top 90%",
              end: "bottom 20%",
              scrub: 0.7 + idx * 0.08,
            },
          });
        });
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        paths.forEach((p) => {
          gsap.set(p, { strokeDasharray: "none", strokeDashoffset: 0 });
        });
      });
    },
    { scope: wrapRef }
  );

  const isDark = tone === "dark";

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className={`relative overflow-hidden py-8 sm:py-10 ${
        isDark ? "bg-teal-900" : "bg-white"
      }`}
    >
      <svg
        ref={pathsRef}
        viewBox="0 0 1440 84"
        fill="none"
        preserveAspectRatio="none"
        className="h-14 w-full sm:h-16"
      >
        <path
          d="M0 42 C 240 8, 480 76, 720 42 C 960 8, 1200 76, 1440 42"
          stroke={isDark ? "rgba(193,166,126,0.55)" : "rgba(32,53,58,0.28)"}
          strokeWidth="1.25"
        />
        <path
          d="M0 42 C 240 76, 480 8, 720 42 C 960 76, 1200 8, 1440 42"
          stroke={isDark ? "rgba(219,201,172,0.4)" : "rgba(193,166,126,0.65)"}
          strokeWidth="1.25"
        />
        <path
          d="M0 28 C 300 66, 540 12, 820 50 C 1080 82, 1260 16, 1440 34"
          stroke={isDark ? "rgba(193,166,126,0.28)" : "rgba(32,53,58,0.14)"}
          strokeWidth="0.9"
        />
        <path
          d="M0 56 C 280 18, 560 72, 860 32 C 1100 6, 1280 68, 1440 50"
          stroke={isDark ? "rgba(247,245,240,0.2)" : "rgba(193,166,126,0.38)"}
          strokeWidth="0.9"
        />
      </svg>

      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <span
          className={`px-4 text-eyebrow ${
            isDark
              ? "bg-teal-900/90 text-gold"
              : "bg-white/90 text-gold-700"
          }`}
        >
          {label}
        </span>
      </div>
    </div>
  );
}
