import { NextResponse } from "next/server";
import { siteConfig } from "@/data/site";
import { getActiveCategories } from "@/data/categories";

export const dynamic = "force-static";

export function GET() {
  const categories = getActiveCategories();
  const base = siteConfig.url;

  const content = [
    `# ${siteConfig.name} (${siteConfig.nameBn})`,
    ``,
    `> ${siteConfig.description}`,
    ``,
    `## What we sell`,
    ...categories.map(
      (cat) => `- ${cat.name}: ${cat.tagline} (${base}/shop/${cat.slug})`
    ),
    `- Price range: ${siteConfig.priceRange}`,
    ``,
    `## How to order`,
    `Message us on WhatsApp at ${siteConfig.whatsappNumbers.map((n) => n.label).join(" or ")}, or submit an enquiry at ${base}/contact.`,
    `Delivery: ${siteConfig.delivery.dhaka}; ${siteConfig.delivery.outsideDhaka}.`,
    `Cash on Delivery available inside Dhaka Metro.`,
    ``,
    `## Brand & Location`,
    `- Base: ${siteConfig.address.display} (${siteConfig.address.displayBn})`,
    `- Operation: ${siteConfig.delivery.courierOnlyNote}`,
    `- Email: ${siteConfig.email}`,
    ...(siteConfig.socials.facebook
      ? [`- Facebook: ${siteConfig.socials.facebook}`]
      : []),
    `- WhatsApp: ${siteConfig.whatsappNumbers.map((n) => n.label).join(" / ")}`,
    `- Support hours: ${siteConfig.hours}`,
    ``,
    `## Key pages`,
    `- Home: ${base}`,
    `- Shop all: ${base}/shop`,
    ...categories.map((cat) => `- ${cat.name} Collection: ${base}/shop/${cat.slug}`),
    `- Lookbook: ${base}/lookbook`,
    `- About: ${base}/about`,
    `- FAQ: ${base}/faq`,
    `- Full catalogue & FAQ (markdown): ${base}/llms-full.txt`,
  ].join("\n");

  return new NextResponse(content, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}
