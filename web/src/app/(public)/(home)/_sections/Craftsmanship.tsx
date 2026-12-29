import Image from "next/image";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/motion/Reveal";

const PILLARS = [
  {
    step: "01",
    title: "Natural yarn selection",
    description:
      "We begin with 80- and 84-count combed cotton, fine hand-spun muslin, and pure Rajshahi mulberry silk chosen for Bangladesh's climate.",
    image: "/images/home/craft-01.jpg",
    alt: "Fine jamdani warp threads stretched on a traditional wooden handloom in Narayanganj",
  },
  {
    step: "02",
    title: "Hand-inserted pit-loom motifs",
    description:
      "On Rupganj pit looms, two artisans tuck supplementary weft threads by hand with a bamboo kandul — never printed, never stamped by machine.",
    image: "/images/home/craft-02.jpg",
    alt: "Artisan hand-weaving jamdani sharee motifs on a wooden loom in Bangladesh",
  },
  {
    step: "03",
    title: "Calm tailoring & finishing",
    description:
      "Every three-piece is lined with breathable cotton voile and cut with generous seam allowances; every sharee arrives in a reusable cotton pouch.",
    image: "/images/products/detail-embroidery-3pc.jpg",
    alt: "Close-up of fine tonal resham and antique gold threadwork on Meghbunon cotton-silk fabric",
  },
];

export function Craftsmanship() {
  return (
    <Section variant="white" size="md">
      <Container>
        <SectionHeading
          eyebrow="Craftsmanship"
          title="Three quiet steps from yarn to drape"
          description="Every detail you feel against your skin is decided long before a garment reaches our Dhaka studio."
        />

        <div className="mt-10 grid gap-8 md:grid-cols-3 lg:mt-14">
          {PILLARS.map((pillar, idx) => (
            <Reveal key={pillar.step} delay={idx * 0.08}>
              <article className="flex h-full flex-col border border-line bg-white rounded-[var(--radius)]">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-ivory">
                  <Image
                    src={pillar.image}
                    alt={pillar.alt}
                    fill
                    sizes="(max-width:767px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6 lg:p-8">
                  <span className="text-eyebrow text-gold-700">
                    Step {pillar.step}
                  </span>
                  <h3 className="text-h3 mt-2 text-teal">{pillar.title}</h3>
                  <p className="text-body mt-3 text-ink-2">
                    {pillar.description}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
