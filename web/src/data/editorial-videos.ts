export interface EditVideoItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  href: string;
  ctaLabel: string;
  videoSrc: string;
  posterSrc: string;
  alt: string;
}

export interface DetailVideoItem {
  id: string;
  title: string;
  caption: string;
  videoSrc: string;
  posterSrc: string;
  alt: string;
}

export const meghbunonEditItems: EditVideoItem[] = [
  {
    id: "edit-saree",
    number: "01",
    title: "01 — The Saree Edit",
    subtitle: "Grace in every fold.",
    href: "/shop/sharee",
    ctaLabel: "Explore Collection",
    videoSrc: "/videos/editorial/edit-saree.mp4",
    posterSrc: "/images/editorial/edit-saree-poster.jpg",
    alt: "Meghbunon Saree Edit — handwoven maroon jamdani saree with antique gold border",
  },
  {
    id: "edit-three-piece",
    number: "02",
    title: "02 — The Three-Piece Edit",
    subtitle: "Tradition, thoughtfully reimagined.",
    href: "/shop/three-piece",
    ctaLabel: "Explore Collection",
    videoSrc: "/videos/editorial/edit-three-piece.mp4",
    posterSrc: "/images/editorial/edit-three-piece-poster.jpg",
    alt: "Meghbunon Three-Piece Edit — ivory and warm peach embroidered three-piece with sheer dupatta",
  },
  {
    id: "edit-shawl",
    number: "03",
    title: "03 — The Shawl Edit",
    subtitle: "An expression of timeless elegance.",
    href: "/shop/nokshi-katha",
    ctaLabel: "Explore Collection",
    videoSrc: "/videos/editorial/edit-shawl.mp4",
    posterSrc: "/images/editorial/edit-shawl-poster.jpg",
    alt: "Meghbunon Shawl Edit — richly woven heritage shawl draped in warm light",
  },
];

export const detailsThatMatterItems: DetailVideoItem[] = [
  {
    id: "detail-embroidery",
    title: "The Art of Embroidery",
    caption: "Every stitch tells a story.",
    videoSrc: "/videos/editorial/detail-embroidery.mp4",
    posterSrc: "/images/editorial/detail-embroidery-poster.jpg",
    alt: "Macro close-up of golden thread embroidery needlework on deep maroon fabric",
  },
  {
    id: "detail-bangles",
    title: "Timeless Adornments",
    caption: "The beauty of understated details.",
    videoSrc: "/videos/editorial/detail-bangles.mp4",
    posterSrc: "/images/editorial/detail-bangles-poster.jpg",
    alt: "Close-up of traditional maroon glass churi and gold-toned bangles on a wrist",
  },
  {
    id: "detail-ornaments",
    title: "Finishing Touches",
    caption: "Elegance in every element.",
    videoSrc: "/videos/editorial/detail-ornaments.mp4",
    posterSrc: "/images/editorial/detail-ornaments-poster.jpg",
    alt: "Refined antique gold-tone jhumka earrings, ring, and necklace on ivory silk",
  },
  {
    id: "detail-textures",
    title: "The Feel of Fabric",
    caption: "Crafted to be seen and felt.",
    videoSrc: "/videos/editorial/detail-textures.mp4",
    posterSrc: "/images/editorial/detail-textures-poster.jpg",
    alt: "Macro close-up of woven shawl textile patterns and delicate metallic threadwork",
  },
];

export const craftsmanshipDocumentary = {
  eyebrow: "OUR HERITAGE",
  title: "The Art of Craftsmanship",
  subtitle: "Every thread carries a story. Every stitch preserves a legacy.",
  description:
    "Rooted in the rich traditions of Bangladesh, every Meghbunon creation carries the dedication of skilled artisans. From intricate Nakshi Kantha embroidery to traditional handloom, we celebrate the hands, stories and heritage behind every thread.",
  ctaLabel: "Discover Our Story",
  ctaHref: "/about",
  videoSrc: "/videos/editorial/craftsmanship-documentary.mp4",
  posterSrc: "/images/editorial/craftsmanship-documentary-poster.jpg",
  alt: "Bangladeshi artisans hand-stitching Nakshi Kantha embroidery and weaving on a traditional wooden handloom",
} as const;
