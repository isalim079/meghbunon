"use client";

import Link from "next/link";
import { Heart, Trash2 } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { clearWishlist } from "@/store/slices/wishlistSlice";
import { useGetProductsByIdsQuery } from "@/store/api/productsApi";
import { ProductCard } from "@/components/product/ProductCard";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

export function WishlistClient() {
  const dispatch = useAppDispatch();
  const { ids, hydrated } = useAppSelector((state) => state.wishlist);

  const { data, isLoading } = useGetProductsByIdsQuery(ids, {
    skip: !hydrated || ids.length === 0,
  });

  if (!hydrated || isLoading) {
    return (
      <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="space-y-3">
            <Skeleton className="aspect-[3/4] w-full" />
            <Skeleton className="h-5 w-3/4" />
          </div>
        ))}
      </div>
    );
  }

  if (ids.length === 0 || !data || data.items.length === 0) {
    return (
      <div className="rounded-[var(--radius)] border border-line bg-ivory px-6 py-16 text-center">
        <Heart className="mx-auto size-10 text-gold-700" aria-hidden="true" />
        <h2 className="text-h3 mt-4 text-teal">Your wishlist is empty</h2>
        <p className="text-body mx-auto mt-3 max-w-[44ch] text-ink-2">
          Tap the heart icon on any sharee or three-piece to save pieces here
          while you decide.
        </p>
        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <Button variant="primary" asChild>
            <Link href="/shop/sharee">Explore sharee</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/shop/three-piece">Explore three-piece</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8 flex items-center justify-between border-b border-line pb-4">
        <p className="text-body-sm text-ink-3">
          {data.items.length} saved {data.items.length === 1 ? "piece" : "pieces"}
        </p>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => dispatch(clearWishlist())}
        >
          <Trash2 className="size-4" aria-hidden="true" />
          <span>Clear all</span>
        </Button>
      </div>

      <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-3 sm:gap-x-5 sm:gap-y-10 lg:grid-cols-4 lg:gap-x-6 lg:gap-y-14">
        {data.items.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
