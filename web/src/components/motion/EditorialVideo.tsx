"use client";

import * as React from "react";
import { Pause, Play } from "lucide-react";
import { cn } from "@/lib/utils";

interface EditorialVideoProps {
  src: string;
  poster: string;
  alt: string;
  /** Autoplay muted when in viewport (default true). Set false for click-to-play documentary mode. */
  autoPlayInView?: boolean;
  /** Show a subtle accessible play/pause toggle button (recommended for documentary sections). */
  showPlayToggle?: boolean;
  className?: string;
}

/**
 * Viewport-aware luxury editorial video player:
 * - Renders the poster image immediately to prevent CLS.
 * - Lazy-loads the video source only when approaching the viewport.
 * - Automatically plays when in viewport and pauses when scrolled out.
 * - Respects `prefers-reduced-motion: reduce`.
 */
export function EditorialVideo({
  src,
  poster,
  alt,
  autoPlayInView = true,
  showPlayToggle = false,
  className,
}: EditorialVideoProps) {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const videoRef = React.useRef<HTMLVideoElement>(null);

  const [shouldLoad, setShouldLoad] = React.useState(false);
  const [inView, setInView] = React.useState(false);
  const [isReady, setIsReady] = React.useState(false);
  const [isPlaying, setIsPlaying] = React.useState(false);
  const [userPaused, setUserPaused] = React.useState(false);
  const [reducedMotion, setReducedMotion] = React.useState(false);

  React.useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Lazy-load observer (loads slightly before entering viewport)
  React.useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setShouldLoad(true);
      return;
    }
    const loadObs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          loadObs.disconnect();
        }
      },
      { rootMargin: "280px 0px" }
    );
    loadObs.observe(el);
    return () => loadObs.disconnect();
  }, []);

  // Play/pause viewport observer
  React.useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const playObs = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { threshold: 0.2 }
    );
    playObs.observe(el);
    return () => playObs.disconnect();
  }, []);

  // Control playback cleanly based on viewport visibility, reduced motion & user toggle
  React.useEffect(() => {
    const video = videoRef.current;
    if (!video || !shouldLoad) return;

    if (inView && autoPlayInView && !reducedMotion && !userPaused) {
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {
          setIsPlaying(false);
        });
      }
    } else if (!inView) {
      video.pause();
    }
  }, [inView, autoPlayInView, reducedMotion, userPaused, shouldLoad]);

  const handleTogglePlay = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      setUserPaused(false);
      setShouldLoad(true);
      video.play().catch(() => {});
    } else {
      setUserPaused(true);
      video.pause();
    }
  };

  return (
    <div ref={containerRef} className="relative h-full w-full overflow-hidden">
      {/* Instant poster layer — zero layout shift */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={poster}
        alt={alt}
        loading="lazy"
        aria-hidden={isReady && isPlaying}
        className={cn(
          "absolute inset-0 h-full w-full object-cover transition-opacity duration-500",
          isReady && isPlaying ? "opacity-0" : "opacity-100",
          className
        )}
      />

      {shouldLoad && (
        <video
          ref={videoRef}
          src={src}
          poster={poster}
          muted
          loop
          playsInline
          preload="metadata"
          aria-label={alt}
          onCanPlay={() => setIsReady(true)}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          className={cn(
            "h-full w-full object-cover transition-opacity duration-500",
            isReady && isPlaying ? "opacity-100" : "opacity-0",
            className
          )}
        />
      )}

      {showPlayToggle && (
        <button
          type="button"
          onClick={handleTogglePlay}
          aria-label={isPlaying ? "Pause craftsmanship film" : "Play craftsmanship film"}
          className="absolute bottom-4 right-4 z-10 inline-flex size-11 cursor-pointer items-center justify-center rounded-full border border-ivory/40 bg-teal-900/75 text-ivory backdrop-blur-sm transition-all duration-[var(--dur)] ease-[var(--ease-brand)] hover:border-gold hover:bg-teal-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
        >
          {isPlaying ? (
            <Pause className="size-4" aria-hidden="true" />
          ) : (
            <Play className="ml-0.5 size-4" aria-hidden="true" />
          )}
        </button>
      )}
    </div>
  );
}
