import { NextRequest, NextResponse } from "next/server";
import { getAllProducts } from "@/data/products";
import { filterAndPaginateProducts } from "@/lib/filters";
import type { SortOption } from "@/types/api";

export function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;

  const idsParam = searchParams.get("ids");
  if (idsParam) {
    const ids = idsParam.split(",").filter(Boolean);
    const items = getAllProducts().filter((p) => ids.includes(p.id));
    return NextResponse.json({
      items,
      total: items.length,
      page: 1,
      totalPages: 1,
      limit: items.length || 12,
      availableColors: [],
      availableSizes: [],
      priceBounds: { min: 0, max: 15000 },
    });
  }

  const sizes = searchParams.get("size")?.split(",").filter(Boolean) ?? [];
  const colors = searchParams.get("color")?.split(",").filter(Boolean) ?? [];
  const minRaw = searchParams.get("min");
  const maxRaw = searchParams.get("max");
  const pageRaw = searchParams.get("page");
  const limitRaw = searchParams.get("limit");
  const sort = (searchParams.get("sort") as SortOption) || "newest";

  const result = filterAndPaginateProducts(getAllProducts(), {
    category: searchParams.get("category") || undefined,
    sizes,
    colors,
    min: minRaw ? Number(minRaw) : undefined,
    max: maxRaw ? Number(maxRaw) : undefined,
    sort,
    page: pageRaw ? Number(pageRaw) : 1,
    limit: limitRaw ? Number(limitRaw) : 12,
    q: searchParams.get("q") || undefined,
  });

  return NextResponse.json(result);
}
