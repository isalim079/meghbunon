import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Button } from "@/components/ui/button";
import { ImageClipReveal } from "@/components/motion/ImageClipReveal";
import { AmbientVideo } from "@/components/motion/AmbientVideo";

export function Hero() {
  return (
    <section className="bg-white pb-14 pt-6 sm:pb-20 lg:pb-24 lg:pt-10">
      <Container>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-7">
            <Eyebrow>Dhaka · Handloom & Tailored Editions</Eyebrow>
            <h1 className="text-display mt-4 text-teal">
              Woven from cloud and thread
            </h1>
          </div>
          <div className="lg:col-span-5 lg:pb-2">
            <p className="text-body-lg max-w-[44ch] text-ink-2">
              Handloom Rupganj jamdani sharees, tailored Dhaka three-piece sets,
              hand-stitched Jessore nokshi katha, and curated churi — crafted in
              Bangladesh and delivered to your door via WhatsApp.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Button variant="primary" size="xl" asChild>
                <Link href="/shop">
                  <span>Explore collection</span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button variant="outline" size="xl" asChild>
                <Link href="/shop/sharee">Shop sharee</Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Editorial Hero Cinema Loop — instant poster LCP + seamless 8s ambient motion */}
        <ImageClipReveal
          immediate
          className="relative mt-10 aspect-[4/5] w-full rounded-[var(--radius)] bg-ivory sm:aspect-[16/10] lg:mt-14 lg:aspect-[16/9]"
        >
          <AmbientVideo
            src="/videos/hero-jamdani-loop.mp4"
            poster="/images/home/hero-main.jpg"
            alt="Meghbunon Meghla Signature Jamdani — midnight teal handloom sharee with champagne gold zari weave on a sunlit Panam Nagar veranda"
            className="object-top"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-teal-900/55 to-transparent" />
          <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-end justify-between gap-4 text-ivory sm:bottom-8 sm:left-8 sm:right-8">
            <div>
              <p className="text-eyebrow text-gold">Signature Edition</p>
              <p className="mt-1 text-h4 text-ivory">
                Meghla Cotton-Silk Jamdani — Midnight Teal
              </p>
            </div>
            <Link
              href="/product/meghla-jamdani-midnight-teal"
              className="inline-flex items-center gap-2 border-b border-gold pb-1 text-body-sm font-medium text-ivory transition-colors hover:text-gold"
            >
              <span>View piece</span>
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
          </div>
        </ImageClipReveal>
      </Container>
    </section>
  );
}
