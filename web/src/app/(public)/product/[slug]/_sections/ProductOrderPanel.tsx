"use client";

import * as React from "react";
import Link from "next/link";
import { Check, Minus, Plus, ShieldCheck, Truck } from "lucide-react";
import type { Product } from "@/types/product";
import { WhatsAppOrderButton } from "@/components/product/WhatsAppOrderButton";
import { WishlistButton } from "@/components/product/WishlistButton";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

export function ProductOrderPanel({ product }: { product: Product }) {
  const [selectedColor, setSelectedColor] = React.useState(
    product.colors[0]?.name ?? ""
  );
  const [selectedSize, setSelectedSize] = React.useState(
    product.sizes[0] ?? ""
  );
  const [qty, setQty] = React.useState(1);

  return (
    <div className="space-y-6">
      {/* Colours */}
      {product.colors.length > 0 && (
        <div>
          <p className="text-body-sm text-ink-3">
            Colour:{" "}
            <span className="font-medium text-teal">{selectedColor}</span>
          </p>
          <div className="mt-3 flex flex-wrap gap-2.5">
            {product.colors.map((color) => {
              const active = selectedColor === color.name;
              return (
                <button
                  key={color.name}
                  type="button"
                  onClick={() => setSelectedColor(color.name)}
                  aria-label={`Select colour ${color.name}`}
                  aria-pressed={active}
                  className={cn(
                    "inline-flex min-h-11 items-center gap-2 rounded-[var(--radius)] border px-3.5 text-body-sm cursor-pointer transition-colors",
                    active
                      ? "border-teal bg-ivory text-teal font-medium"
                      : "border-line bg-white text-ink-2 hover:border-teal"
                  )}
                >
                  <span
                    className="size-4 rounded-full border border-ink-5"
                    style={{ backgroundColor: color.hex }}
                  />
                  <span>{color.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Sizes (shown for stitched 3-piece; sharees are free-size) */}
      {product.sizes.length > 0 ? (
        <div>
          <div className="flex items-center justify-between">
            <p className="text-body-sm text-ink-3">
              Size:{" "}
              <span className="font-medium text-teal">{selectedSize}</span>
            </p>
            <Link
              href="/faq#faq-stitched-sizes"
              className="text-body-sm text-gold-700 underline underline-offset-4 hover:text-teal"
            >
              Size guide
            </Link>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {product.sizes.map((size) => {
              const active = selectedSize === size;
              return (
                <button
                  key={size}
                  type="button"
                  onClick={() => setSelectedSize(size)}
                  aria-pressed={active}
                  className={cn(
                    "inline-flex size-12 items-center justify-center rounded-[var(--radius)] border text-body-sm font-medium cursor-pointer transition-colors",
                    active
                      ? "border-teal bg-teal text-ivory"
                      : "border-line bg-white text-teal hover:border-teal"
                  )}
                >
                  {size}
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        <p className="text-body-sm text-ink-3">
          Size: <span className="font-medium text-teal">Free size (12 hands / 5.5 m)</span>
        </p>
      )}

      {/* Quantity + Primary CTAs */}
      <div className="flex flex-wrap items-center gap-2.5 pt-1 sm:gap-3">
        <div className="inline-flex h-11 items-center rounded-[var(--radius)] border border-line bg-white sm:h-12">
          <button
            type="button"
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            aria-label="Decrease quantity"
            className="inline-flex size-10 items-center justify-center text-teal cursor-pointer hover:bg-line-soft sm:size-11"
          >
            <Minus className="size-3.5" aria-hidden="true" />
          </button>
          <span className="w-8 text-center text-body-sm font-medium text-teal tabular-nums sm:w-9">
            {qty}
          </span>
          <button
            type="button"
            onClick={() => setQty((q) => Math.min(10, q + 1))}
            aria-label="Increase quantity"
            className="inline-flex size-10 items-center justify-center text-teal cursor-pointer hover:bg-line-soft sm:size-11"
          >
            <Plus className="size-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 min-w-44">
          <WhatsAppOrderButton
            product={product}
            sizeOption={selectedSize || undefined}
            colorOption={selectedColor || undefined}
            qty={qty}
            size="md"
          />
        </div>

        <WishlistButton
          productId={product.id}
          productName={product.name}
          className="size-11 sm:size-12"
        />
      </div>

      {/* Enquiry fallback */}
      <Button variant="outline" size="md" fullWidth asChild>
        <Link
          href={`/contact?product=${encodeURIComponent(product.name)}&sku=${encodeURIComponent(product.sku)}`}
        >
          Send an order enquiry instead
        </Link>
      </Button>

      {/* Delivery & authenticity notes */}
      <ul className="space-y-3 border-t border-line pt-6 text-body-sm text-ink-2">
        <li className="flex items-start gap-3">
          <Truck className="mt-0.5 size-4 shrink-0 text-gold-700" aria-hidden="true" />
          <span>
            {siteConfig.delivery.dhaka} · {siteConfig.delivery.outsideDhaka}
          </span>
        </li>
        <li className="flex items-start gap-3">
          <Check className="mt-0.5 size-4 shrink-0 text-gold-700" aria-hidden="true" />
          <span>Cash on Delivery available inside Dhaka Metro</span>
        </li>
        <li className="flex items-start gap-3">
          <ShieldCheck className="mt-0.5 size-4 shrink-0 text-gold-700" aria-hidden="true" />
          <span>7-day unworn exchange & quality guarantee</span>
        </li>
      </ul>
    </div>
  );
}
