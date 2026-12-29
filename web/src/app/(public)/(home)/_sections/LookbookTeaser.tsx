import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/motion/Reveal";
import { getAllLookbookPosts } from "@/data/lookbook";
import { formatDate } from "@/lib/format";

export function LookbookTeaser() {
  const posts = getAllLookbookPosts().slice(0, 3);

  return (
    <Section variant="ivory" size="md">
      <Container>
        <SectionHeading
          eyebrow="Lookbook & journal"
          title="Notes on drape, craft & season"
          description="Practical guides to styling Rupganj jamdani, choosing breathable summer fabrics, and caring for handloom textiles."
          ctaLabel="Read lookbook"
          ctaHref="/lookbook"
        />

        <div className="mt-10 grid gap-6 md:grid-cols-3 lg:mt-14 lg:gap-8">
          {posts.map((post, idx) => {
            const cover =
              post.slug === "choosing-breathable-three-piece-fabrics-for-dhaka"
                ? {
                    src: "/images/home/editorial/salwar-red.webp",
                    alt: "Red salwar kameez styled with a dark floral dupatta",
                  }
                : post.coverImage;

            return (
              <Reveal key={post.slug} delay={idx * 0.08}>
                <article className="group flex h-full flex-col border border-line bg-white rounded-[var(--radius)]">
                  <Link
                    href={`/lookbook/${post.slug}`}
                    className="block overflow-hidden"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-ivory">
                      <Image
                        src={cover.src}
                        alt={cover.alt}
                        fill
                        sizes="(max-width:767px) 100vw, 33vw"
                        className="object-cover transition-transform duration-700 ease-[var(--ease-brand)] group-hover:scale-105"
                      />
                    </div>
                  </Link>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-body-sm text-ink-3">
                      {formatDate(post.publishedAt)} · {post.readingMinutes} min read
                    </p>
                    <h3 className="text-h4 mt-2.5 text-teal transition-colors group-hover:text-teal-600">
                      <Link href={`/lookbook/${post.slug}`}>{post.title}</Link>
                    </h3>
                    <p className="mt-3 line-clamp-3 flex-1 text-body-sm text-ink-2">
                      {post.excerpt}
                    </p>
                    <Link
                      href={`/lookbook/${post.slug}`}
                      className="mt-5 inline-flex items-center gap-1.5 text-body-sm font-medium text-teal hover:text-gold-700"
                    >
                      <span>Read story</span>
                      <ArrowRight className="size-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
