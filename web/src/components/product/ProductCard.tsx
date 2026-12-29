import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/types/product";
import { Badge } from "@/components/ui/badge";
import { Price } from "@/components/ui/price";
import { WishlistButton } from "@/components/product/WishlistButton";
import { cn } from "@/lib/utils";

export function ProductCard({
  product,
  className,
}: {
  product: Product;
  className?: string;
}) {
  const primaryImage = product.images[0];
  const hoverImage = product.images[1];

  return (
    <article className={cn("group relative", className)}>
      {/* Sibling wishlist button — never nested inside <Link> */}
      <div className="absolute right-3 top-3 z-20 lg:opacity-0 lg:transition-opacity lg:duration-[var(--dur)] lg:group-hover:opacity-100 lg:focus-within:opacity-100">
        <WishlistButton productId={product.id} productName={product.name} />
      </div>

      <Link
        href={`/product/${product.slug}`}
        className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-4"
      >
        <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[var(--radius)] bg-ivory">
          {primaryImage && (
            <Image
              src={primaryImage.src}
              alt={primaryImage.alt}
              fill
              sizes="(max-width:639px) 50vw, (max-width:1023px) 33vw, 25vw"
              className={cn(
                "object-cover transition-transform duration-700 ease-[var(--ease-brand)] group-hover:scale-105",
                hoverImage && "lg:group-hover:opacity-0 lg:transition-all lg:duration-500"
              )}
            />
          )}

          {hoverImage && (
            <Image
              src={hoverImage.src}
              alt={hoverImage.alt}
              fill
              sizes="(max-width:639px) 50vw, (max-width:1023px) 33vw, 25vw"
              className="hidden object-cover opacity-0 transition-all duration-500 ease-[var(--ease-brand)] lg:block lg:group-hover:scale-105 lg:group-hover:opacity-100"
            />
          )}

          {/* Subtle champagne-gold hairline frame & diagonal sheen sweep on hover */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 border border-transparent transition-colors duration-500 group-hover:border-gold/50"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 -left-full z-10 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-1000 ease-[var(--ease-brand)] group-hover:translate-x-[360%]"
          />

          {/* Top-left stacked badges */}
          {(product.isNew || !product.inStock) && (
            <div className="pointer-events-none absolute left-3 top-3 z-10 flex flex-col items-start gap-1.5">
              {!product.inStock && <Badge variant="soldOut">Sold out</Badge>}
              {product.isNew && product.inStock && (
                <Badge variant="new">New</Badge>
              )}
            </div>
          )}
        </div>

        <div className="mt-4">
          <h3 className="text-h4 line-clamp-2 text-teal transition-colors group-hover:text-teal-600">
            {product.name}
          </h3>
          <p className="mt-1 line-clamp-1 text-body-sm text-ink-3">
            {product.fabric}
          </p>
          <Price
            price={product.price}
            comparePrice={product.comparePrice}
            className="mt-2"
          />

          {product.colors.length > 0 && (
            <div
              className="mt-3 flex items-center gap-1.5"
              aria-label={`Available in ${product.colors.map((c) => c.name).join(", ")}`}
            >
              {product.colors.slice(0, 4).map((color) => (
                <span
                  key={color.name}
                  title={color.name}
                  className="size-3.5 rounded-full border border-ink-5"
                  style={{ backgroundColor: color.hex }}
                />
              ))}
              {product.colors.length > 4 && (
                <span className="text-body-sm text-ink-3">
                  +{product.colors.length - 4}
                </span>
              )}
            </div>
          )}
        </div>
      </Link>
    </article>
  );
}
