import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/motion/Reveal";
import { getActiveCategories } from "@/data/categories";
import type { Category } from "@/types/category";

const collectionPhotos: Record<Category["slug"], { src: string; alt: string }> = {
  sharee: {
    src: "/images/home/editorial/sonargaon-jamdani.webp",
    alt: "Handwoven Jamdani sharees displayed at the Sonargaon Crafts Centre in Bangladesh",
  },
  "three-piece": {
    src: "/images/home/editorial/salwar-floral.webp",
    alt: "Floral salwar kameez styled with a necklace",
  },
  "nokshi-katha": {
    src: "/images/home/editorial/kantha-archive.webp",
    alt: "Bengali kantha quilt with a central medallion and rows of hand-stitched folk motifs",
  },
  churi: {
    src: "/images/home/editorial/bangles-display.webp",
    alt: "Rows of colorful glass bangles on display",
  },
};

export function CategorySplit() {
  const activeCategories = getActiveCategories();

  return (
    <Section variant="white" size="md">
      <Container>
        <SectionHeading
          eyebrow="Collections"
          title="Four living disciplines of Bangladeshi craft"
          description="Handloom Rupganj jamdani sharees, breathable Dhaka three-piece sets, hand-stitched Jessore nokshi katha, and curated Old Dhaka churi."
          ctaLabel="Shop all pieces"
          ctaHref="/shop"
        />

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:mt-14 lg:grid-cols-12 lg:gap-8">
          {activeCategories.map((cat, idx) => {
            const photo = collectionPhotos[cat.slug];
            const colSpan =
              idx === 0 || idx === 3 ? "lg:col-span-7" : "lg:col-span-5";
            const imgSizes =
              idx === 0 || idx === 3
                ? "(max-width:1023px) 100vw, 58vw"
                : "(max-width:1023px) 100vw, 42vw";

            return (
              <Reveal key={cat.slug} delay={idx * 0.08} className={colSpan}>
                <Link
                  href={`/shop/${cat.slug}`}
                  className="group relative block aspect-[3/4] overflow-hidden rounded-[var(--radius)] bg-ivory sm:aspect-[4/5] lg:aspect-auto lg:h-[540px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-4"
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes={imgSizes}
                    className="object-cover object-top transition-transform duration-700 ease-[var(--ease-brand)] group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-teal-900/80 via-teal-900/20 to-transparent transition-opacity duration-500 group-hover:from-teal-900/90" />
                  <div className="absolute inset-x-0 bottom-0 p-6 text-ivory sm:p-8 lg:p-10">
                    <span className="inline-block h-px w-10 bg-gold transition-all duration-500 group-hover:w-16" />
                    <h3 className="text-h2 mt-3 text-ivory">{cat.name}</h3>
                    <p className="mt-2 max-w-[38ch] text-body text-teal-200 font-normal">
                      {cat.tagline}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-2 text-btn text-gold">
                      <span>Explore {cat.name.toLowerCase()}</span>
                      <ArrowRight
                        className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
