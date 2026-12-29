import * as React from "react";
import { notFound } from "next/navigation";
import { getActiveCategories, getCategoryBySlug } from "@/data/categories";
import { getAllProducts } from "@/data/products";
import { filterAndPaginateProducts } from "@/lib/filters";
import { buildMetadata } from "@/lib/seo";
import { buildBreadcrumbJsonLd, buildItemListJsonLd } from "@/lib/jsonld";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { ProductCard } from "@/components/product/ProductCard";
import { ShopCatalogClient } from "../_components/ShopCatalogClient";

export function generateStaticParams() {
  return getActiveCategories().map((cat) => ({ category: cat.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category: slug } = await params;
  const cat = getCategoryBySlug(slug);
  if (!cat) {
    return buildMetadata({
      title: "Collection Not Found",
      description: "Explore Meghbunon sharee and three-piece collections.",
      path: `/shop/${slug}`,
      noIndex: true,
    });
  }

  return buildMetadata({
    title: cat.seo.title,
    description: cat.seo.description,
    path: `/shop/${cat.slug}`,
    keywords: cat.seo.keywords,
    image: cat.heroImage,
  });
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category: slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) notFound();

  const initialData = filterAndPaginateProducts(getAllProducts(), {
    category: category.slug,
    page: 1,
    limit: 12,
    sort: "newest",
  });

  return (
    <>
      <JsonLd
        data={buildItemListJsonLd(
          initialData.items,
          `Meghbunon ${category.name} Collection`
        )}
      />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Shop", path: "/shop" },
          { name: category.name, path: `/shop/${category.slug}` },
        ])}
      />

      <Section variant="ivory" size="sm" className="border-b border-line">
        <Container>
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Shop", href: "/shop" },
              { label: category.name },
            ]}
          />
          <div className="mt-6 max-w-[68ch]">
            <Eyebrow>{category.tagline}</Eyebrow>
            <h1 className="text-h1 mt-3 text-teal">{category.name} Collection</h1>
            <p className="text-body-lg mt-4 text-ink-2">{category.description}</p>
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
              categories={getActiveCategories()}
              lockedCategory={category.slug}
            />
          </React.Suspense>
        </Container>
      </Section>
    </>
  );
}
