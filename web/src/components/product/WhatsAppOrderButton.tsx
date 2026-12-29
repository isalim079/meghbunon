import { Button, type ButtonProps } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { buildOrderUrl } from "@/lib/whatsapp";
import type { Product } from "@/types/product";

export interface WhatsAppOrderButtonProps
  extends Omit<ButtonProps, "asChild" | "variant"> {
  product: Product;
  sizeOption?: string;
  colorOption?: string;
  qty?: number;
  label?: string;
}

export function WhatsAppOrderButton({
  product,
  sizeOption,
  colorOption,
  qty = 1,
  label = "Order on WhatsApp",
  size = "lg",
  fullWidth = true,
  className,
  ...props
}: WhatsAppOrderButtonProps) {
  const href = buildOrderUrl(product, {
    size: sizeOption,
    color: colorOption,
    qty,
  });

  if (!product.inStock) {
    return (
      <Button
        variant="outline"
        size={size}
        fullWidth={fullWidth}
        disabled
        className={className}
        {...props}
      >
        Currently Sold Out
      </Button>
    );
  }

  return (
    <Button
      variant="whatsapp"
      size={size}
      fullWidth={fullWidth}
      asChild
      className={className}
      {...props}
    >
      <a href={href} target="_blank" rel="noopener noreferrer">
        <WhatsAppIcon className="size-4" />
        <span>{label}</span>
      </a>
    </Button>
  );
}
