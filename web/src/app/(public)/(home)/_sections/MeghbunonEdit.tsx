import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/motion/Reveal";
import { EditorialVideo } from "@/components/motion/EditorialVideo";
import { meghbunonEditItems } from "@/data/editorial-videos";

export function MeghbunonEdit() {
  return (
    <Section variant="ivory" size="lg">
      <Container>
        <Reveal className="max-w-[56ch]">
          <Eyebrow>Editorial Film Campaign</Eyebrow>
          <h2 className="text-h2 mt-3 text-teal">The Meghbunon Edit</h2>
          <p className="text-body-lg mt-4 text-ink-2">
            A curated expression of timeless style and modern elegance.
          </p>
        </Reveal>

        {/* Mobile: horizontal swipeable carousel (1 full video + next preview); Desktop: equal 3-column layout */}
        <div className="-mx-5 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 sm:-mx-6 sm:gap-5 sm:px-6 lg:mx-0 lg:mt-14 lg:grid lg:grid-cols-3 lg:gap-8 lg:overflow-visible lg:px-0 lg:pb-0">
          {meghbunonEditItems.map((item, idx) => (
            <Reveal
              key={item.id}
              delay={idx * 0.08}
              className="w-[78vw] max-w-[360px] shrink-0 snap-start sm:w-[48vw] lg:w-auto lg:max-w-none"
            >
              <Link
                href={item.href}
                className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-4"
              >
                <div className="relative aspect-[9/16] w-full overflow-hidden rounded-[var(--radius)] bg-teal-900">
                  <EditorialVideo
                    src={item.videoSrc}
                    poster={item.posterSrc}
                    alt={item.alt}
                    className="transition-transform duration-700 ease-[var(--ease-brand)] lg:group-hover:scale-[1.03]"
                  />
                </div>

                <div className="mt-5">
                  <h3 className="text-h4 text-teal">{item.title}</h3>
                  <p className="text-body-sm mt-1.5 text-ink-3">
                    {item.subtitle}
                  </p>
                  <span className="mt-3.5 inline-flex items-center gap-2 text-body-sm font-medium text-teal transition-colors group-hover:text-gold-700">
                    <span>{item.ctaLabel}</span>
                    <ArrowRight
                      className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
