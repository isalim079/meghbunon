import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getAllProducts,
  getProductBySlug,
  getRelatedProducts,
} from "@/data/products";
import { getCategoryBySlug } from "@/data/categories";
import { getAllLookbookPosts } from "@/data/lookbook";
import { buildMetadata } from "@/lib/seo";
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildProductJsonLd,
} from "@/lib/jsonld";
import { formatBDT } from "@/lib/format";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { Price } from "@/components/ui/price";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ProductCard } from "@/components/product/ProductCard";
import { SectionHeading } from "@/components/ui/section-heading";
import { JsonLd } from "@/components/seo/JsonLd";
import { ProductGallery } from "./_sections/ProductGallery";
import { ProductOrderPanel } from "./_sections/ProductOrderPanel";

export function generateStaticParams() {
  return getAllProducts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    return buildMetadata({
      title: "Product Not Found",
      description: "Explore Meghbunon sharee and three-piece collections.",
      path: `/product/${slug}`,
      noIndex: true,
    });
  }

  return buildMetadata({
    title: product.seo?.title ?? `${product.name} — ${product.fabric}`,
    description:
      product.seo?.description ??
      `${product.shortDescription} Price: ${formatBDT(product.price)}. ${product.inStock ? "In stock" : "Currently sold out"}. Order on WhatsApp from Meghbunon Bangladesh.`,
    path: `/product/${product.slug}`,
    keywords: product.seo?.keywords ?? product.tags,
    image: product.images[0]?.src,
  });
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const category = getCategoryBySlug(product.category);
  const related = getRelatedProducts(product.slug, 4);
  const relatedLookbook =
    getAllLookbookPosts().find((post) =>
      post.relatedProductSlugs.includes(product.slug)
    ) ?? getAllLookbookPosts()[0];

  return (
    <>
      <JsonLd data={buildProductJsonLd(product)} />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Shop", path: "/shop" },
          ...(category
            ? [{ name: category.name, path: `/shop/${category.slug}` }]
            : []),
          { name: product.name, path: `/product/${product.slug}` },
        ])}
      />
      {product.faqs && product.faqs.length > 0 && (
        <JsonLd data={buildFaqJsonLd(product.faqs)} />
      )}

      <Section variant="white" size="sm">
        <Container>
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Shop", href: "/shop" },
              ...(category
                ? [{ label: category.name, href: `/shop/${category.slug}` }]
                : []),
              { label: product.name },
            ]}
          />

          <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-14">
            {/* Left: Gallery */}
            <div className="lg:col-span-7">
              <ProductGallery images={product.images} />
            </div>

            {/* Right: Sticky info & order rail at lg+ */}
            <div className="lg:sticky lg:top-28 lg:col-span-5">
              <div className="flex flex-wrap items-center gap-2">
                {product.isNew && product.inStock && (
                  <Badge variant="new">New arrival</Badge>
                )}
                {product.inStock ? (
                  <Badge variant="success">In stock</Badge>
                ) : (
                  <Badge variant="soldOut">Sold out</Badge>
                )}
                <span className="text-body-sm text-ink-3">SKU: {product.sku}</span>
              </div>

              <h1 className="text-h2 mt-4 text-teal">{product.name}</h1>
              <p className="mt-1.5 text-body-sm text-ink-3">
                {product.fabric}
                {product.origin ? ` · ${product.origin}` : ""}
              </p>

              <Price
                price={product.price}
                comparePrice={product.comparePrice}
                size="md"
                className="mt-4"
              />

              <p className="text-body mt-5 text-ink-2">
                {product.shortDescription}
              </p>

              <div className="mt-7 border-t border-line pt-7">
                <ProductOrderPanel product={product} />
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Crawl-friendly Description + Spec Table + Care Accordion */}
      <Section variant="ivory" size="md">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="text-h3 text-teal">About this piece</h2>
              <div className="mt-5 space-y-4 text-body text-ink-2 max-w-[68ch]">
                {product.description.split("\n\n").map((para, idx) => (
                  <p key={idx}>{para.trim()}</p>
                ))}
              </div>

              {relatedLookbook && (
                <div className="mt-8 border-l-2 border-gold bg-white p-5">
                  <p className="text-eyebrow text-gold-700">Styling & craft note</p>
                  <p className="mt-1 text-body-sm text-ink-2">
                    Read our editorial guide:{" "}
                    <Link
                      href={`/lookbook/${relatedLookbook.slug}`}
                      className="font-medium text-teal underline underline-offset-4 hover:text-gold-700"
                    >
                      {relatedLookbook.title}
                    </Link>
                  </p>
                </div>
              )}
            </div>

            <div className="lg:col-span-5">
              <h2 className="text-h3 text-teal">Specifications</h2>
              <dl className="mt-5 divide-y divide-line border-y border-line bg-white px-5 rounded-[var(--radius)]">
                <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-2">
                  <dt className="text-body-sm font-medium text-ink-3">Fabric</dt>
                  <dd className="text-body-sm text-teal">{product.fabric}</dd>
                </div>
                {product.work && (
                  <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-2">
                    <dt className="text-body-sm font-medium text-ink-3">Craft & work</dt>
                    <dd className="text-body-sm text-teal">{product.work}</dd>
                  </div>
                )}
                {product.origin && (
                  <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-2">
                    <dt className="text-body-sm font-medium text-ink-3">Origin</dt>
                    <dd className="text-body-sm text-teal">{product.origin}</dd>
                  </div>
                )}
                {product.attributes.map((attr) => (
                  <div
                    key={attr.label}
                    className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-2"
                  >
                    <dt className="text-body-sm font-medium text-ink-3">
                      {attr.label}
                    </dt>
                    <dd className="text-body-sm text-teal">{attr.value}</dd>
                  </div>
                ))}
              </dl>

              <Accordion type="single" collapsible className="mt-6">
                <AccordionItem value="care">
                  <AccordionTrigger>Fabric care instructions</AccordionTrigger>
                  <AccordionContent>
                    <ul className="list-disc space-y-2 pl-5 text-body-sm text-ink-2">
                      {product.careInstructions.map((line) => (
                        <li key={line}>{line}</li>
                      ))}
                    </ul>
                  </AccordionContent>
                </AccordionItem>

                {product.measurements && (
                  <AccordionItem value="measurements">
                    <AccordionTrigger>Measurements</AccordionTrigger>
                    <AccordionContent>
                      <dl className="space-y-2 text-body-sm">
                        {Object.entries(product.measurements).map(([k, v]) => (
                          <div key={k} className="flex justify-between gap-4">
                            <dt className="text-ink-3">{k}</dt>
                            <dd className="font-medium text-teal tabular-nums">
                              {v}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    </AccordionContent>
                  </AccordionItem>
                )}

                {product.faqs && product.faqs.length > 0 && (
                  <AccordionItem value="faq">
                    <AccordionTrigger>Common questions</AccordionTrigger>
                    <AccordionContent>
                      <div className="space-y-4">
                        {product.faqs.map((faq) => (
                          <div key={faq.question}>
                            <p className="text-body-sm font-medium text-teal">
                              {faq.question}
                            </p>
                            <p className="mt-1 text-body-sm text-ink-2">
                              {faq.answer}
                            </p>
                          </div>
                        ))}
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                )}
              </Accordion>
            </div>
          </div>
        </Container>
      </Section>

      {/* Related products */}
      {related.length > 0 && (
        <Section variant="white" size="md">
          <Container>
            <SectionHeading
              eyebrow="You may also like"
              title="More from this collection"
              ctaLabel={category ? `All ${category.name.toLowerCase()}` : "Shop all"}
              ctaHref={category ? `/shop/${category.slug}` : "/shop"}
            />
            <div className="mt-10 grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-3 sm:gap-x-5 sm:gap-y-10 lg:mt-14 lg:grid-cols-4 lg:gap-x-6 lg:gap-y-14">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </Container>
        </Section>
      )}
    </>
  );
}
