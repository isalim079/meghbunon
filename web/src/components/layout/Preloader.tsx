"use client";

import * as React from "react";
import Image from "next/image";

export function Preloader() {
  const [visible, setVisible] = React.useState(false);
  const [leaving, setLeaving] = React.useState(false);

  React.useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const seen = window.sessionStorage.getItem("meghbunon_preloader_seen");
    if (seen) return;

    window.sessionStorage.setItem("meghbunon_preloader_seen", "1");

    const showFrame = window.requestAnimationFrame(() => setVisible(true));
    const leaveTimer = window.setTimeout(() => setLeaving(true), 700);
    const hideTimer = window.setTimeout(() => setVisible(false), 1100);

    return () => {
      window.cancelAnimationFrame(showFrame);
      window.clearTimeout(leaveTimer);
      window.clearTimeout(hideTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-ivory transition-transform duration-500 ease-[var(--ease-brand)] ${
        leaving ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      <Image
        src="/brand/loader-light.svg"
        alt=""
        width={96}
        height={96}
        priority
      />
      <p className="mt-4 text-eyebrow text-gold-700">Meghbunon</p>
    </div>
  );
}
