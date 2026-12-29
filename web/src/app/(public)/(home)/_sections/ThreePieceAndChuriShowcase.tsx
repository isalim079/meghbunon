import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/Reveal";
import { AmbientVideo } from "@/components/motion/AmbientVideo";
import { ProductCard } from "@/components/product/ProductCard";
import { getAllProducts } from "@/data/products";

export function ThreePieceAndChuriShowcase() {
  const all = getAllProducts();
  const preferredThreePieceSlugs = [
    "nilambari-georgette-three-piece-teal",
    "bela-block-print-cotton-ivory",
    "madhobi-muslin-three-piece-rose",
    "taranga-cotton-silk-ivory-teal",
  ];
  const threePiece = preferredThreePieceSlugs
    .map((slug) => all.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));
  const churi = all.filter((p) => p.category === "churi").slice(0, 3);

  return (
    <Section variant="ivory" size="md">
      <Container>
        {/* Part 1: Tailored Bangladeshi Three-Piece — Copy Left, Approved 9:16 Brand Film Right */}
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="Dhaka Tailored Editions"
              title="Three-Piece sets cut for Bengal's climate"
              description="Breathable hand-block cotton, embroidered silk-muslin, and handloom linen paired with flowing 2.5-metre ornas — stitched S through XL."
            />
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Button variant="primary" size="lg" asChild>
                <Link href="/shop/three-piece">
                  <span>View all three-piece</span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="/product/nilambari-georgette-three-piece-teal">
                  <span>Inspect Nilambari</span>
                </Link>
              </Button>
            </div>
          </div>
          <Reveal delay={0.1} className="lg:col-span-6">
            <div className="relative mx-auto aspect-[9/16] w-full max-w-[340px] overflow-hidden rounded-[var(--radius)] border border-gold/30 bg-teal-900 shadow-[var(--shadow-md)] lg:ml-auto lg:mr-0 lg:max-w-[360px]">
              <AmbientVideo
                src="/videos/meghbunon-brand-film.mp4"
                poster="/images/home/editorial/three-piece-film-poster.webp"
                alt="Meghbunon Nilambari Three-Piece — weave to silky soft fabric commercial film"
              />
            </div>
          </Reveal>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-3 sm:gap-x-5 sm:gap-y-10 lg:mt-14 lg:grid-cols-4 lg:gap-x-6 lg:gap-y-14">
          {threePiece.map((product, idx) => (
            <Reveal key={product.id} delay={idx * 0.06}>
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>

        {/* Hairline Divider */}
        <div className="my-16 h-px w-full bg-ink-5/70 lg:my-20" />

        {/* Part 2: Bangladeshi Churi Curation — Editorial Photo LEFT, Copy RIGHT */}
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <Reveal className="order-2 lg:order-1 lg:col-span-7">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[var(--radius)] bg-white">
              <Image
                src="/images/home/editorial/bangles-worn.webp"
                alt="Colorful bangles stacked at the wrists against a deep blue sharee"
                fill
                sizes="(max-width:1023px) 100vw, 58vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <div className="order-1 lg:order-2 lg:col-span-5">
            <SectionHeading
              eyebrow="Old Dhaka Glass & Brass"
              title="Reshmi & Kacher Churi"
              description="Matte velvet-finish glass churi, translucent Pohela Boishakh bangles, and antique brass kankon curated to finish your sharee or three-piece."
            />
            <div className="mt-7">
              <Button variant="outline" size="lg" asChild>
                <Link href="/shop/churi">
                  <span>Explore all churi</span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-3 sm:gap-x-5 sm:gap-y-10 lg:mt-12 lg:gap-x-6">
          {churi.map((product, idx) => (
            <Reveal key={product.id} delay={idx * 0.08}>
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
