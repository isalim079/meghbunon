import type { ProductImage } from "./product";

export type LookbookBlock =
  | { type: "heading"; level: 2 | 3; text: string }
  | { type: "paragraph"; text: string }
  | { type: "image"; src: string; alt: string; caption?: string }
  | { type: "list"; items: string[] }
  | { type: "quote"; text: string; attribution?: string };

export interface LookbookPost {
  slug: string;
  title: string;
  excerpt: string;
  coverImage: ProductImage;
  author: string;
  publishedAt: string;
  updatedAt: string;
  readingMinutes: number;
  tags: string[];
  relatedProductSlugs: string[];
  body: LookbookBlock[];
}
