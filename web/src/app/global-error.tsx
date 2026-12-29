"use client";

import * as React from "react";
import { RotateCcw } from "lucide-react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="flex min-h-dvh items-center justify-center bg-ivory px-6 text-teal antialiased">
        <div className="w-full max-w-lg rounded-[var(--radius)] border border-line bg-white p-8 text-center sm:p-12">
          <p className="text-eyebrow text-gold-700">Meghbunon</p>
          <h1 className="text-h2 mt-3 text-teal">Something went wrong</h1>
          <p className="text-body mt-4 text-ink-2">
            We hit an unexpected error while rendering the page. Please try
            refreshing.
          </p>
          {error.digest && (
            <p className="mt-3 text-body-sm text-ink-4">
              Reference: {error.digest}
            </p>
          )}
          <div className="mt-8">
            <button
              type="button"
              onClick={() => reset()}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-[var(--radius)] bg-teal px-7 text-btn text-ivory cursor-pointer transition-colors hover:bg-teal-800"
            >
              <RotateCcw className="size-4" aria-hidden="true" />
              <span>Reload page</span>
            </button>
          </div>
        </div>
      </body>
    </html>
  );
}
