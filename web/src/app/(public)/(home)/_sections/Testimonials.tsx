import { CheckCircle2, Star } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/motion/Reveal";
import { testimonials } from "@/data/testimonials";

export function Testimonials() {
  return (
    <Section variant="white" size="md">
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Verified client reviews"
            title="Worn across Dhaka, Chattogram & Sylhet"
            description="Honest notes from women who ordered Meghbunon sharees and three-piece sets via WhatsApp."
          />

          <div className="flex items-center gap-4 self-start rounded-[var(--radius)] border border-line bg-ivory px-5 py-3.5 lg:self-end">
            <div>
              <div className="flex items-center gap-1 text-gold-700" aria-label="4.9 out of 5 stars">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="size-3.5 fill-gold text-gold"
                    aria-hidden="true"
                  />
                ))}
              </div>
              <p className="mt-1 text-body-sm font-medium text-teal tabular-nums">
                4.9 / 5.0 · Verified buyers
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:gap-7">
          {testimonials.map((item, idx) => (
            <Reveal key={item.id} delay={(idx % 3) * 0.07}>
              <figure className="flex h-full flex-col justify-between rounded-[var(--radius)] border border-line bg-white p-6 transition-colors duration-[var(--dur)] hover:border-gold lg:p-7">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-0.5" aria-label="5 out of 5 stars">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className="size-3.5 fill-gold text-gold"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1 text-body-sm text-success">
                      <CheckCircle2 className="size-3.5" aria-hidden="true" />
                      <span>Verified</span>
                    </span>
                  </div>

                  <blockquote className="text-body mt-4 text-ink-2">
                    “{item.quote}”
                  </blockquote>
                </div>

                <figcaption className="mt-6 border-t border-line pt-4">
                  <p className="text-body-sm font-medium text-teal">
                    {item.name}
                  </p>
                  <p className="mt-0.5 text-body-sm text-ink-3">
                    {item.city} · {item.product}
                  </p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
