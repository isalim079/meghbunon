import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildBreadcrumbJsonLd } from "@/lib/jsonld";

export interface LegalSection {
  heading: string;
  paragraphs: string[];
}

export function LegalDocument({
  title,
  eyebrow,
  updatedAt,
  path,
  sections,
}: {
  title: string;
  eyebrow: string;
  updatedAt: string;
  path: string;
  sections: LegalSection[];
}) {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: title, path },
        ])}
      />

      <Section variant="ivory" size="sm" className="border-b border-line">
        <Container size="narrow">
          <Breadcrumbs
            items={[{ label: "Home", href: "/" }, { label: title }]}
          />
          <div className="mt-6">
            <Eyebrow>{eyebrow}</Eyebrow>
            <h1 className="text-h1 mt-3 text-teal">{title}</h1>
            <p className="text-body-sm mt-3 text-ink-3">
              Last updated: {updatedAt}
            </p>
          </div>
        </Container>
      </Section>

      <Section variant="white" size="md">
        <Container size="narrow" className="space-y-10">
          {sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-h3 text-teal">{section.heading}</h2>
              <div className="mt-4 space-y-3.5 text-body text-ink-2">
                {section.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </section>
          ))}
        </Container>
      </Section>
    </>
  );
}
