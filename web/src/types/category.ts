import type { CategorySlug } from "./product";

export interface Category {
  slug: CategorySlug;
  name: string;
  tagline: string;
  description: string;
  heroImage: string;
  heroAlt: string;
  order: number;
  isActive: boolean;
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
}
