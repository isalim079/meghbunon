import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/motion/Reveal";
import { EditorialVideo } from "@/components/motion/EditorialVideo";
import { craftsmanshipDocumentary } from "@/data/editorial-videos";

export function ArtOfCraftsmanship() {
  return (
    <Section variant="white" size="lg">
      <Container>
        {/* Mobile order: 1. Eyebrow + Heading -> 2. Full-width 16:9 Video -> 3. Description -> 4. Link */}
        {/* Desktop split: Left 60% (7 cols) 16:9 Video, Right 40% (5 cols) vertically centered editorial */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-14">
          {/* Mobile-only header above video */}
          <Reveal className="lg:hidden">
            <Eyebrow>{craftsmanshipDocumentary.eyebrow}</Eyebrow>
            <h2 className="text-h2 mt-3 text-teal">
              {craftsmanshipDocumentary.title}
            </h2>
            <p className="text-body-sm mt-2 text-ink-3">
              {craftsmanshipDocumentary.subtitle}
            </p>
          </Reveal>

          {/* Left side (Desktop ~60%): Large 16:9 Documentary Video with play/pause control */}
          <Reveal className="lg:col-span-7">
            <div className="relative aspect-video w-full overflow-hidden rounded-[var(--radius)] bg-teal-900">
              <EditorialVideo
                src={craftsmanshipDocumentary.videoSrc}
                poster={craftsmanshipDocumentary.posterSrc}
                alt={craftsmanshipDocumentary.alt}
                autoPlayInView
                showPlayToggle
              />
            </div>
          </Reveal>

          {/* Right side (Desktop ~40%): Vertically centered heritage narrative */}
          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="hidden lg:block">
              <Eyebrow>{craftsmanshipDocumentary.eyebrow}</Eyebrow>
              <h2 className="text-h2 mt-3 text-teal">
                {craftsmanshipDocumentary.title}
              </h2>
              <p className="text-body-sm mt-3 text-ink-3">
                {craftsmanshipDocumentary.subtitle}
              </p>
            </div>

            <p className="text-body-lg text-ink-2 lg:mt-6">
              {craftsmanshipDocumentary.description}
            </p>

            <div className="mt-7 lg:mt-8">
              <Link
                href={craftsmanshipDocumentary.ctaHref}
                className="btn-link relative inline-flex items-center gap-2 text-body font-medium text-teal transition-colors hover:text-gold-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-4"
              >
                <span>{craftsmanshipDocumentary.ctaLabel}</span>
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
