import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/Reveal";

const STATS = [
  { value: "14 days", label: "Average pit-loom time per signature jamdani" },
  { value: "64 districts", label: "Direct doorstep delivery across Bangladesh" },
  { value: "100%", label: "Natural cotton, linen, muslin & mulberry silk" },
];

export function BrandStory() {
  return (
    <Section variant="white" size="md">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
          <Reveal className="lg:col-span-6">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[var(--radius)] bg-ivory">
              <Image
                src="/images/home/brand-story.jpg"
                alt="Bangladeshi master weavers working on a traditional jamdani pit loom in Narayanganj"
                fill
                sizes="(max-width:1023px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6">
            <Eyebrow>Our story</Eyebrow>
            <h2 className="text-h2 mt-3 text-teal">
              Meghbunon means cloud weaving
            </h2>
            <p className="text-body-lg mt-5 text-ink-2">
              Founded in Dhaka in 2026, Meghbunon partners directly with
              handloom weaving families in Rupganj, Sonargaon, Pathrail, and
              Rajshahi. Every sharee and three-piece is chosen for breathability,
              honest fibre, and calm proportion.
            </p>
            <p className="text-body mt-4 text-ink-2">
              We do not chase fast-fashion drops. We release small, considered
              editions designed to be worn across seasons and stored as
              heirlooms — ordered directly with our team on WhatsApp so every
              sizing or drape question is answered by a real person.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-6 border-y border-line py-6 sm:grid-cols-3">
              {STATS.map((stat) => (
                <div key={stat.label}>
                  <p className="text-h3 text-teal">{stat.value}</p>
                  <p className="mt-1 text-body-sm text-ink-3">{stat.label}</p>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <Button variant="outline" size="lg" asChild>
                <Link href="/about">
                  <span>Read our story</span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
