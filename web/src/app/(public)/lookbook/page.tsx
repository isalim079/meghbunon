import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getAllLookbookPosts } from "@/data/lookbook";
import { buildMetadata } from "@/lib/seo";
import { buildBreadcrumbJsonLd } from "@/lib/jsonld";
import { formatDate } from "@/lib/format";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { Reveal } from "@/components/motion/Reveal";

export const metadata = buildMetadata({
  title: "Lookbook — Styling & Craft Stories",
  description:
    "Editorial guides from Meghbunon on styling Rupganj jamdani sharees, choosing breathable three-piece fabrics for Dhaka's climate, and caring for handloom cloth.",
  path: "/lookbook",
  keywords: ["jamdani styling", "bangladeshi handloom blog", "meghbunon lookbook"],
});

export default function LookbookPage() {
  const posts = getAllLookbookPosts();

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Lookbook", path: "/lookbook" },
        ])}
      />

      <Section variant="ivory" size="sm" className="border-b border-line">
        <Container>
          <Breadcrumbs
            items={[{ label: "Home", href: "/" }, { label: "Lookbook" }]}
          />
          <div className="mt-6 max-w-[68ch]">
            <Eyebrow>Journal & styling</Eyebrow>
            <h1 className="text-h1 mt-3 text-teal">Lookbook</h1>
            <p className="text-body-lg mt-4 text-ink-2">
              Notes from our Dhaka studio and partner looms in Rupganj — on
              draping jamdani, comparing natural fabrics, and dressing calmly
              for Bangladesh&apos;s seasons.
            </p>
          </div>
        </Container>
      </Section>

      <Section variant="white" size="md">
        <Container>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post, idx) => (
              <Reveal key={post.slug} delay={idx * 0.08}>
                <article className="group flex h-full flex-col border border-line bg-white rounded-[var(--radius)]">
                  <Link
                    href={`/lookbook/${post.slug}`}
                    className="block overflow-hidden"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-ivory">
                      <Image
                        src={post.coverImage.src}
                        alt={post.coverImage.alt}
                        fill
                        sizes="(max-width:767px) 100vw, (max-width:1023px) 50vw, 33vw"
                        className="object-cover transition-transform duration-700 ease-[var(--ease-brand)] group-hover:scale-105"
                      />
                    </div>
                  </Link>
                  <div className="flex flex-1 flex-col p-6 lg:p-7">
                    <p className="text-body-sm text-ink-3">
                      {formatDate(post.publishedAt)} · {post.readingMinutes} min read
                    </p>
                    <h2 className="text-h3 mt-2.5 text-teal transition-colors group-hover:text-teal-600">
                      <Link href={`/lookbook/${post.slug}`}>{post.title}</Link>
                    </h2>
                    <p className="mt-3 flex-1 text-body text-ink-2">
                      {post.excerpt}
                    </p>
                    <Link
                      href={`/lookbook/${post.slug}`}
                      className="mt-6 inline-flex items-center gap-2 text-body-sm font-medium text-teal hover:text-gold-700"
                    >
                      <span>Read story</span>
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
