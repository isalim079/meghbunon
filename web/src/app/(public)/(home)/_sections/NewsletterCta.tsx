import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";
import { siteConfig } from "@/data/site";

export function NewsletterCta() {
  return (
    <Section variant="teal" size="md" className="loom-weave">
      <Container size="content" className="text-center">
        <Eyebrow tone="dark" className="justify-center">
          Personal styling & ordering
        </Eyebrow>
        <h2 className="text-h2 mx-auto mt-3 max-w-[22ch] text-ivory">
          Unsure about drape, fabric weight, or size?
        </h2>
        <p className="text-body-lg mx-auto mt-4 max-w-[54ch] text-teal-200 font-normal">
          Message our Dhaka studio on WhatsApp for daylight video clips of any
          sharee, chest-measurement advice on three-piece sets, or same-week
          gift wrapping.
        </p>
        <p className="mt-3 text-body-sm text-gold tabular-nums">
          {siteConfig.whatsappNumbers.map((n) => n.label).join("  ·  ")}
        </p>
        <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
          <Button variant="whatsapp" size="lg" asChild>
            <a
              href={buildGeneralWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon className="size-4" />
              <span>Chat on WhatsApp</span>
            </a>
          </Button>
          <Button variant="inverted" size="lg" asChild>
            <Link href="/faq">Read ordering FAQ</Link>
          </Button>
        </div>
      </Container>
    </Section>
  );
}
