"use client";

import * as React from "react";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import * as Dialog from "@radix-ui/react-dialog";
import { SlidersHorizontal, X } from "lucide-react";
import type { PaginatedProductsResponse, SortOption } from "@/types/api";
import type { Category } from "@/types/category";
import { useGetProductsQuery } from "@/store/api/productsApi";
import { ProductCard } from "@/components/product/ProductCard";
import { Chip } from "@/components/ui/chip";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: "newest", label: "Newest first" },
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
];

export function ShopCatalogClient({
  initialData,
  categories,
  lockedCategory,
}: {
  initialData: PaginatedProductsResponse;
  categories: Category[];
  lockedCategory?: string;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [drawerOpen, setDrawerOpen] = React.useState(false);

  const selectedCategory =
    lockedCategory ?? searchParams.get("category") ?? "";
  const selectedColors = React.useMemo(
    () => searchParams.get("color")?.split(",").filter(Boolean) ?? [],
    [searchParams]
  );
  const selectedSizes = React.useMemo(
    () => searchParams.get("size")?.split(",").filter(Boolean) ?? [],
    [searchParams]
  );
  const sort = (searchParams.get("sort") as SortOption) || "newest";
  const query = searchParams.get("q") || "";
  const page = Math.max(1, Number(searchParams.get("page")) || 1);

  const hasClientFilters = Boolean(
    (!lockedCategory && selectedCategory) ||
      selectedColors.length > 0 ||
      selectedSizes.length > 0 ||
      sort !== "newest" ||
      query ||
      page > 1
  );

  const { data: fetchedData, isFetching } = useGetProductsQuery(
    {
      category: selectedCategory || undefined,
      colors: selectedColors,
      sizes: selectedSizes,
      sort,
      page,
      q: query || undefined,
    },
    { skip: !hasClientFilters }
  );

  const data = hasClientFilters && fetchedData ? fetchedData : initialData;

  const updateParams = (updates: Record<string, string | null>) => {
    const next = new URLSearchParams(searchParams.toString());
    Object.entries(updates).forEach(([key, value]) => {
      if (value === null || value === "") {
        next.delete(key);
      } else {
        next.set(key, value);
      }
    });
    if (!("page" in updates)) {
      next.delete("page");
    }
    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const toggleListValue = (key: "color" | "size", value: string, list: string[]) => {
    const next = list.includes(value)
      ? list.filter((item) => item !== value)
      : [...list, value];
    updateParams({ [key]: next.length ? next.join(",") : null });
  };

  const clearAll = () => {
    router.replace(pathname, { scroll: false });
  };

  const activeFilterCount =
    selectedColors.length +
    selectedSizes.length +
    (!lockedCategory && selectedCategory ? 1 : 0) +
    (query ? 1 : 0);

  const FilterControls = (
    <div className="space-y-6">
      {!lockedCategory && (
        <div>
          <p className="text-eyebrow text-gold-700">Category</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Chip
              selected={!selectedCategory}
              onClick={() => updateParams({ category: null })}
            >
              All
            </Chip>
            {categories.map((cat) => (
              <Chip
                key={cat.slug}
                selected={selectedCategory === cat.slug}
                onClick={() => updateParams({ category: cat.slug })}
              >
                {cat.name}
              </Chip>
            ))}
          </div>
        </div>
      )}

      {data.availableColors.length > 0 && (
        <div>
          <p className="text-eyebrow text-gold-700">Colour</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {data.availableColors.map((color) => (
              <Chip
                key={color}
                selected={selectedColors.includes(color)}
                onClick={() => toggleListValue("color", color, selectedColors)}
              >
                {color}
              </Chip>
            ))}
          </div>
        </div>
      )}

      {data.availableSizes.length > 0 && (
        <div>
          <p className="text-eyebrow text-gold-700">Size (Three-Piece)</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {data.availableSizes.map((size) => (
              <Chip
                key={size}
                selected={selectedSizes.includes(size)}
                onClick={() => toggleListValue("size", size, selectedSizes)}
              >
                {size}
              </Chip>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  return (
    <div>
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-y border-line py-4">
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setDrawerOpen(true)}
            className="lg:hidden"
          >
            <SlidersHorizontal className="size-4" aria-hidden="true" />
            <span>
              Filters{activeFilterCount > 0 ? ` (${activeFilterCount})` : ""}
            </span>
          </Button>
          <p className="text-body-sm text-ink-3">
            Showing <span className="font-medium text-teal">{data.items.length}</span> of{" "}
            <span className="font-medium text-teal">{data.total}</span> pieces
          </p>
        </div>

        <div className="flex items-center gap-3">
          <label htmlFor="shop-sort" className="text-body-sm text-ink-3">
            Sort
          </label>
          <select
            id="shop-sort"
            value={sort}
            onChange={(e) => updateParams({ sort: e.target.value })}
            className="h-10 rounded-[var(--radius)] border border-line bg-white px-3 text-body-sm text-teal focus:border-teal focus:outline-none"
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Desktop inline filters */}
      <div className="hidden border-b border-line py-6 lg:block">
        {FilterControls}
      </div>

      {/* Active filter chips */}
      {activeFilterCount > 0 && (
        <div className="mt-5 flex flex-wrap items-center gap-2">
          {query && (
            <Chip removable selected onClick={() => updateParams({ q: null })}>
              Search: “{query}”
            </Chip>
          )}
          {!lockedCategory && selectedCategory && (
            <Chip
              removable
              selected
              onClick={() => updateParams({ category: null })}
            >
              {categories.find((c) => c.slug === selectedCategory)?.name ??
                selectedCategory}
            </Chip>
          )}
          {selectedColors.map((color) => (
            <Chip
              key={color}
              removable
              selected
              onClick={() => toggleListValue("color", color, selectedColors)}
            >
              {color}
            </Chip>
          ))}
          {selectedSizes.map((size) => (
            <Chip
              key={size}
              removable
              selected
              onClick={() => toggleListValue("size", size, selectedSizes)}
            >
              Size {size}
            </Chip>
          ))}
          <button
            type="button"
            onClick={clearAll}
            className="ml-2 text-body-sm font-medium text-teal underline underline-offset-4 cursor-pointer hover:text-gold-700"
          >
            Clear all
          </button>
        </div>
      )}

      {/* Mobile Filter Drawer */}
      <Dialog.Root open={drawerOpen} onOpenChange={setDrawerOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-teal-900/40 backdrop-blur-xs" />
          <Dialog.Content
            aria-describedby={undefined}
            className="fixed inset-x-0 bottom-0 z-50 max-h-[85dvh] overflow-y-auto bg-white p-6 shadow-[var(--shadow-lg)] sm:inset-y-0 sm:left-auto sm:right-0 sm:max-h-none sm:w-full sm:max-w-sm"
          >
            <div className="flex items-center justify-between border-b border-line pb-4">
              <Dialog.Title className="text-h4 text-teal">
                Filter collection
              </Dialog.Title>
              <Dialog.Close asChild>
                <button
                  type="button"
                  aria-label="Close filters"
                  className="inline-flex size-10 items-center justify-center text-teal cursor-pointer"
                >
                  <X className="size-5" aria-hidden="true" />
                </button>
              </Dialog.Close>
            </div>
            <div className="py-6">{FilterControls}</div>
            <div className="flex gap-3 border-t border-line pt-4">
              <Button variant="outline" fullWidth onClick={clearAll}>
                Clear
              </Button>
              <Button
                variant="primary"
                fullWidth
                onClick={() => setDrawerOpen(false)}
              >
                Show {data.total} pieces
              </Button>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>

      {/* Product grid */}
      <div className="mt-8 lg:mt-10">
        {isFetching ? (
          <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-3 sm:gap-x-5 sm:gap-y-10 lg:grid-cols-4 lg:gap-x-6 lg:gap-y-14">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="space-y-3">
                <Skeleton className="aspect-[3/4] w-full" />
                <Skeleton className="h-5 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
              </div>
            ))}
          </div>
        ) : data.items.length === 0 ? (
          <div className="border border-line bg-ivory px-6 py-16 text-center rounded-[var(--radius)]">
            <h2 className="text-h3 text-teal">No matching pieces found</h2>
            <p className="text-body mx-auto mt-3 max-w-[44ch] text-ink-2">
              Try removing a colour or size filter, or browse the complete
              Meghbunon collection.
            </p>
            <div className="mt-6">
              <Button variant="outline" onClick={clearAll}>
                Reset filters
              </Button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-3 sm:gap-x-5 sm:gap-y-10 lg:grid-cols-4 lg:gap-x-6 lg:gap-y-14">
            {data.items.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>

      {/* Pagination */}
      {data.totalPages > 1 && (
        <nav
          aria-label="Pagination"
          className="mt-12 flex items-center justify-center gap-2"
        >
          {Array.from({ length: data.totalPages }).map((_, idx) => {
            const p = idx + 1;
            return (
              <Button
                key={p}
                variant={p === data.page ? "primary" : "outline"}
                size="sm"
                onClick={() => updateParams({ page: String(p) })}
              >
                {p}
              </Button>
            );
          })}
        </nav>
      )}
    </div>
  );
}
