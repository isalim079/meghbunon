import Link from "next/link";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { faqItems } from "@/data/faq";
import { buildMetadata } from "@/lib/seo";
import { buildBreadcrumbJsonLd, buildFaqJsonLd } from "@/lib/jsonld";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Button } from "@/components/ui/button";
import { JsonLd } from "@/components/seo/JsonLd";
import { Reveal } from "@/components/motion/Reveal";

export const metadata = buildMetadata({
  title: "Frequently Asked Questions",
  description:
    "Direct answers on ordering Meghbunon sharees and three-piece sets in Bangladesh: prices, WhatsApp ordering, Dhaka & nationwide delivery, Cash on Delivery, sizing, care, and returns.",
  path: "/faq",
  keywords: [
    "meghbunon faq",
    "jamdani sharee price bangladesh",
    "three piece size chart bangladesh",
  ],
});

const CATEGORY_ORDER = [
  "Orders & Delivery",
  "Products & Sizing",
  "Fabric Care",
  "Returns & Policy",
  "About Meghbunon",
] as const;

export default function FaqPage() {
  return (
    <>
      <JsonLd data={buildFaqJsonLd(faqItems)} />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "FAQ", path: "/faq" },
        ])}
      />

      <Section variant="ivory" size="sm" className="border-b border-line">
        <Container size="narrow">
          <Breadcrumbs
            items={[{ label: "Home", href: "/" }, { label: "FAQ" }]}
          />
          <div className="mt-6">
            <Eyebrow>Help & answers</Eyebrow>
            <h1 className="text-h1 mt-3 text-teal">
              Frequently Asked Questions
            </h1>
            <p className="text-body-lg mt-4 text-ink-2">
              Plain answers about ordering on WhatsApp, delivery across
              Bangladesh, handloom sharee care, three-piece sizing, and returns.
            </p>
          </div>
        </Container>
      </Section>

      <Section variant="white" size="md">
        <Container size="narrow" className="space-y-14">
          {CATEGORY_ORDER.map((category) => {
            const items = faqItems.filter((f) => f.category === category);
            return (
              <Reveal key={category}>
                <p className="text-eyebrow text-gold-700">{category}</p>
                <div className="mt-6 divide-y divide-line border-y border-line">
                  {items.map((item) => (
                    <article
                      key={item.id}
                      id={item.id}
                      className="scroll-mt-28 py-7"
                    >
                      <h2 className="text-h4 text-teal">{item.question}</h2>
                      <p className="text-body mt-3 text-ink-2">{item.answer}</p>
                    </article>
                  ))}
                </div>
              </Reveal>
            );
          })}

          <div className="rounded-[var(--radius)] border border-line bg-ivory p-8 text-center">
            <h2 className="text-h3 text-teal">Still have a question?</h2>
            <p className="text-body mx-auto mt-3 max-w-[46ch] text-ink-2">
              Our Dhaka studio team answers messages Saturday to Thursday, 10:00
              AM to 8:00 PM BST.
            </p>
            <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
              <Button variant="whatsapp" asChild>
                <a
                  href={buildGeneralWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <WhatsAppIcon className="size-4" />
                  <span>Ask on WhatsApp</span>
                </a>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/contact">Contact form</Link>
              </Button>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
