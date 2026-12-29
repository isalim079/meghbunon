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
        {/* Part 1: Tailored Bangladeshi Three-Piece */}
        <SectionHeading
          eyebrow="Dhaka Tailored Editions"
          title="Three-Piece sets cut for Bengal's climate"
          description="Breathable hand-block cotton, embroidered silk-muslin, and handloom linen paired with flowing 2.5-metre ornas — stitched S through XL."
          ctaLabel="View all three-piece"
          ctaHref="/shop/three-piece"
        />

        <div className="mt-10 grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-3 sm:gap-x-5 sm:gap-y-10 lg:mt-14 lg:grid-cols-4 lg:gap-x-6 lg:gap-y-14">
          {threePiece.map((product, idx) => (
            <Reveal key={product.id} delay={idx * 0.06}>
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>

        {/* Hairline Divider */}
        <div className="my-16 h-px w-full bg-ink-5/70 lg:my-20" />

        {/* Part 2: Bangladeshi Churi Curation */}
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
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
          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[var(--radius)] bg-white">
              <AmbientVideo
                src="/videos/churi-craft-loop.mp4"
                poster="/images/home/category-churi.jpg"
                alt="Meghbunon Boishakh Kacher Churi and Reshmi Churi curated on a woven cane tray"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-teal-900/55 to-transparent" />
              <p className="pointer-events-none absolute bottom-4 left-4 text-eyebrow text-gold">
                Old Dhaka Glass & Brass Curation
              </p>
            </div>
          </Reveal>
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
