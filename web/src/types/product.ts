export type CategorySlug =
  | "sharee"
  | "three-piece"
  | "nokshi-katha"
  | "churi"
  | (string & {});

export interface ProductImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface ProductAttribute {
  label: string;
  value: string;
}

export interface ProductColor {
  name: string;
  hex: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  sku: string;
  slug: string;
  name: string;

  category: CategorySlug;
  subcategory?: string;

  price: number;
  comparePrice?: number;
  currency: "BDT";

  shortDescription: string;
  description: string;

  fabric: string;
  work?: string;
  origin?: string;

  attributes: ProductAttribute[];

  colors: ProductColor[];
  sizes: string[];
  measurements?: Record<string, string>;
  careInstructions: string[];

  images: ProductImage[];

  inStock: boolean;
  stockCount?: number;

  isNew?: boolean;
  isFeatured?: boolean;
  tags: string[];

  faqs?: ProductFaq[];

  seo?: {
    title?: string;
    description?: string;
    keywords?: string[];
  };
  publishedAt: string;
}
