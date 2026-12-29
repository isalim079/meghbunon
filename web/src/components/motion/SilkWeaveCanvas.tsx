"use client";

import * as React from "react";

interface SilkWeaveCanvasProps {
  /** 0..1 scroll progress passed from parent ScrollTrigger */
  progressRef?: React.RefObject<number>;
  className?: string;
}

/**
 * Procedural 60fps flowing silk-ribbon & golden warp-thread canvas inspired by
 * 3D textile motion graphics (flowing cloth waves + luminous loom threads).
 * Responds smoothly to scroll progress and pointer movement, and renders a
 * static frame under `prefers-reduced-motion: reduce`.
 */
export function SilkWeaveCanvas({
  progressRef,
  className,
}: SilkWeaveCanvasProps) {
  const canvasRef = React.useRef<HTMLCanvasElement>(null);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduced = mq.matches;
    const onMqChange = (e: MediaQueryListEvent) => {
      reduced = e.matches;
    };
    mq.addEventListener("change", onMqChange);

    let rafId = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let time = 0;
    let pointerX = 0.5;
    let pointerY = 0.5;
    let targetX = 0.5;
    let targetY = 0.5;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        targetX = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
        targetY = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
      }
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const drawFrame = (t: number) => {
      const scrollP = progressRef?.current ?? 0;
      pointerX += (targetX - pointerX) * 0.04;
      pointerY += (targetY - pointerY) * 0.04;

      // Deep midnight teal base gradient
      const bg = ctx.createLinearGradient(0, 0, width, height);
      bg.addColorStop(0, "#0F1D21");
      bg.addColorStop(0.5, "#182B30");
      bg.addColorStop(1, "#101E22");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, width, height);

      // Layer 1: Sculptural flowing silk wave bands (Pin 4 inspiration)
      const bandCount = 5;
      for (let b = 0; b < bandCount; b++) {
        const ratio = b / (bandCount - 1);
        const baseY =
          height * (0.2 + ratio * 0.62) + (pointerY - 0.5) * 28 * (b - 2);
        const amp = 32 + b * 11 + scrollP * 24;
        const freq = 0.0024 + b * 0.00055;
        const phase = t * (0.45 + b * 0.08) + scrollP * 4.5 + b * 1.3;

        ctx.beginPath();
        ctx.moveTo(0, height);
        for (let x = 0; x <= width; x += 18) {
          const wave1 = Math.sin(x * freq + phase) * amp;
          const wave2 =
            Math.cos(x * freq * 1.8 - phase * 0.7 + pointerX * 2.2) *
            (amp * 0.35);
          ctx.lineTo(x, baseY + wave1 + wave2);
        }
        ctx.lineTo(width, height);
        ctx.closePath();

        const bandGrad = ctx.createLinearGradient(0, baseY - amp, 0, height);
        const alpha = 0.14 + ratio * 0.08;
        bandGrad.addColorStop(0, `rgba(47, 74, 80, ${alpha})`);
        bandGrad.addColorStop(0.45, `rgba(24, 43, 48, ${alpha * 0.8})`);
        bandGrad.addColorStop(1, "rgba(15, 29, 33, 0)");
        ctx.fillStyle = bandGrad;
        ctx.fill();
      }

      // Layer 2: Luminous interlocking golden warp & weft threads (Pins 2, 3, 5 inspiration)
      const threadCount = 16;
      for (let i = 0; i < threadCount; i++) {
        const norm = i / (threadCount - 1);
        const yCenter =
          height * (0.14 + norm * 0.74) + (pointerY - 0.5) * 18 * (norm - 0.5);
        const amp = 18 + Math.sin(norm * Math.PI) * 34;
        const freq = 0.0031 + (i % 3) * 0.0007;
        const speed = 0.38 + (i % 4) * 0.09;
        const phase = t * speed + scrollP * 5.2 + i * 0.55;

        ctx.beginPath();
        for (let x = 0; x <= width; x += 12) {
          const y =
            yCenter +
            Math.sin(x * freq + phase) * amp +
            Math.sin(x * freq * 2.3 - phase * 0.6 + pointerX * 1.8) * (amp * 0.25);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }

        const isGoldAccent = i % 3 === 0;
        ctx.lineWidth = isGoldAccent ? 1.15 : 0.65;
        ctx.strokeStyle = isGoldAccent
          ? `rgba(193, 166, 126, ${0.22 + Math.sin(t + i) * 0.06})`
          : `rgba(219, 201, 172, ${0.09 + norm * 0.05})`;
        ctx.stroke();
      }
    };

    const tick = () => {
      if (!reduced) {
        time += 0.012;
        drawFrame(time);
        rafId = window.requestAnimationFrame(tick);
      } else {
        drawFrame(1.4);
      }
    };

    tick();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      mq.removeEventListener("change", onMqChange);
    };
  }, [progressRef]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={className}
    />
  );
}
