import type { Category } from "@/types/category";

export const categories: Category[] = [
  {
    slug: "sharee",
    name: "Sharee",
    tagline: "Handloom jamdani, muslin & heritage silk",
    description:
      "Meghbunon sharees are woven on traditional looms in Rupganj, Tangail, and Rajshahi using breathable cotton, fine muslin, and mulberry silk. Compared to machine-printed synthetics, our handloom sharees carry hand-inserted motifs and balanced selvedges that drape effortlessly in Bangladesh's humid climate. Best suited for Eid gatherings, weddings, Pohela Boishakh, and formal evening invitations, each sharee measures 12 hands (5.5 metres) and includes an unstitched matching blouse piece where listed. Prices range from ৳4,650 for Tangail taant cotton to ৳13,800 for fine gold-zari jamdani.",
    heroImage: "/images/home/category-sharee.jpg",
    heroAlt:
      "Meghbunon Sharee Collection — deep maroon handloom jamdani sharee with antique gold paisley motifs",
    order: 1,
    isActive: true,
    seo: {
      title: "Sharee Collection — Handloom Jamdani, Tangail & Silk",
      description:
        "Shop Meghbunon handwoven sharees in Bangladesh: Rupganj jamdani, Tangail cotton, sheer muslin, and Rajshahi silk from ৳4,650 to ৳13,800. Order on WhatsApp.",
      keywords: [
        "jamdani sharee bangladesh",
        "handloom sharee dhaka",
        "tangail cotton sharee",
        "rajshahi silk sharee",
        "meghbunon sharee",
      ],
    },
  },
  {
    slug: "three-piece",
    name: "Three-Piece",
    tagline: "Tailored ease in cotton, linen & festive muslin",
    description:
      "Our three-piece collection pairs breathable natural fabrics with understated embroidery, hand block print, and sheer bordered dupattas. Compared to heavily embellished partywear, Meghbunon three-piece sets are cut for all-day movement in Dhaka's weather — lighter than stiff brocades, yet refined enough for office days, family dinners, and festive Eid mornings. Available in stitched sizes S through XL with generous seam allowance, each set includes kameez, tailored trousers, and a full 2.5-metre dupatta. Prices range from ৳3,250 for hand-block cotton to ৳8,950 for festive silk-muslin.",
    heroImage: "/images/home/category-three-piece.jpg",
    heroAlt:
      "Meghbunon Three-Piece Collection — warm ivory and sage-teal embroidered cotton-silk kameez with organza dupatta",
    order: 2,
    isActive: true,
    seo: {
      title: "Three-Piece Collection — Cotton, Linen & Festive Sets",
      description:
        "Explore Meghbunon three-piece sets in Bangladesh: stitched S–XL cotton, handloom linen, georgette, and festive muslin sets from ৳3,250 to ৳8,950. Order on WhatsApp.",
      keywords: [
        "three piece bangladesh",
        "stitched three piece dhaka",
        "eid three piece collection",
        "cotton salwar kameez bangladesh",
        "meghbunon three piece",
      ],
    },
  },
];

export function getActiveCategories(): Category[] {
  return categories
    .filter((cat) => cat.isActive)
    .sort((a, b) => a.order - b.order);
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((cat) => cat.slug === slug && cat.isActive);
}
