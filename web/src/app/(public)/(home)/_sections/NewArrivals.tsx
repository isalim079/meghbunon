import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProductCard } from "@/components/product/ProductCard";
import { Reveal } from "@/components/motion/Reveal";
import { getNewArrivals } from "@/data/products";

export function NewArrivals() {
  const arrivals = getNewArrivals(4);

  return (
    <Section variant="ivory" size="md">
      <Container>
        <SectionHeading
          eyebrow="New arrivals"
          title="Fresh off the loom"
          description="Small-batch sharees and stitched three-piece editions released this season."
          ctaLabel="View all new"
          ctaHref="/shop?sort=newest"
        />

        <div className="mt-10 grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-3 sm:gap-x-5 sm:gap-y-10 lg:mt-14 lg:grid-cols-4 lg:gap-x-6 lg:gap-y-14">
          {arrivals.map((product, idx) => (
            <Reveal key={product.id} delay={idx * 0.06}>
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
