import { siteConfig } from "@/data/site";
import { formatBDT } from "@/lib/format";
import type { Product } from "@/types/product";

export function buildOrderUrl(
  product: Product,
  opts: { size?: string; color?: string; qty?: number; number?: string } = {}
): string {
  const targetNumber = opts.number || siteConfig.whatsapp;
  const lines = [
    `Hello Meghbunon! I'd like to order:`,
    ``,
    `*${product.name}*`,
    `SKU: ${product.sku}`,
    opts.size ? `Size: ${opts.size}` : null,
    opts.color ? `Colour: ${opts.color}` : null,
    `Quantity: ${opts.qty ?? 1}`,
    `Price: ${formatBDT(product.price)}`,
    ``,
    `${siteConfig.url}/product/${product.slug}`,
  ]
    .filter((line): line is string => line !== null)
    .join("\n");

  return `https://wa.me/${targetNumber}?text=${encodeURIComponent(lines)}`;
}

export function buildGeneralWhatsAppUrl(
  message?: string,
  number?: string
): string {
  const targetNumber = number || siteConfig.whatsapp;
  const text =
    message ||
    "Hello Meghbunon! I have a question about your sharee and three-piece collection.";
  return `https://wa.me/${targetNumber}?text=${encodeURIComponent(text)}`;
}
