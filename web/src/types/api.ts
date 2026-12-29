import type { Product } from "./product";

export type SortOption = "newest" | "price-asc" | "price-desc" | "featured";

export interface ProductFilterParams {
  category?: string;
  sizes?: string[];
  colors?: string[];
  min?: number;
  max?: number;
  sort?: SortOption;
  page?: number;
  limit?: number;
  q?: string;
}

export interface PaginatedProductsResponse {
  items: Product[];
  total: number;
  page: number;
  totalPages: number;
  limit: number;
  availableColors: string[];
  availableSizes: string[];
  priceBounds: { min: number; max: number };
}

export interface EnquiryPayload {
  name: string;
  phone: string;
  email?: string;
  productName?: string;
  productSku?: string;
  size?: string;
  color?: string;
  message: string;
}

export interface EnquiryResponse {
  ok: boolean;
  referenceId: string;
  message: string;
}
