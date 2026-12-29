import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/motion/Reveal";
import { EditorialVideo } from "@/components/motion/EditorialVideo";
import { detailsThatMatterItems } from "@/data/editorial-videos";

export function DetailsThatMatter() {
  return (
    <Section variant="ivory" size="md" className="border-t border-line">
      <Container>
        <Reveal className="max-w-[54ch]">
          <Eyebrow>Macro Craft Study</Eyebrow>
          <h2 className="text-h2 mt-3 text-teal">Details That Matter</h2>
          <p className="text-body-lg mt-4 text-ink-2">
            Beauty lives in the smallest details.
          </p>
        </Reveal>

        {/* Mobile: clean 2-column grid; Desktop: 4-column macro editorial grid */}
        <div className="mt-10 grid grid-cols-2 gap-x-3.5 gap-y-8 sm:gap-x-5 sm:gap-y-10 lg:mt-14 lg:grid-cols-4 lg:gap-x-6">
          {detailsThatMatterItems.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.06}>
              <article className="group">
                <div className="relative aspect-[9/16] w-full overflow-hidden rounded-[var(--radius)] bg-teal-900">
                  <EditorialVideo
                    src={item.videoSrc}
                    poster={item.posterSrc}
                    alt={item.alt}
                    className="transition-transform duration-700 ease-[var(--ease-brand)] lg:group-hover:scale-[1.04]"
                  />
                </div>
                <div className="mt-4">
                  <h3 className="text-h4 text-teal">{item.title}</h3>
                  <p className="text-body-sm mt-1 text-ink-3">{item.caption}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
