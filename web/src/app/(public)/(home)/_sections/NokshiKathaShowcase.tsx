import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/Reveal";
import { ProductCard } from "@/components/product/ProductCard";
import { getAllProducts } from "@/data/products";

export function NokshiKathaShowcase() {
  const nokshiProducts = getAllProducts().filter(
    (p) => p.category === "nokshi-katha"
  );

  return (
    <Section variant="white" size="md">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
          {/* LEFT Side: Editorial Nokshi Katha Pair */}
          <Reveal className="order-2 lg:order-1 lg:col-span-7">
            <div className="grid gap-5 sm:grid-cols-2">
              <Link
                href="/shop/nokshi-katha"
                className="group relative block aspect-[3/4] overflow-hidden rounded-[var(--radius)] bg-ivory"
              >
                <Image
                  src="/images/home/editorial/bengal-kantha.webp"
                  alt="Nineteenth-century East Bengal kantha quilt with a circular embroidered medallion"
                  fill
                  sizes="(max-width:639px) 100vw, (max-width:1023px) 50vw, 30vw"
                  className="object-cover transition-transform duration-700 ease-[var(--ease-brand)] group-hover:scale-105"
                />
              </Link>
              <Link
                href="/shop/nokshi-katha"
                className="group relative block aspect-[3/4] overflow-hidden rounded-[var(--radius)] bg-ivory sm:mt-10"
              >
                <Image
                  src="/images/home/editorial/embroidery-hoop.webp"
                  alt="Hands drawing embroidery thread through fabric held in a wooden hoop"
                  fill
                  sizes="(max-width:639px) 100vw, (max-width:1023px) 50vw, 30vw"
                  className="object-cover object-top transition-transform duration-700 ease-[var(--ease-brand)] group-hover:scale-105"
                />
              </Link>
            </div>
          </Reveal>

          {/* RIGHT Side: Nokshi Katha Story */}
          <Reveal delay={0.1} className="order-1 lg:order-2 lg:col-span-5">
            <Eyebrow>Jessore & Jamalpur · Kantha Heritage</Eyebrow>
            <h2 className="text-h2 mt-3 text-teal">
              Nokshi Katha, stitched by hand across Bengal
            </h2>
            <p className="text-body-lg mt-5 text-ink-2">
              Four layers of soft unbleached cotton and natural tussar quilted
              patiently with fine running stitches by women artisan collectives
              in Jessore, Jamalpur, and Mymensingh.
            </p>
            <p className="text-body mt-4 text-ink-2">
              Every lotus medallion, kalka paisley, and river-wave border takes
              four to eight weeks of quiet needlework — crafted to warm
              Bangladeshi homes and be passed down through generations.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button variant="primary" size="lg" asChild>
                <Link href="/shop/nokshi-katha">
                  <span>Shop Nokshi Katha</span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </Reveal>
        </div>

        {nokshiProducts.length > 0 && (
          <div className="mt-14 border-t border-line pt-12">
            <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-3 sm:gap-x-5 lg:gap-x-6">
              {nokshiProducts.map((product, idx) => (
                <Reveal key={product.id} delay={idx * 0.08}>
                  <ProductCard product={product} />
                </Reveal>
              ))}
            </div>
          </div>
        )}
      </Container>
    </Section>
  );
}
