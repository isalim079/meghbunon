import { buildMetadata } from "@/lib/seo";
import { buildClothingStoreJsonLd } from "@/lib/jsonld";
import { JsonLd } from "@/components/seo/JsonLd";
import { Marquee } from "@/components/motion/Marquee";
import {
  Hero,
  CategorySplit,
  NewArrivals,
  BrandStory,
  FeaturedSharee,
  Craftsmanship,
  ParallaxCraft,
  ParallaxGallery,
  LookbookTeaser,
  Testimonials,
  NewsletterCta,
  LivingMosaicGallery,
} from "./_sections";

export const metadata = buildMetadata({
  title: "Meghbunon — Premium 3-Piece & Sharee in Bangladesh",
  description:
    "Discover Meghbunon handloom jamdani sharees, muslin, Rajshahi silk, and stitched cotton-silk three-piece sets in Bangladesh. Order on WhatsApp with nationwide delivery.",
  path: "/",
  keywords: [
    "meghbunon",
    "jamdani sharee bangladesh",
    "three piece bangladesh",
    "handloom sharee dhaka",
    "whatsapp clothing store bangladesh",
  ],
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={buildClothingStoreJsonLd()} />
      <Hero />
      <Marquee />
      <CategorySplit />
      <NewArrivals />
      <BrandStory />
      <FeaturedSharee />
      <Craftsmanship />
      <ParallaxCraft />
      <ParallaxGallery />
      <LookbookTeaser />
      <Testimonials />
      <NewsletterCta />
      <LivingMosaicGallery />
    </>
  );
}
