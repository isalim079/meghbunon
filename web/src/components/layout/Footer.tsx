"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { footerColumns } from "@/data/navigation";
import { siteConfig } from "@/data/site";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";

// Toggle to true once the newsletter backend mechanism is wired up
const SHOW_NEWSLETTER = false;

export function Footer() {
  const [email, setEmail] = React.useState("");
  const [subscribed, setSubscribed] = React.useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="overflow-x-clip bg-teal-900 text-ivory">
      <Container className="py-14 lg:py-24">
        {/* Top bar: Wordmark (+ Newsletter hidden until enabled) */}
        <div className="grid gap-10 border-b border-white/10 pb-10 lg:grid-cols-12 lg:items-end lg:pb-12">
          <div className={SHOW_NEWSLETTER ? "lg:col-span-6" : "lg:col-span-8"}>
            <Link href="/" aria-label="Meghbunon home" className="inline-block">
              <Image
                src="/brand/wordmark-white.svg"
                alt="Meghbunon"
                width={200}
                height={38}
                className="h-8 w-auto lg:h-9"
              />
            </Link>
            <p className="mt-4 max-w-[48ch] text-body text-teal-200 font-normal">
              {siteConfig.description}
            </p>
          </div>

          {SHOW_NEWSLETTER && (
            <div className="lg:col-span-6 lg:max-w-md lg:justify-self-end lg:w-full">
              <p className="text-eyebrow text-gold">Studio dispatches</p>
              <p className="mt-2 text-body-sm text-teal-200">
                Early access to small-batch Rupganj jamdani looms and seasonal
                three-piece releases.
              </p>
              {subscribed ? (
                <p className="mt-4 border border-gold/40 bg-teal-800 px-4 py-3 text-body-sm text-gold">
                  Thank you. You are on the Meghbunon studio list.
                </p>
              ) : (
                <form
                  onSubmit={handleSubscribe}
                  className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center"
                >
                  <label htmlFor="footer-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="footer-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="h-11 w-full shrink-0 rounded-[var(--radius)] border border-white/20 bg-teal-800 px-4 text-body-sm text-ivory placeholder:text-teal-200/70 focus:border-gold focus:outline-none sm:h-12 sm:flex-1"
                  />
                  <Button type="submit" variant="gold" size="md" className="shrink-0">
                    <span>Join</span>
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Button>
                </form>
              )}
            </div>
          )}
        </div>

        {/* 4 columns */}
        <div className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          <div>
            <h3 className="text-eyebrow text-gold">Shop</h3>
            <ul className="mt-5 space-y-3">
              {footerColumns.shop.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-body-sm text-teal-200 transition-colors hover:text-ivory"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-eyebrow text-gold">Company</h3>
            <ul className="mt-5 space-y-3">
              {footerColumns.company.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-body-sm text-teal-200 transition-colors hover:text-ivory"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-eyebrow text-gold">Help & Policies</h3>
            <ul className="mt-5 space-y-3">
              {footerColumns.help.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-body-sm text-teal-200 transition-colors hover:text-ivory"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-eyebrow text-gold">Connect</h3>
            <ul className="mt-5 space-y-3 text-body-sm text-teal-200">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
                <span>{siteConfig.address.display}</span>
              </li>
              {siteConfig.whatsappNumbers.map((num) => (
                <li key={num.raw} className="flex items-center gap-2.5">
                  <Phone className="size-4 shrink-0 text-gold" aria-hidden="true" />
                  <a
                    href={buildGeneralWhatsAppUrl(undefined, num.raw)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tabular-nums transition-colors hover:text-ivory"
                  >
                    {num.label}
                  </a>
                </li>
              ))}
              <li className="flex items-center gap-2.5">
                <Mail className="size-4 shrink-0 text-gold" aria-hidden="true" />
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="transition-colors hover:text-ivory"
                >
                  {siteConfig.email}
                </a>
              </li>
              {siteConfig.socials.facebook && (
                <li className="flex items-center gap-2.5">
                  <ExternalLink className="size-4 shrink-0 text-gold" aria-hidden="true" />
                  <a
                    href={siteConfig.socials.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-ivory"
                  >
                    facebook.com/meghbunon079
                  </a>
                </li>
              )}
              <li className="pt-1">
                <a
                  href={buildGeneralWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-gold transition-colors hover:text-gold-300"
                >
                  <WhatsAppIcon className="size-4" />
                  <span>Message on WhatsApp</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-4 border-t border-white/10 pt-8 text-body-sm text-teal-200 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {siteConfig.foundingYear} {siteConfig.name}. All rights reserved.
          </p>
          <p className="text-teal-200/80">
            Cash on Delivery inside Dhaka · Nationwide courier across Bangladesh
          </p>
        </div>
      </Container>
    </footer>
  );
}
