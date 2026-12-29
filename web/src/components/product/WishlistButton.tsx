"use client";

import { Heart } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { toggleWishlist } from "@/store/slices/wishlistSlice";

export function WishlistButton({
  productId,
  productName,
  className,
}: {
  productId: string;
  productName: string;
  className?: string;
}) {
  const dispatch = useAppDispatch();
  const isSaved = useAppSelector((state) =>
    state.wishlist.ids.includes(productId)
  );

  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        dispatch(toggleWishlist(productId));
      }}
      aria-label={
        isSaved
          ? `Remove ${productName} from wishlist`
          : `Save ${productName} to wishlist`
      }
      aria-pressed={isSaved}
      className={cn(
        "inline-flex size-10 items-center justify-center rounded-[var(--radius)] border border-line bg-white/95 text-ink-2 backdrop-blur-xs cursor-pointer",
        "transition-all duration-[var(--dur-fast)] ease-[var(--ease-brand)]",
        "hover:border-teal hover:text-teal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2",
        isSaved && "border-teal text-teal",
        className
      )}
    >
      <Heart
        className={cn("size-4", isSaved && "fill-teal text-teal")}
        aria-hidden="true"
      />
    </button>
  );
}
