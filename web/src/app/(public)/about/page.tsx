import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { buildBreadcrumbJsonLd } from "@/lib/jsonld";
import { siteConfig } from "@/data/site";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Button } from "@/components/ui/button";
import { JsonLd } from "@/components/seo/JsonLd";
import { Reveal } from "@/components/motion/Reveal";
import { ImageClipReveal } from "@/components/motion/ImageClipReveal";

export const metadata = buildMetadata({
  title: "About Meghbunon",
  description:
    "Founded in Dhaka in 2026, Meghbunon is a Bangladeshi clothing house dedicated to handloom Rupganj jamdani, muslin, Tangail cotton, Rajshahi silk, and tailored three-piece sets.",
  path: "/about",
});

const VALUES = [
  {
    title: "Honest natural fibres",
    body: "We work with combed cotton, handloom linen, fine muslin, and pure Rajshahi silk — fabrics that breathe comfortably in Bangladesh's climate.",
  },
  {
    title: "Direct artisan partnerships",
    body: "Every jamdani and taant sharee is sourced directly from weaving families in Rupganj, Sonargaon, and Pathrail at fair loom rates.",
  },
  {
    title: "Restraint over excess",
    body: "Quiet proportions, balanced selvedges, and timeless tones — midnight teal, champagne gold, deep maroon, and warm ivory — meant to outlast trends.",
  },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />

      <Section variant="ivory" size="sm" className="border-b border-line">
        <Container>
          <Breadcrumbs
            items={[{ label: "Home", href: "/" }, { label: "About" }]}
          />
          <div className="mt-6 max-w-[68ch]">
            <Eyebrow>Our house</Eyebrow>
            <h1 className="text-h1 mt-3 text-teal">
              Meghbunon — woven from cloud and thread
            </h1>
            <p className="text-body-lg mt-4 text-ink-2">
              {siteConfig.name} ({siteConfig.nameBn}) is a Bangladeshi clothing
              brand founded in Dhaka in {siteConfig.foundingYear}, dedicated to
              handwoven sharees and calmly tailored three-piece sets.
            </p>
          </div>
        </Container>
      </Section>

      <Section variant="white" size="md">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
            <div className="lg:col-span-6">
              <ImageClipReveal className="relative aspect-[4/5] w-full rounded-[var(--radius)] bg-ivory">
                <Image
                  src="/images/home/brand-story.jpg"
                  alt="Bangladeshi master weaver crafting jamdani on a pit loom in Narayanganj"
                  fill
                  sizes="(max-width:1023px) 100vw, 50vw"
                  className="object-cover"
                />
              </ImageClipReveal>
            </div>
            <Reveal delay={0.1} className="space-y-5 lg:col-span-6">
              <Eyebrow>Why we started</Eyebrow>
              <h2 className="text-h2 text-teal">
                Bringing Bengal&apos;s finest looms into everyday calm
              </h2>
              <p className="text-body-lg text-ink-2">
                Our name combines <em>megh</em> (cloud) and <em>bunon</em>{" "}
                (weaving) — reflecting the lightness of hand-spun Bengali cloth
                and the geometric discipline of the pit loom.
              </p>
              <p className="text-body text-ink-2">
                Our jamdani and muslin sharees are woven in Rupganj and
                Sonargaon (Narayanganj), our crisp everyday cottons in Pathrail
                (Tangail), and our luminous silks in Rajshahi. Our stitched
                three-piece sets are patterned and tailored in Dhaka with
                breathable cotton voile linings and generous seam allowances.
              </p>
              <p className="text-body text-ink-2">
                Based in {siteConfig.address.display}, we serve customers across
                all 64 districts of Bangladesh through direct WhatsApp ordering
                and personal styling guidance.
              </p>
              <div className="pt-3 flex flex-wrap gap-3">
                <Button variant="primary" size="lg" asChild>
                  <Link href="/shop">
                    <span>Explore collection</span>
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link href="/contact">Contact our studio</Link>
                </Button>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      <Section variant="ivory" size="md">
        <Container>
          <div className="grid gap-8 md:grid-cols-3">
            {VALUES.map((val, idx) => (
              <Reveal key={val.title} delay={idx * 0.08}>
                <div className="h-full rounded-[var(--radius)] border border-line bg-white p-6 lg:p-8">
                  <p className="text-eyebrow text-gold-700">0{idx + 1}</p>
                  <h2 className="text-h3 mt-2 text-teal">{val.title}</h2>
                  <p className="text-body mt-3 text-ink-2">{val.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
