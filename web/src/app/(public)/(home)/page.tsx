import { buildMetadata } from "@/lib/seo";
import { buildClothingStoreJsonLd } from "@/lib/jsonld";
import { JsonLd } from "@/components/seo/JsonLd";
import { Marquee } from "@/components/motion/Marquee";
import { ThreadWeaveDivider } from "@/components/motion/ThreadWeaveDivider";
import {
  Hero,
  CategorySplit,
  MeghbunonEdit,
  DetailsThatMatter,
  ArtOfCraftsmanship,
  WeaveMotionShowcase,
  NewArrivals,
  NokshiKathaShowcase,
  ThreePieceAndChuriShowcase,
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
  title: "Meghbunon — Jamdani Sharee, Three-Piece, Nokshi Katha & Churi in Bangladesh",
  description:
    "Discover Meghbunon handloom Rupganj jamdani sharees, stitched Bangladeshi three-piece sets, hand-stitched Jessore nokshi katha, and curated reshmi churi. Order on WhatsApp with nationwide delivery.",
  path: "/",
  keywords: [
    "meghbunon",
    "jamdani sharee bangladesh",
    "three piece bangladesh",
    "nokshi katha bangladesh",
    "reshmi churi dhaka",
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
      <MeghbunonEdit />
      <DetailsThatMatter />
      <ArtOfCraftsmanship />
      <WeaveMotionShowcase />
      <NewArrivals />
      <ThreadWeaveDivider label="JESSORE · NOKSHI KATHA" />
      <NokshiKathaShowcase />
      <ThreePieceAndChuriShowcase />
      <ThreadWeaveDivider label="RUPGANJ · HANDLOOM HERITAGE" />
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
