import * as React from "react";
import { buildMetadata } from "@/lib/seo";
import { buildBreadcrumbJsonLd, buildItemListJsonLd } from "@/lib/jsonld";
import { getAllProducts } from "@/data/products";
import { getActiveCategories } from "@/data/categories";
import { filterAndPaginateProducts } from "@/lib/filters";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { ProductCard } from "@/components/product/ProductCard";
import { ShopCatalogClient } from "./_components/ShopCatalogClient";

export const metadata = buildMetadata({
  title: "Shop All — Sharee & Three-Piece",
  description:
    "Browse the complete Meghbunon collection of handloom jamdani sharees, muslin, Rajshahi silk, and stitched cotton-silk three-piece sets. Order on WhatsApp across Bangladesh.",
  path: "/shop",
  keywords: [
    "meghbunon shop",
    "sharee online bangladesh",
    "three piece online dhaka",
  ],
});

export default function ShopPage() {
  const initialData = filterAndPaginateProducts(getAllProducts(), {
    page: 1,
    limit: 12,
    sort: "newest",
  });
  const activeCategories = getActiveCategories();

  return (
    <>
      <JsonLd
        data={buildItemListJsonLd(initialData.items, "Meghbunon Complete Collection")}
      />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Shop", path: "/shop" },
        ])}
      />

      <Section variant="ivory" size="sm" className="border-b border-line">
        <Container>
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Shop" }]} />
          <div className="mt-6 max-w-[68ch]">
            <Eyebrow>Complete catalogue</Eyebrow>
            <h1 className="text-h1 mt-3 text-teal">Shop all pieces</h1>
            <p className="text-body-lg mt-4 text-ink-2">
              Handloom sharees from Rupganj, Tangail, and Rajshahi alongside
              tailored three-piece sets made for Bangladesh&apos;s climate. Prices
              from ৳3,450 to ৳13,800 with direct WhatsApp ordering.
            </p>
          </div>
        </Container>
      </Section>

      <Section variant="white" size="sm">
        <Container>
          <React.Suspense
            fallback={
              <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-3 sm:gap-x-5 sm:gap-y-10 lg:grid-cols-4 lg:gap-x-6 lg:gap-y-14">
                {initialData.items.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            }
          >
            <ShopCatalogClient
              initialData={initialData}
              categories={activeCategories}
            />
          </React.Suspense>
        </Container>
      </Section>
    </>
  );
}
