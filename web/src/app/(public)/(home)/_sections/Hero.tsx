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

        {/* Editorial Hero Cinema Loop — exact 16:9 across mobile, tablet & desktop so nothing crops */}
        <ImageClipReveal
          immediate
          className="relative mt-8 aspect-video w-full overflow-hidden rounded-[var(--radius)] bg-teal-900 sm:mt-10 lg:mt-14"
        >
          <AmbientVideo
            src="/videos/meghbunon-hero.mp4"
            poster="/images/home/hero-video-poster.jpg"
            alt="Meghbunon — hand-stitched golden embroidery and cloud-loom brand film"
            className="object-center"
          />
        </ImageClipReveal>

        {/* Clean caption strip below video so the animated Meghbunon logo reveal is never obscured on mobile */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <p className="text-eyebrow text-gold-700">Signature Craft Film</p>
            <p className="text-body-sm font-medium text-teal">
              Handloom Jamdani, Nokshi Katha & Tailored Three-Piece
            </p>
          </div>
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 border-b border-gold pb-0.5 text-body-sm font-medium text-teal transition-colors hover:text-gold-700"
          >
            <span>Explore collection</span>
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
