import { formatBDT } from "@/lib/format";
import { cn } from "@/lib/utils";

export function Price({
  price,
  comparePrice,
  size = "sm",
  className,
}: {
  price: number;
  comparePrice?: number;
  size?: "sm" | "md";
  className?: string;
}) {
  return (
    <div className={cn("flex items-baseline gap-2.5", className)}>
      <span
        className={cn(
          size === "md" ? "text-price" : "text-price-sm",
          "text-teal"
        )}
      >
        {formatBDT(price)}
      </span>
      {comparePrice && comparePrice > price && (
        <span className="text-body-sm text-ink-4 line-through tabular-nums">
          {formatBDT(comparePrice)}
        </span>
      )}
    </div>
  );
}
