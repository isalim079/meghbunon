import type { Product } from "@/types/product";
import type {
  PaginatedProductsResponse,
  ProductFilterParams,
  SortOption,
} from "@/types/api";

export function filterAndPaginateProducts(
  allProducts: Product[],
  params: ProductFilterParams = {}
): PaginatedProductsResponse {
  const {
    category,
    sizes = [],
    colors = [],
    min,
    max,
    sort = "newest",
    page = 1,
    limit = 12,
    q,
  } = params;

  const baseForMeta = category
    ? allProducts.filter((p) => p.category === category)
    : allProducts;

  const availableColors = Array.from(
    new Set(baseForMeta.flatMap((p) => p.colors.map((c) => c.name)))
  ).sort();

  const availableSizes = Array.from(
    new Set(baseForMeta.flatMap((p) => p.sizes))
  );

  const prices = baseForMeta.map((p) => p.price);
  const priceBounds = {
    min: prices.length ? Math.min(...prices) : 0,
    max: prices.length ? Math.max(...prices) : 15000,
  };

  let filtered = [...baseForMeta];

  if (q && q.trim()) {
    const query = q.trim().toLowerCase();
    filtered = filtered.filter(
      (p) =>
        p.name.toLowerCase().includes(query) ||
        p.fabric.toLowerCase().includes(query) ||
        p.shortDescription.toLowerCase().includes(query) ||
        p.sku.toLowerCase().includes(query) ||
        p.tags.some((t) => t.toLowerCase().includes(query))
    );
  }

  if (sizes.length > 0) {
    filtered = filtered.filter((p) =>
      sizes.some((size) => p.sizes.includes(size))
    );
  }

  if (colors.length > 0) {
    const lowered = colors.map((c) => c.toLowerCase());
    filtered = filtered.filter((p) =>
      p.colors.some((c) => lowered.includes(c.name.toLowerCase()))
    );
  }

  if (typeof min === "number" && !Number.isNaN(min)) {
    filtered = filtered.filter((p) => p.price >= min);
  }
  if (typeof max === "number" && !Number.isNaN(max)) {
    filtered = filtered.filter((p) => p.price <= max);
  }

  filtered.sort((a, b) => {
    switch (sort) {
      case "price-asc":
        return a.price - b.price;
      case "price-desc":
        return b.price - a.price;
      case "featured":
        return Number(Boolean(b.isFeatured)) - Number(Boolean(a.isFeatured));
      case "newest":
      default:
        return (
          new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
        );
    }
  });

  const safeLimit = Math.max(1, Math.min(limit, 48));
  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / safeLimit));
  const safePage = Math.max(1, Math.min(page, totalPages));
  const start = (safePage - 1) * safeLimit;
  const items = filtered.slice(start, start + safeLimit);

  return {
    items,
    total,
    page: safePage,
    totalPages,
    limit: safeLimit,
    availableColors,
    availableSizes,
    priceBounds,
  };
}

export function parseSearchParamsToFilter(
  sp: Record<string, string | string[] | undefined>,
  categoryOverride?: string
): ProductFilterParams {
  const toStr = (v: string | string[] | undefined) =>
    Array.isArray(v) ? v[0] : v;
  const toList = (v: string | string[] | undefined) => {
    if (!v) return [];
    const raw = Array.isArray(v) ? v.join(",") : v;
    return raw
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
  };

  const sortRaw = toStr(sp.sort);
  const validSorts: SortOption[] = [
    "newest",
    "price-asc",
    "price-desc",
    "featured",
  ];
  const sort: SortOption = validSorts.includes(sortRaw as SortOption)
    ? (sortRaw as SortOption)
    : "newest";

  const minRaw = toStr(sp.min);
  const maxRaw = toStr(sp.max);
  const pageRaw = toStr(sp.page);

  return {
    category: categoryOverride ?? toStr(sp.category),
    sizes: toList(sp.size),
    colors: toList(sp.color),
    min: minRaw ? Number(minRaw) : undefined,
    max: maxRaw ? Number(maxRaw) : undefined,
    sort,
    page: pageRaw ? Math.max(1, Number(pageRaw) || 1) : 1,
    q: toStr(sp.q),
  };
}
