import * as React from "react";
import { Clock, ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { siteConfig } from "@/data/site";
import { buildMetadata } from "@/lib/seo";
import { buildBreadcrumbJsonLd } from "@/lib/jsonld";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Button } from "@/components/ui/button";
import { JsonLd } from "@/components/seo/JsonLd";
import { Reveal } from "@/components/motion/Reveal";
import { ContactForm } from "./_sections/ContactForm";

export const metadata = buildMetadata({
  title: "Contact Us",
  description:
    "Reach Meghbunon in Dhaka on WhatsApp, phone, or email for sharee & three-piece orders, sizing guidance, and nationwide delivery across Bangladesh.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />

      <Section variant="ivory" size="sm" className="border-b border-line">
        <Container>
          <Breadcrumbs
            items={[{ label: "Home", href: "/" }, { label: "Contact" }]}
          />
          <div className="mt-6 max-w-[68ch]">
            <Eyebrow>Get in touch</Eyebrow>
            <h1 className="text-h1 mt-3 text-teal">Contact Meghbunon</h1>
            <p className="text-body-lg mt-4 text-ink-2">
              For fastest assistance with orders, daylight fabric videos, or
              sizing advice, message us on WhatsApp or send an enquiry below.
            </p>
          </div>
        </Container>
      </Section>

      <Section variant="white" size="md">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <Reveal className="space-y-6 lg:col-span-5">
              <div className="rounded-[var(--radius)] border border-line bg-ivory p-6 lg:p-8">
                <h2 className="text-h3 text-teal">
                  {siteConfig.physicalShop.enabled
                    ? siteConfig.physicalShop.label
                    : "Online Orders & Support"}
                </h2>
                <ul className="mt-6 space-y-4 text-body-sm text-ink-2">
                  <li className="flex items-start gap-3">
                    <MapPin className="mt-0.5 size-4 shrink-0 text-gold-700" aria-hidden="true" />
                    <span>
                      {siteConfig.physicalShop.enabled && siteConfig.physicalShop.street
                        ? `${siteConfig.physicalShop.street}, ${siteConfig.address.display}`
                        : `${siteConfig.address.display} (Online & Courier Delivery Only)`}
                    </span>
                  </li>
                  {siteConfig.whatsappNumbers.map((num) => (
                    <li key={num.raw} className="flex items-center gap-3">
                      <Phone className="size-4 shrink-0 text-gold-700" aria-hidden="true" />
                      <a
                        href={buildGeneralWhatsAppUrl(undefined, num.raw)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="tabular-nums hover:text-teal"
                      >
                        {num.label}
                      </a>
                    </li>
                  ))}
                  <li className="flex items-center gap-3">
                    <Mail className="size-4 shrink-0 text-gold-700" aria-hidden="true" />
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="hover:text-teal"
                    >
                      {siteConfig.email}
                    </a>
                  </li>
                  {siteConfig.socials.facebook && (
                    <li className="flex items-center gap-3">
                      <ExternalLink className="size-4 shrink-0 text-gold-700" aria-hidden="true" />
                      <a
                        href={siteConfig.socials.facebook}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-teal"
                      >
                        facebook.com/meghbunon079
                      </a>
                    </li>
                  )}
                  <li className="flex items-center gap-3">
                    <Clock className="size-4 shrink-0 text-gold-700" aria-hidden="true" />
                    <span>{siteConfig.hours}</span>
                  </li>
                </ul>

                <div className="mt-7">
                  <Button variant="whatsapp" fullWidth asChild>
                    <a
                      href={buildGeneralWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <WhatsAppIcon className="size-4" />
                      <span>Message on WhatsApp</span>
                    </a>
                  </Button>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-7">
              <h2 className="text-h3 text-teal">Send an order enquiry</h2>
              <p className="text-body mt-2 text-ink-2">
                Prefer not to use WhatsApp? Leave your details and our team will
                call or message you back.
              </p>
              <div className="mt-7">
                <React.Suspense fallback={null}>
                  <ContactForm />
                </React.Suspense>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>
    </>
  );
}
