import Image from "next/image";
import { notFound } from "next/navigation";
import { getAllLookbookPosts, getLookbookPostBySlug } from "@/data/lookbook";
import { getProductBySlug } from "@/data/products";
import { buildMetadata } from "@/lib/seo";
import { buildArticleJsonLd, buildBreadcrumbJsonLd } from "@/lib/jsonld";
import { formatDate } from "@/lib/format";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { ProductCard } from "@/components/product/ProductCard";
import { SectionHeading } from "@/components/ui/section-heading";
import { JsonLd } from "@/components/seo/JsonLd";
import type { Product } from "@/types/product";

export function generateStaticParams() {
  return getAllLookbookPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getLookbookPostBySlug(slug);
  if (!post) {
    return buildMetadata({
      title: "Story Not Found",
      description: "Read Meghbunon editorial stories and styling guides.",
      path: `/lookbook/${slug}`,
      noIndex: true,
    });
  }

  return buildMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/lookbook/${post.slug}`,
    keywords: post.tags,
    image: post.coverImage.src,
    type: "article",
    publishedTime: post.publishedAt,
    modifiedTime: post.updatedAt,
  });
}

export default async function LookbookArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getLookbookPostBySlug(slug);
  if (!post) notFound();

  const relatedProducts = post.relatedProductSlugs
    .map((s) => getProductBySlug(s))
    .filter((p): p is Product => Boolean(p));

  return (
    <>
      <JsonLd data={buildArticleJsonLd(post)} />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Lookbook", path: "/lookbook" },
          { name: post.title, path: `/lookbook/${post.slug}` },
        ])}
      />

      <Section variant="white" size="sm">
        <Container size="narrow">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Lookbook", href: "/lookbook" },
              { label: post.title },
            ]}
          />

          <div className="mt-8">
            <Eyebrow>
              {formatDate(post.publishedAt)} · {post.readingMinutes} min read
            </Eyebrow>
            <h1 className="text-h1 mt-3 text-teal">{post.title}</h1>
            <p className="text-body-lg mt-4 text-ink-2">{post.excerpt}</p>
          </div>
        </Container>

        <Container size="content" className="mt-10">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[var(--radius)] bg-ivory">
            <Image
              src={post.coverImage.src}
              alt={post.coverImage.alt}
              fill
              priority
              sizes="(max-width:1200px) 100vw, 1200px"
              className="object-cover"
            />
          </div>
        </Container>

        <Container size="narrow" className="mt-12">
          <div className="space-y-6">
            {post.body.map((block, idx) => {
              switch (block.type) {
                case "heading":
                  return block.level === 2 ? (
                    <h2 key={idx} className="text-h3 pt-4 text-teal">
                      {block.text}
                    </h2>
                  ) : (
                    <h3 key={idx} className="text-h4 pt-2 text-teal">
                      {block.text}
                    </h3>
                  );
                case "paragraph":
                  return (
                    <p key={idx} className="text-body-lg text-ink-2">
                      {block.text}
                    </p>
                  );
                case "list":
                  return (
                    <ul
                      key={idx}
                      className="list-disc space-y-2.5 pl-6 text-body text-ink-2"
                    >
                      {block.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  );
                case "quote":
                  return (
                    <blockquote
                      key={idx}
                      className="my-8 border-l-2 border-gold bg-ivory px-6 py-5"
                    >
                      <p className="text-h4 text-teal">“{block.text}”</p>
                      {block.attribution && (
                        <footer className="mt-2 text-body-sm text-ink-3">
                          — {block.attribution}
                        </footer>
                      )}
                    </blockquote>
                  );
                case "image":
                  return (
                    <figure key={idx} className="my-8">
                      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[var(--radius)] bg-ivory">
                        <Image
                          src={block.src}
                          alt={block.alt}
                          fill
                          sizes="(max-width:768px) 100vw, 760px"
                          className="object-cover"
                        />
                      </div>
                      {block.caption && (
                        <figcaption className="mt-2.5 text-body-sm text-ink-3">
                          {block.caption}
                        </figcaption>
                      )}
                    </figure>
                  );
              }
            })}
          </div>
        </Container>
      </Section>

      {relatedProducts.length > 0 && (
        <Section variant="ivory" size="md">
          <Container>
            <SectionHeading
              eyebrow="Featured in this story"
              title="Shop the pieces"
              ctaLabel="View all"
              ctaHref="/shop"
            />
            <div className="mt-10 grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-3 sm:gap-x-5 sm:gap-y-10 lg:grid-cols-4 lg:gap-x-6">
              {relatedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </Container>
        </Section>
      )}
    </>
  );
}
