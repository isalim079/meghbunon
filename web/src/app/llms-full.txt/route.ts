import { NextResponse } from "next/server";
import { siteConfig } from "@/data/site";
import { getAllProducts } from "@/data/products";
import { getActiveCategories } from "@/data/categories";
import { faqItems } from "@/data/faq";
import { formatBDT } from "@/lib/format";

export const dynamic = "force-static";

export function GET() {
  const base = siteConfig.url;
  const products = getAllProducts();
  const categories = getActiveCategories();

  const lines: string[] = [
    `# ${siteConfig.name} (${siteConfig.nameBn}) — Full Catalogue & FAQ`,
    ``,
    `> ${siteConfig.description}`,
    ``,
    `Website: ${base}`,
    `WhatsApp: ${siteConfig.whatsappNumbers.map((n) => n.label).join(" / ")}`,
    `Email: ${siteConfig.email}`,
    `Base: ${siteConfig.address.display} (${siteConfig.address.displayBn}) — Online & nationwide courier delivery`,
    ``,
    `## Categories`,
    ``,
  ];

  for (const cat of categories) {
    lines.push(`### ${cat.name} (${base}/shop/${cat.slug})`);
    lines.push(cat.description);
    lines.push(``);
  }

  lines.push(`## Products (${products.length})`);
  lines.push(``);

  for (const p of products) {
    lines.push(`### ${p.name} — ${formatBDT(p.price)}`);
    lines.push(`- URL: ${base}/product/${p.slug}`);
    lines.push(`- SKU: ${p.sku}`);
    lines.push(`- Category: ${p.category}`);
    lines.push(`- Fabric: ${p.fabric}`);
    if (p.origin) lines.push(`- Origin: ${p.origin}`);
    lines.push(`- Availability: ${p.inStock ? "In Stock" : "Sold Out"}`);
    if (p.sizes.length) lines.push(`- Sizes: ${p.sizes.join(", ")}`);
    lines.push(`- Summary: ${p.shortDescription}`);
    lines.push(``);
  }

  lines.push(`## Frequently Asked Questions`);
  lines.push(``);

  for (const faq of faqItems) {
    lines.push(`### ${faq.question}`);
    lines.push(faq.answer);
    lines.push(``);
  }

  return new NextResponse(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}
