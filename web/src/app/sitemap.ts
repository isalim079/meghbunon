import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/site";
import { getActiveCategories } from "@/data/categories";
import { getAllProducts } from "@/data/products";
import { getAllLookbookPosts } from "@/data/lookbook";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;
  const launchDate = new Date("2026-12-28T00:00:00.000Z");

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: base, lastModified: launchDate, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/shop`, lastModified: launchDate, changeFrequency: "daily", priority: 0.9 },
    { url: `${base}/lookbook`, lastModified: launchDate, changeFrequency: "weekly", priority: 0.8 },
    { url: `${base}/faq`, lastModified: launchDate, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/about`, lastModified: launchDate, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/contact`, lastModified: launchDate, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/shipping-delivery`, lastModified: launchDate, changeFrequency: "monthly", priority: 0.5 },
    { url: `${base}/return-refund-policy`, lastModified: launchDate, changeFrequency: "monthly", priority: 0.5 },
    { url: `${base}/privacy-policy`, lastModified: launchDate, changeFrequency: "yearly", priority: 0.4 },
    { url: `${base}/terms`, lastModified: launchDate, changeFrequency: "yearly", priority: 0.4 },
  ];

  const categoryRoutes: MetadataRoute.Sitemap = getActiveCategories().map(
    (cat) => ({
      url: `${base}/shop/${cat.slug}`,
      lastModified: launchDate,
      changeFrequency: "weekly",
      priority: 0.9,
    })
  );

  const productRoutes: MetadataRoute.Sitemap = getAllProducts().map(
    (product) => ({
      url: `${base}/product/${product.slug}`,
      lastModified: new Date(product.publishedAt),
      changeFrequency: "weekly",
      priority: 0.85,
    })
  );

  const lookbookRoutes: MetadataRoute.Sitemap = getAllLookbookPosts().map(
    (post) => ({
      url: `${base}/lookbook/${post.slug}`,
      lastModified: new Date(post.updatedAt),
      changeFrequency: "monthly",
      priority: 0.75,
    })
  );

  return [
    ...staticRoutes,
    ...categoryRoutes,
    ...productRoutes,
    ...lookbookRoutes,
  ];
}
