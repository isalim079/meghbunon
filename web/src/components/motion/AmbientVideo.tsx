"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface AmbientVideoProps {
  src: string;
  poster: string;
  alt: string;
  className?: string;
}

/**
 * Muted, seamless ambient product motion loop.
 * Renders the poster image immediately for zero-CLS LCP and cross-fades the
 * video in once playable. Automatically stays on the static poster when the
 * user has `prefers-reduced-motion: reduce`.
 */
export function AmbientVideo({
  src,
  poster,
  alt,
  className,
}: AmbientVideoProps) {
  const [reducedMotion, setReducedMotion] = React.useState(false);
  const [isReady, setIsReady] = React.useState(false);
  const [hasError, setHasError] = React.useState(false);

  React.useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  if (reducedMotion || hasError) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={poster}
        alt={alt}
        className={cn("h-full w-full object-cover", className)}
      />
    );
  }

  return (
    <div className="relative h-full w-full overflow-hidden">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={poster}
        alt={alt}
        aria-hidden={isReady}
        className={cn(
          "absolute inset-0 h-full w-full object-cover transition-opacity duration-700",
          isReady ? "opacity-0" : "opacity-100",
          className
        )}
      />
      <video
        src={src}
        poster={poster}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-label={alt}
        onCanPlay={() => setIsReady(true)}
        onError={() => setHasError(true)}
        className={cn(
          "h-full w-full object-cover transition-opacity duration-700",
          isReady ? "opacity-100" : "opacity-0",
          className
        )}
      />
    </div>
  );
}
