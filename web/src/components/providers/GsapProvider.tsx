"use client";

import * as React from "react";
import { registerGsapPlugins } from "@/lib/gsap";

export function GsapProvider({ children }: { children: React.ReactNode }) {
  React.useEffect(() => {
    registerGsapPlugins();
  }, []);

  return <>{children}</>;
}
