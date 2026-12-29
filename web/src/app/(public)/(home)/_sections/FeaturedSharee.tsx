import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/Reveal";
import { getProductBySlug } from "@/data/products";
import { formatBDT } from "@/lib/format";
import { WhatsAppOrderButton } from "@/components/product/WhatsAppOrderButton";

export function FeaturedSharee() {
  const featured = getProductBySlug("meghla-jamdani-midnight-teal");
  if (!featured) return null;

  return (
    <Section variant="teal" size="md" className="loom-weave">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
          <Reveal className="order-2 lg:order-1 lg:col-span-6">
            <Eyebrow tone="dark">Signature weave</Eyebrow>
            <h2 className="text-h2 mt-3 text-ivory">{featured.name}</h2>
            <p className="mt-3 text-price text-gold">
              {formatBDT(featured.price)}
            </p>
            <p className="text-body-lg mt-5 text-teal-200 font-normal">
              {featured.shortDescription}
            </p>

            <dl className="mt-7 grid grid-cols-2 gap-x-6 gap-y-4 border-y border-white/15 py-6">
              {featured.attributes.slice(0, 4).map((attr) => (
                <div key={attr.label}>
                  <dt className="text-eyebrow text-gold">{attr.label}</dt>
                  <dd className="mt-1 text-body-sm text-ivory">{attr.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <WhatsAppOrderButton
                product={featured}
                fullWidth={false}
                size="lg"
              />
              <Button variant="inverted" size="lg" asChild>
                <Link href={`/product/${featured.slug}`}>
                  <span>Inspect weave</span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="order-1 lg:order-2 lg:col-span-6">
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[var(--radius)] border border-gold/25 bg-teal-800">
              <Image
                src={featured.images[0].src}
                alt={featured.images[0].alt}
                fill
                sizes="(max-width:1023px) 100vw, 50vw"
                className="object-cover object-top"
              />
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
