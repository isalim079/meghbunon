import type { Product } from "@/types/product";

export const products: Product[] = [
  /* ===================== SHAREE COLLECTION (8) ===================== */
  {
    id: "p-001",
    sku: "MB-SHR-001",
    slug: "shondhya-jamdani-maroon",
    name: "Shondhya Jamdani",
    category: "sharee",
    subcategory: "jamdani",
    price: 9450,
    comparePrice: 10800,
    currency: "BDT",
    shortDescription:
      "A handloom cotton jamdani sharee in deep maroon with traditional paisley motifs woven in champagne gold thread.",
    description: `Shondhya Jamdani is woven on a traditional pit loom in Rupganj, Narayanganj, where the jamdani technique has been practised for generations. Each paisley motif is inserted by hand during weaving rather than printed afterwards, giving the cloth its unmistakable raised texture and heirloom character.

The deep maroon base carries a balanced 4-inch antique gold zari border and a finely patterned anchal, making it best suited for Eid evenings, weddings, and formal family dinners. At roughly 480 grams, the 84-count cotton base stays airy and comfortable even through warm Dhaka nights.

Comes with an unstitched matching maroon blouse piece measuring 0.8 metres.`,
    fabric: "Handloom 84-count cotton jamdani",
    work: "Hand-inserted paisley motifs, 4-inch antique gold zari border",
    origin: "Rupganj, Narayanganj, Bangladesh",
    attributes: [
      { label: "Sharee length", value: "12 hands (5.5 m)" },
      { label: "Blouse piece", value: "Included, 0.8 m, unstitched" },
      { label: "Border", value: "4 inch antique gold zari" },
      { label: "Weave", value: "Hand-inserted jamdani motif" },
      { label: "Occasion", value: "Eid, wedding, evening" },
      { label: "Weight", value: "Light (approx. 480 g)" },
    ],
    colors: [{ name: "Deep Maroon", hex: "#6B1F2A" }],
    sizes: [],
    measurements: { Length: "5.5 m (12 hands)", Width: "1.15 m", "Blouse piece": "0.8 m" },
    careInstructions: [
      "Dry clean recommended for the first wash to preserve zari lustre",
      "Hand wash separately in cold water with mild detergent thereafter",
      "Do not bleach, wring, or tumble dry",
      "Iron on medium heat on the reverse side using a cotton pressing cloth",
      "Store folded in a breathable cotton wrap away from direct sunlight",
    ],
    images: [
      {
        src: "/images/products/shondhya-jamdani-01.jpg",
        alt: "Meghbunon Shondhya Jamdani — handloom cotton sharee in deep maroon with gold zari paisley motifs",
        width: 1200,
        height: 1600,
      },
      {
        src: "/images/products/detail-jamdani-weave.jpg",
        alt: "Meghbunon Shondhya Jamdani — close-up of hand-woven gold zari jamdani motifs on deep maroon cotton",
        width: 1200,
        height: 1600,
      },
      {
        src: "/images/home/category-sharee.jpg",
        alt: "Meghbunon Shondhya Jamdani — full editorial drape of deep maroon jamdani sharee",
        width: 1200,
        height: 1600,
      },
    ],
    inStock: true,
    stockCount: 5,
    isNew: true,
    isFeatured: true,
    tags: ["jamdani", "handloom", "maroon", "eid", "wedding", "gold zari"],
    faqs: [
      {
        question: "Does Shondhya Jamdani include a blouse piece?",
        answer:
          "Yes, Shondhya Jamdani includes a matching 0.8-metre unstitched maroon cotton blouse piece woven with a coordinating gold border.",
      },
      {
        question: "How heavy is this maroon jamdani sharee?",
        answer:
          "It weighs approximately 480 grams, making it lighter than heavy katan silk and comfortable to drape for 6 to 8 hours.",
      },
    ],
    publishedAt: "2026-12-26T00:00:00.000Z",
  },
  {
    id: "p-002",
    sku: "MB-SHR-002",
    slug: "meghla-jamdani-midnight-teal",
    name: "Meghla Signature Jamdani",
    category: "sharee",
    subcategory: "jamdani",
    price: 12800,
    currency: "BDT",
    shortDescription:
      "Our signature midnight teal cotton-silk jamdani sharee woven with champagne gold cloud-and-diamond motifs.",
    description: `Inspired directly by Meghbunon's own diamond-loom and cloud emblem, Meghla Signature Jamdani pairs a deep midnight teal warp with luminous champagne gold weft motifs. Each piece takes a master weaver and assistant in Rupganj fourteen days on the loom to complete.

Compared to stiff pure-cotton jamdanis, the cotton-silk blend softens the drape so pleats sit cleanly without bulk while retaining the crisp geometry of hand-inserted motifs. Ideal for bridal receptions, Eid dinners, and milestone celebrations.

Delivered in a reusable unbleached cotton storage pouch with an unstitched 0.85-metre matching blouse piece.`,
    fabric: "Handloom cotton-silk jamdani",
    work: "Hand-inserted champagne gold diamond-cloud motifs",
    origin: "Rupganj, Narayanganj, Bangladesh",
    attributes: [
      { label: "Sharee length", value: "12 hands (5.5 m)" },
      { label: "Blouse piece", value: "Included, 0.85 m, unstitched" },
      { label: "Weaving time", value: "14 days on traditional pit loom" },
      { label: "Border", value: "3.5 inch geometric champagne gold" },
      { label: "Occasion", value: "Wedding reception, Eid, gala" },
      { label: "Weight", value: "Light-medium (approx. 510 g)" },
    ],
    colors: [{ name: "Midnight Teal", hex: "#20353A" }],
    sizes: [],
    measurements: { Length: "5.5 m (12 hands)", Width: "1.15 m", "Blouse piece": "0.85 m" },
    careInstructions: [
      "Dry clean only to protect the cotton-silk blend and champagne gold zari",
      "Steam lightly on reverse side rather than pressing directly on motifs",
      "Refold along alternate creases every 3 months in the provided cotton pouch",
    ],
    images: [
      {
        src: "/images/products/meghla-jamdani-01.jpg",
        alt: "Meghbunon Meghla Signature Jamdani — handloom cotton-silk sharee in midnight teal with champagne gold motifs",
        width: 1200,
        height: 1600,
      },
      {
        src: "/images/products/detail-jamdani-weave.jpg",
        alt: "Meghbunon Meghla Signature Jamdani — close-up of midnight teal and champagne gold hand-woven motifs",
        width: 1200,
        height: 1600,
      },
      {
        src: "/images/home/hero-main.jpg",
        alt: "Meghbunon Meghla Signature Jamdani — sunlit architectural editorial portrait in midnight teal",
        width: 1600,
        height: 900,
      },
    ],
    inStock: true,
    stockCount: 3,
    isNew: true,
    isFeatured: true,
    tags: ["jamdani", "midnight teal", "signature", "cotton-silk", "wedding", "eid"],
    faqs: [
      {
        question: "Is Meghla Signature Jamdani made of pure cotton or silk?",
        answer:
          "Meghla Signature Jamdani is woven from a balanced cotton-silk blend, giving you the breathable structure of handloom cotton with the fluid drape and subtle sheen of silk.",
      },
      {
        question: "How long does delivery take inside Dhaka?",
        answer:
          "We deliver inside Dhaka within 2 to 3 business days in a protective cotton pouch, and within 3 to 5 business days anywhere else in Bangladesh.",
      },
    ],
    publishedAt: "2026-12-28T00:00:00.000Z",
  },
  {
    id: "p-003",
    sku: "MB-SHR-003",
    slug: "kashful-muslin-ivory",
    name: "Kashful Sheer Muslin",
    category: "sharee",
    subcategory: "muslin",
    price: 13800,
    currency: "BDT",
    shortDescription:
      "A featherlight warm ivory handwoven muslin sharee adorned with tonal white and muted silver-gold floral butis.",
    description: `Named after the white autumn reeds along Bengal's rivers, Kashful Sheer Muslin is woven from ultra-fine handloom yarn in warm ivory. Delicate tonal floral butis and a whisper-thin antique gold selvedge lend quiet elegance without visual heaviness.

Lighter than standard cotton jamdani, Kashful floats effortlessly in warm daylight and pairs well with pearl jewellery, raw-silk blouses, or contrasting midnight teal accents. Best suited for daytime weddings, Holud mornings, and Pohela Falgun or Eid morning gatherings.

Includes a 0.85-metre matching ivory muslin-silk blouse piece.`,
    fabric: "Handwoven fine silk-muslin",
    work: "Tonal white & muted champagne gold floral jamdani butis",
    origin: "Sonargaon, Narayanganj, Bangladesh",
    attributes: [
      { label: "Sharee length", value: "12 hands (5.5 m)" },
      { label: "Blouse piece", value: "Included, 0.85 m, unstitched" },
      { label: "Sheerness", value: "Delicate translucent weave" },
      { label: "Occasion", value: "Day wedding, Eid morning, cultural events" },
      { label: "Weight", value: "Featherlight (approx. 360 g)" },
    ],
    colors: [{ name: "Warm Ivory", hex: "#F7F5F0" }],
    sizes: [],
    measurements: { Length: "5.5 m", Width: "1.15 m", "Blouse piece": "0.85 m" },
    careInstructions: [
      "Dry clean only",
      "Avoid snagging on sharp jewellery or rough surfaces",
      "Store wrapped in unbleached muslin away from moisture",
    ],
    images: [
      {
        src: "/images/products/kashful-muslin-01.jpg",
        alt: "Meghbunon Kashful Sheer Muslin — handwoven ivory muslin sharee with delicate floral jamdani butis",
        width: 1200,
        height: 1600,
      },
      {
        src: "/images/products/detail-silk-drape.jpg",
        alt: "Meghbunon Kashful Sheer Muslin — close-up of luminous ivory silk-muslin weave and champagne gold border",
        width: 1200,
        height: 1600,
      },
    ],
    inStock: true,
    stockCount: 4,
    isNew: true,
    isFeatured: true,
    tags: ["muslin", "ivory", "white", "wedding", "daytime", "handloom"],
    publishedAt: "2026-12-27T00:00:00.000Z",
  },
  {
    id: "p-004",
    sku: "MB-SHR-004",
    slug: "shoroth-tangail-cotton-maroon",
    name: "Shoroth Tangail Handloom",
    category: "sharee",
    subcategory: "tangail",
    price: 4650,
    currency: "BDT",
    shortDescription:
      "A breathable Tangail taant cotton sharee with crisp geometric temple borders for everyday and daytime wear.",
    description: `Woven in Pathrail, Tangail, Shoroth is our answer to a dependable everyday handloom sharee that still looks composed at formal lunches or university convocation ceremonies. The 100% combed cotton yarns soften noticeably after each gentle wash while holding crisp pleats.

Unlike heavily starched market cottons, Shoroth is finished with light natural starch so it drapes comfortably straight out of the parcel. Best suited for office days, cultural mornings, and summer travel across Bangladesh.

Includes a 0.8-metre unstitched matching cotton blouse piece.`,
    fabric: "100% Tangail taant handloom cotton",
    work: "Woven temple border & striped pallu",
    origin: "Pathrail, Tangail, Bangladesh",
    attributes: [
      { label: "Sharee length", value: "12 hands (5.5 m)" },
      { label: "Blouse piece", value: "Included, 0.8 m, unstitched" },
      { label: "Weave", value: "Tangail handloom taant" },
      { label: "Occasion", value: "Office, daytime, summer gatherings" },
      { label: "Weight", value: "Light (approx. 440 g)" },
    ],
    colors: [
      { name: "Deep Maroon", hex: "#6B1F2A" },
      { name: "Warm Ivory", hex: "#F7F5F0" },
    ],
    sizes: [],
    measurements: { Length: "5.5 m", Width: "1.15 m" },
    careInstructions: [
      "Gentle hand wash separately in cold water",
      "Dry in shade to retain deep natural tones",
      "Light starch optional; medium steam iron",
    ],
    images: [
      {
        src: "/images/home/category-sharee.jpg",
        alt: "Meghbunon Shoroth Tangail Handloom — breathable maroon Tangail cotton sharee with gold border",
        width: 1200,
        height: 1600,
      },
      {
        src: "/images/products/detail-jamdani-weave.jpg",
        alt: "Meghbunon Shoroth Tangail Handloom — woven border and handloom cotton detail",
        width: 1200,
        height: 1600,
      },
    ],
    inStock: true,
    stockCount: 12,
    isNew: false,
    isFeatured: false,
    tags: ["tangail", "cotton", "handloom", "everyday", "office", "summer"],
    publishedAt: "2026-12-20T00:00:00.000Z",
  },
  {
    id: "p-005",
    sku: "MB-SHR-005",
    slug: "chandrima-rajshahi-silk-ivory",
    name: "Chandrima Rajshahi Silk",
    category: "sharee",
    subcategory: "silk",
    price: 11400,
    comparePrice: 12500,
    currency: "BDT",
    shortDescription:
      "Luminous champagne-ivory pure Rajshahi mulberry silk sharee with an understated antique gold selvedge and teal pinstripe.",
    description: `Spun and woven in Rajshahi, Chandrima celebrates the quiet glow of authentic Bangladeshi mulberry silk. Free of loud prints, the sharee relies on its naturally lustrous ivory-champagne surface, framed by a slender antique gold border and a fine midnight teal selvedge line.

Compared to synthetic art silk, pure Rajshahi silk regulates temperature gracefully and flows like water without clinging. Ideal for evening receptions, anniversary dinners, and gifting.

Paired with a 0.85-metre unstitched silk blouse piece.`,
    fabric: "Pure Rajshahi mulberry silk",
    work: "Woven antique gold selvedge & minimalist striped pallu",
    origin: "Rajshahi, Bangladesh",
    attributes: [
      { label: "Sharee length", value: "12 hands (5.5 m)" },
      { label: "Blouse piece", value: "Included, 0.85 m, unstitched" },
      { label: "Finish", value: "Natural mulberry silk lustre" },
      { label: "Occasion", value: "Evening, wedding, formal gifting" },
      { label: "Weight", value: "Medium-light (approx. 490 g)" },
    ],
    colors: [{ name: "Champagne Ivory", hex: "#E8DFCF" }],
    sizes: [],
    measurements: { Length: "5.5 m", Width: "1.14 m" },
    careInstructions: [
      "Dry clean only",
      "Iron on silk setting on the reverse side",
      "Store in a breathable cotton wrap",
    ],
    images: [
      {
        src: "/images/products/detail-silk-drape.jpg",
        alt: "Meghbunon Chandrima Rajshahi Silk — luminous champagne ivory mulberry silk sharee with antique gold border",
        width: 1200,
        height: 1600,
      },
      {
        src: "/images/products/kashful-muslin-01.jpg",
        alt: "Meghbunon Chandrima Rajshahi Silk — editorial drape in champagne ivory",
        width: 1200,
        height: 1600,
      },
    ],
    inStock: true,
    stockCount: 4,
    isNew: true,
    isFeatured: false,
    tags: ["rajshahi silk", "silk", "ivory", "champagne", "wedding", "evening"],
    publishedAt: "2026-12-24T00:00:00.000Z",
  },
  {
    id: "p-006",
    sku: "MB-SHR-006",
    slug: "neel-kantha-teal-jamdani",
    name: "Neel Kantha Jamdani",
    category: "sharee",
    subcategory: "jamdani",
    price: 8900,
    currency: "BDT",
    shortDescription:
      "Deep teal handloom cotton jamdani with scattered gold geometric motifs and a narrow classic border.",
    description: `Neel Kantha Jamdani offers a more understated take on our teal palette, featuring scattered gold butis across a rich deep-teal body and a clean 2-inch woven border. Because the motifs are spaced generously, the sharee is lighter and easier to style for both daytime and evening invitations.

Woven by partner artisans in Rupganj on 80-count cotton yarn. Comes with an unstitched 0.8-metre matching blouse piece.`,
    fabric: "Handloom 80-count cotton jamdani",
    work: "Scattered champagne gold geometric butis",
    origin: "Rupganj, Narayanganj, Bangladesh",
    attributes: [
      { label: "Sharee length", value: "12 hands (5.5 m)" },
      { label: "Blouse piece", value: "Included, 0.8 m, unstitched" },
      { label: "Border", value: "2 inch woven gold zari" },
      { label: "Occasion", value: "Festive daytime, dinner, Eid" },
      { label: "Weight", value: "Light (approx. 450 g)" },
    ],
    colors: [{ name: "Midnight Teal", hex: "#20353A" }],
    sizes: [],
    measurements: { Length: "5.5 m", Width: "1.15 m" },
    careInstructions: [
      "Dry clean for first wash",
      "Gentle cold hand wash separately thereafter",
      "Dry in shade and iron on reverse",
    ],
    images: [
      {
        src: "/images/products/meghla-jamdani-01.jpg",
        alt: "Meghbunon Neel Kantha Jamdani — deep teal handloom cotton jamdani sharee with gold geometric motifs",
        width: 1200,
        height: 1600,
      },
      {
        src: "/images/products/detail-jamdani-weave.jpg",
        alt: "Meghbunon Neel Kantha Jamdani — woven jamdani motif close-up",
        width: 1200,
        height: 1600,
      },
    ],
    inStock: true,
    stockCount: 7,
    isNew: false,
    isFeatured: false,
    tags: ["jamdani", "teal", "cotton", "handloom", "eid"],
    publishedAt: "2026-12-18T00:00:00.000Z",
  },
  {
    id: "p-007",
    sku: "MB-SHR-007",
    slug: "padmini-festive-jamdani-maroon",
    name: "Padmini Festive Jamdani",
    category: "sharee",
    subcategory: "jamdani",
    price: 10900,
    currency: "BDT",
    shortDescription:
      "Heirloom deep-maroon jamdani sharee with dense floral jaal anchal woven in muted gold thread.",
    description: `Designed for bridal trousseaus and milestone evenings, Padmini Festive Jamdani pairs a richly patterned floral jaal anchal with clean parallel lines along the pleats. Hand-woven over twelve days in Narayanganj, it brings traditional Bengali craftsmanship into a refined, contemporary colour register.

Includes a 0.85-metre matching blouse piece with woven sleeve border.`,
    fabric: "Handloom cotton-silk jamdani",
    work: "Dense floral jaal anchal, muted gold zari",
    origin: "Rupganj, Narayanganj, Bangladesh",
    attributes: [
      { label: "Sharee length", value: "12 hands (5.5 m)" },
      { label: "Blouse piece", value: "Included, 0.85 m, unstitched" },
      { label: "Anchal", value: "Dense floral jaal weave" },
      { label: "Occasion", value: "Bridal trousseau, wedding, Eid" },
    ],
    colors: [{ name: "Deep Maroon", hex: "#6B1F2A" }],
    sizes: [],
    measurements: { Length: "5.5 m", Width: "1.15 m" },
    careInstructions: [
      "Dry clean only",
      "Store in a breathable cotton wrap away from humidity",
    ],
    images: [
      {
        src: "/images/products/shondhya-jamdani-01.jpg",
        alt: "Meghbunon Padmini Festive Jamdani — heirloom deep maroon jamdani sharee with floral jaal anchal",
        width: 1200,
        height: 1600,
      },
      {
        src: "/images/products/detail-jamdani-weave.jpg",
        alt: "Meghbunon Padmini Festive Jamdani — detailed weave of gold floral jaal",
        width: 1200,
        height: 1600,
      },
    ],
    inStock: true,
    stockCount: 2,
    isNew: false,
    isFeatured: false,
    tags: ["jamdani", "bridal", "maroon", "wedding", "festive"],
    publishedAt: "2026-12-15T00:00:00.000Z",
  },
  {
    id: "p-008",
    sku: "MB-SHR-008",
    slug: "shishir-ivory-tussar-silk",
    name: "Shishir Tussar Silk",
    category: "sharee",
    subcategory: "silk",
    price: 7850,
    currency: "BDT",
    shortDescription:
      "Textured natural ivory tussar silk sharee with hand-woven gold selvedge and soft matte sheen.",
    description: `Shishir Tussar Silk highlights the organic slub texture of wild tussar yarn in a calm, undyed ivory shade. Unlike glossy satin weaves, tussar has a dry, architectural fall that feels modern and understated for winter mornings, gallery visits, and formal family brunches.

Includes a 0.8-metre matching tussar blouse piece.`,
    fabric: "Handloom tussar silk",
    work: "Natural slub texture, antique gold selvedge",
    origin: "Rajshahi, Bangladesh",
    attributes: [
      { label: "Sharee length", value: "12 hands (5.5 m)" },
      { label: "Blouse piece", value: "Included, 0.8 m, unstitched" },
      { label: "Texture", value: "Natural slubbed matte silk" },
      { label: "Occasion", value: "Day formal, winter brunch, gifting" },
    ],
    colors: [{ name: "Warm Ivory", hex: "#F7F5F0" }],
    sizes: [],
    measurements: { Length: "5.5 m", Width: "1.14 m" },
    careInstructions: [
      "Dry clean only",
      "Steam iron on low setting on reverse",
    ],
    images: [
      {
        src: "/images/products/kashful-muslin-01.jpg",
        alt: "Meghbunon Shishir Tussar Silk — natural ivory tussar silk sharee with antique gold selvedge",
        width: 1200,
        height: 1600,
      },
      {
        src: "/images/products/detail-silk-drape.jpg",
        alt: "Meghbunon Shishir Tussar Silk — macro texture of handloom tussar silk and gold border",
        width: 1200,
        height: 1600,
      },
    ],
    inStock: false,
    stockCount: 0,
    isNew: false,
    isFeatured: false,
    tags: ["tussar", "silk", "ivory", "winter", "minimalist"],
    publishedAt: "2026-12-10T00:00:00.000Z",
  },

  /* ===================== THREE-PIECE COLLECTION (8) ===================== */
  {
    id: "p-009",
    sku: "MB-3PC-001",
    slug: "nilambari-georgette-three-piece-teal",
    name: "Nilambari Embroidered Three-Piece",
    category: "three-piece",
    subcategory: "festive",
    price: 7450,
    comparePrice: 8400,
    currency: "BDT",
    shortDescription:
      "Midnight teal georgette three-piece kameez with champagne gold neckline embroidery, tailored trousers, and sheer bordered dupatta.",
    description: `Nilambari brings Meghbunon's signature midnight teal and champagne gold palette to a fluid, ready-to-wear three-piece silhouette. Crafted in soft draped georgette lined with breathable cotton voile, the kameez features fine geometric gold threadwork along the neckline, cuffs, and hem.

Compared to heavy sequined partywear, Nilambari feels weightless through long dinners while catching evening light softly. Best suited for Eid evenings, dawat dinners, and engagement celebrations.

Includes fully lined stitched kameez, straight-cut cotton-silk trousers, and a 2.5-metre sheer georgette dupatta.`,
    fabric: "Soft georgette with 100% cotton voile lining",
    work: "Fine champagne gold thread embroidery",
    origin: "Designed & tailored in Dhaka, Bangladesh",
    attributes: [
      { label: "Set includes", value: "Stitched kameez, trousers & 2.5 m dupatta" },
      { label: "Lining", value: "Breathable 100% cotton voile" },
      { label: "Kameez length", value: "44 inches (approx.)" },
      { label: "Sleeves", value: "Full length with embroidered cuffs" },
      { label: "Occasion", value: "Eid evening, dawat, semi-formal" },
    ],
    colors: [{ name: "Midnight Teal", hex: "#20353A" }],
    sizes: ["S", "M", "L", "XL"],
    measurements: {
      "S (Chest)": "36 in",
      "M (Chest)": "38 in",
      "L (Chest)": "40 in",
      "XL (Chest)": "42 in",
      "Kameez length": "44 in",
      "Dupatta length": "2.5 m",
    },
    careInstructions: [
      "Dry clean recommended for best longevity",
      "Steam iron on low setting on the reverse side",
      "Store hanging or folded with tissue over embroidered yoke",
    ],
    images: [
      {
        src: "/images/products/nilambari-3pc-01.jpg",
        alt: "Meghbunon Nilambari Embroidered Three-Piece — midnight teal georgette kameez with champagne gold threadwork",
        width: 1200,
        height: 1600,
      },
      {
        src: "/images/products/detail-embroidery-3pc.jpg",
        alt: "Meghbunon Nilambari Embroidered Three-Piece — close-up of tonal resham and fine gold thread embroidery",
        width: 1200,
        height: 1600,
      },
    ],
    inStock: true,
    stockCount: 9,
    isNew: true,
    isFeatured: true,
    tags: ["three-piece", "midnight teal", "georgette", "embroidered", "eid", "festive"],
    faqs: [
      {
        question: "Is the Nilambari three-piece lined?",
        answer:
          "Yes, the kameez is fully lined with soft, breathable 100% cotton voile so it sits comfortably against the skin in warm weather.",
      },
      {
        question: "Can I exchange sizes if my fit is slightly off?",
        answer:
          "Yes, unworn items with tags intact can be exchanged for another available size within 7 days of delivery.",
      },
    ],
    publishedAt: "2026-12-28T00:00:00.000Z",
  },
  {
    id: "p-010",
    sku: "MB-3PC-002",
    slug: "bela-block-print-cotton-ivory",
    name: "Bela Block-Print Three-Piece",
    category: "three-piece",
    subcategory: "cotton",
    price: 3450,
    currency: "BDT",
    shortDescription:
      "Warm ivory pure cotton three-piece suit hand-block-printed with subtle olive and antique gold botanical motifs.",
    description: `Bela is tailored for Dhaka's long summers — cut from high-thread-count breathable cotton and hand-block-printed in small batches using muted olive and antique gold pigments. Because every impression is stamped by hand with carved teak blocks, faint organic variations give each suit quiet character.

Lighter than lined silk sets, Bela is ideal for office days, campus wear, and relaxed daytime lunches. Comes complete with matching straight cotton trousers and an airy 2.5-metre mulmul dupatta.`,
    fabric: "100% combed pure cotton & mulmul dupatta",
    work: "Hand-carved wooden block print",
    origin: "Dhaka, Bangladesh",
    attributes: [
      { label: "Set includes", value: "Stitched kameez, trousers & 2.5 m mulmul dupatta" },
      { label: "Fabric", value: "100% breathable combed cotton" },
      { label: "Kameez length", value: "43 inches" },
      { label: "Occasion", value: "Daily wear, office, summer daytime" },
    ],
    colors: [{ name: "Warm Ivory", hex: "#F7F5F0" }],
    sizes: ["S", "M", "L", "XL"],
    measurements: {
      "S (Chest)": "36 in",
      "M (Chest)": "38 in",
      "L (Chest)": "40 in",
      "XL (Chest)": "42 in",
      "Kameez length": "43 in",
    },
    careInstructions: [
      "Gentle hand wash separately in cold water",
      "Dry inside-out in shade",
      "Medium cotton iron",
    ],
    images: [
      {
        src: "/images/products/bela-cotton-3pc-01.jpg",
        alt: "Meghbunon Bela Block-Print Three-Piece — warm ivory pure cotton kameez with olive and gold block print",
        width: 1200,
        height: 1600,
      },
      {
        src: "/images/home/category-three-piece.jpg",
        alt: "Meghbunon Bela Block-Print Three-Piece — editorial drape in warm ivory",
        width: 1200,
        height: 1600,
      },
    ],
    inStock: true,
    stockCount: 15,
    isNew: true,
    isFeatured: true,
    tags: ["three-piece", "cotton", "block print", "ivory", "summer", "office"],
    publishedAt: "2026-12-27T00:00:00.000Z",
  },
  {
    id: "p-011",
    sku: "MB-3PC-003",
    slug: "aranya-handloom-linen-olive",
    name: "Aranya Handloom Linen Set",
    category: "three-piece",
    subcategory: "linen",
    price: 4850,
    currency: "BDT",
    shortDescription:
      "Deep forest-olive handloom linen-cotton three-piece with crisp pintuck yoke detailing and woven striped dupatta.",
    description: `Aranya blends natural flax linen with soft Bengali cotton for a structured yet airy three-piece that holds its shape from morning meetings to evening coffee. Minimalist pintuck pleats along the bodice and clean side slits keep the silhouette timeless and architectural.

Compared to pure linen, the linen-cotton weave creases far less while remaining cool in humid weather. Paired with relaxed tapered trousers and a handloom striped dupatta finished with hand-knotted tassels.`,
    fabric: "Handloom linen-cotton blend",
    work: "Tailored pintuck yoke, woven striped dupatta",
    origin: "Dhaka, Bangladesh",
    attributes: [
      { label: "Set includes", value: "Stitched kameez, trousers & 2.5 m handloom dupatta" },
      { label: "Fabric", value: "55% Linen, 45% Cotton" },
      { label: "Kameez length", value: "44 inches" },
      { label: "Occasion", value: "Office, smart casual, travel" },
    ],
    colors: [{ name: "Forest Olive", hex: "#3D4A3A" }],
    sizes: ["S", "M", "L", "XL"],
    measurements: {
      "S (Chest)": "36 in",
      "M (Chest)": "38 in",
      "L (Chest)": "40 in",
      "XL (Chest)": "42 in",
      "Kameez length": "44 in",
    },
    careInstructions: [
      "Cold gentle wash with mild liquid detergent",
      "Dry flat or hang in shade",
      "Steam iron while slightly damp",
    ],
    images: [
      {
        src: "/images/products/aranya-linen-3pc-01.jpg",
        alt: "Meghbunon Aranya Handloom Linen Set — deep forest olive linen-cotton three-piece with woven striped dupatta",
        width: 1200,
        height: 1600,
      },
      {
        src: "/images/products/detail-embroidery-3pc.jpg",
        alt: "Meghbunon Aranya Handloom Linen Set — textile weave and handloom finish detail",
        width: 1200,
        height: 1600,
      },
    ],
    inStock: true,
    stockCount: 10,
    isNew: true,
    isFeatured: false,
    tags: ["three-piece", "linen", "olive", "handloom", "office", "minimalist"],
    publishedAt: "2026-12-25T00:00:00.000Z",
  },
  {
    id: "p-012",
    sku: "MB-3PC-004",
    slug: "madhobi-muslin-three-piece-rose",
    name: "Madhobi Silk-Muslin Three-Piece",
    category: "three-piece",
    subcategory: "festive",
    price: 8950,
    comparePrice: 9800,
    currency: "BDT",
    shortDescription:
      "Dusty blush-rose silk-muslin festive three-piece with tonal resham embroidery and scalloped organza dupatta.",
    description: `Madhobi is our signature festive three-piece for daytime weddings, Eid mornings, and intimate celebrations. Woven in luminous silk-muslin and lined with soft cotton voile, the kameez carries delicate tonal resham floral embroidery accented with whisper-fine antique gold threads.

The accompanying 2.5-metre organza dupatta features hand-finished scalloped edges that frame the shoulders gracefully. Available in tailored sizes S to XL with generous inner seam allowance.`,
    fabric: "Silk-muslin with cotton voile lining & organza dupatta",
    work: "Tonal resham & light antique gold embroidery, scalloped dupatta",
    origin: "Dhaka, Bangladesh",
    attributes: [
      { label: "Set includes", value: "Lined kameez, silk-blend trousers & scalloped dupatta" },
      { label: "Kameez length", value: "44 inches" },
      { label: "Dupatta", value: "2.5 m sheer organza with scalloped border" },
      { label: "Occasion", value: "Eid, daytime wedding, engagement" },
    ],
    colors: [{ name: "Dusty Rose", hex: "#C89D9C" }],
    sizes: ["S", "M", "L", "XL"],
    measurements: {
      "S (Chest)": "36 in",
      "M (Chest)": "38 in",
      "L (Chest)": "40 in",
      "XL (Chest)": "42 in",
      "Kameez length": "44 in",
    },
    careInstructions: [
      "Dry clean only",
      "Steam gently on low heat on the reverse side",
    ],
    images: [
      {
        src: "/images/products/madhobi-muslin-3pc-01.jpg",
        alt: "Meghbunon Madhobi Silk-Muslin Three-Piece — dusty rose festive kameez with tonal embroidery and organza dupatta",
        width: 1200,
        height: 1600,
      },
      {
        src: "/images/products/detail-embroidery-3pc.jpg",
        alt: "Meghbunon Madhobi Silk-Muslin Three-Piece — close-up of tonal resham embroidery and sheer dupatta border",
        width: 1200,
        height: 1600,
      },
    ],
    inStock: true,
    stockCount: 6,
    isNew: true,
    isFeatured: true,
    tags: ["three-piece", "muslin", "dusty rose", "festive", "eid", "wedding"],
    publishedAt: "2026-12-26T00:00:00.000Z",
  },
  {
    id: "p-013",
    sku: "MB-3PC-005",
    slug: "taranga-cotton-silk-ivory-teal",
    name: "Taranga Cotton-Silk Three-Piece",
    category: "three-piece",
    subcategory: "festive",
    price: 6250,
    currency: "BDT",
    shortDescription:
      "Warm ivory cotton-silk three-piece accented with sage-teal embroidery and a sheer woven organza dupatta.",
    description: `Taranga pairs crisp warm ivory with restrained sage-teal floral embroidery along the yoke and cuffs. Crafted in a breathable cotton-silk blend, it bridges the gap between daytime simplicity and evening polish — ideal for Eid lunches, family gatherings, and smart formal events.

Includes stitched kameez, straight tailored trousers, and a 2.5-metre sheer organza dupatta.`,
    fabric: "Cotton-silk blend with organza dupatta",
    work: "Sage-teal & champagne gold thread embroidery",
    origin: "Dhaka, Bangladesh",
    attributes: [
      { label: "Set includes", value: "Stitched kameez, trousers & 2.5 m dupatta" },
      { label: "Fabric", value: "Cotton-silk blend" },
      { label: "Kameez length", value: "44 inches" },
      { label: "Occasion", value: "Eid lunch, formal daytime, family dinners" },
    ],
    colors: [
      { name: "Warm Ivory", hex: "#F7F5F0" },
      { name: "Midnight Teal", hex: "#20353A" },
    ],
    sizes: ["S", "M", "L", "XL"],
    measurements: {
      "S (Chest)": "36 in",
      "M (Chest)": "38 in",
      "L (Chest)": "40 in",
      "XL (Chest)": "42 in",
    },
    careInstructions: [
      "Dry clean recommended",
      "Steam iron on low setting",
    ],
    images: [
      {
        src: "/images/home/category-three-piece.jpg",
        alt: "Meghbunon Taranga Cotton-Silk Three-Piece — warm ivory kameez with sage-teal embroidery and organza dupatta",
        width: 1200,
        height: 1600,
      },
      {
        src: "/images/products/detail-embroidery-3pc.jpg",
        alt: "Meghbunon Taranga Cotton-Silk Three-Piece — macro view of embroidery and sheer fabric",
        width: 1200,
        height: 1600,
      },
    ],
    inStock: true,
    stockCount: 8,
    isNew: false,
    isFeatured: false,
    tags: ["three-piece", "ivory", "cotton-silk", "embroidered", "eid"],
    publishedAt: "2026-12-22T00:00:00.000Z",
  },
  {
    id: "p-014",
    sku: "MB-3PC-006",
    slug: "sonali-voile-cotton-ivory",
    name: "Sonali Swiss Voile Three-Piece",
    category: "three-piece",
    subcategory: "cotton",
    price: 3850,
    currency: "BDT",
    shortDescription:
      "Airy Swiss voile cotton three-piece in soft cream with delicate tonal floral motifs and lightweight mulmul dupatta.",
    description: `Made for peak summer humidity in Dhaka and Chattogram, Sonali uses featherlight Swiss voile cotton paired with fine tonal motifs that never feel heavy on the skin. The relaxed straight cut allows effortless airflow while looking neatly tailored.

Includes stitched kameez, cotton trousers, and a 2.5-metre mulmul dupatta.`,
    fabric: "100% Swiss voile cotton",
    work: "Tonal botanical print & minimal neckline stitch",
    origin: "Dhaka, Bangladesh",
    attributes: [
      { label: "Set includes", value: "Stitched kameez, trousers & 2.5 m dupatta" },
      { label: "Fabric", value: "100% Swiss voile cotton" },
      { label: "Occasion", value: "Summer daily wear, office, travel" },
    ],
    colors: [{ name: "Warm Ivory", hex: "#F7F5F0" }],
    sizes: ["S", "M", "L", "XL"],
    careInstructions: [
      "Cold gentle hand wash",
      "Dry in shade",
    ],
    images: [
      {
        src: "/images/products/bela-cotton-3pc-01.jpg",
        alt: "Meghbunon Sonali Swiss Voile Three-Piece — breathable cream cotton kameez with airy mulmul dupatta",
        width: 1200,
        height: 1600,
      },
      {
        src: "/images/products/detail-silk-drape.jpg",
        alt: "Meghbunon Sonali Swiss Voile Three-Piece — soft fabric texture close-up",
        width: 1200,
        height: 1600,
      },
    ],
    inStock: true,
    stockCount: 14,
    isNew: false,
    isFeatured: false,
    tags: ["three-piece", "voile", "cotton", "summer", "daily wear"],
    publishedAt: "2026-12-19T00:00:00.000Z",
  },
  {
    id: "p-015",
    sku: "MB-3PC-007",
    slug: "meghdoot-teal-evening-three-piece",
    name: "Meghdoot Evening Three-Piece",
    category: "three-piece",
    subcategory: "festive",
    price: 7950,
    currency: "BDT",
    shortDescription:
      "Deep midnight teal silk-georgette three-piece with fine gold zari border embroidery for formal evenings.",
    description: `Meghdoot Evening Three-Piece pairs a clean jewel neckline with fine champagne-gold border embroidery along the sleeves and hem. Designed for women who prefer architectural minimalism over heavy embellishment, it transitions effortlessly from formal dinners to Eid nights.

Includes lined stitched kameez, matching trousers, and a 2.5-metre bordered dupatta.`,
    fabric: "Silk-georgette with cotton voile lining",
    work: "Champagne gold border & cuff embroidery",
    origin: "Dhaka, Bangladesh",
    attributes: [
      { label: "Set includes", value: "Lined kameez, trousers & 2.5 m dupatta" },
      { label: "Kameez length", value: "44 inches" },
      { label: "Occasion", value: "Evening dinner, Eid, formal gathering" },
    ],
    colors: [{ name: "Midnight Teal", hex: "#20353A" }],
    sizes: ["S", "M", "L", "XL"],
    careInstructions: [
      "Dry clean only",
      "Steam iron on reverse",
    ],
    images: [
      {
        src: "/images/products/nilambari-3pc-01.jpg",
        alt: "Meghbunon Meghdoot Evening Three-Piece — midnight teal silk-georgette kameez with champagne gold embroidery",
        width: 1200,
        height: 1600,
      },
      {
        src: "/images/products/detail-embroidery-3pc.jpg",
        alt: "Meghbunon Meghdoot Evening Three-Piece — close-up of gold embroidery on teal fabric",
        width: 1200,
        height: 1600,
      },
    ],
    inStock: true,
    stockCount: 5,
    isNew: false,
    isFeatured: false,
    tags: ["three-piece", "midnight teal", "evening", "festive", "eid"],
    publishedAt: "2026-12-16T00:00:00.000Z",
  },
  {
    id: "p-016",
    sku: "MB-3PC-008",
    slug: "rajnigandha-olive-handloom-set",
    name: "Rajnigandha Handloom Three-Piece",
    category: "three-piece",
    subcategory: "linen",
    price: 4250,
    currency: "BDT",
    shortDescription:
      "Earthy forest-olive handloom cotton-linen three-piece with clean minimalist tailoring and textured woven dupatta.",
    description: `Rajnigandha brings earthy calm to everyday dressing. Woven in a soft cotton-linen blend with a subtly textured handloom dupatta, it is tailored for effortless all-day wear at the studio, office, or weekend family visits.`,
    fabric: "Handloom cotton-linen",
    work: "Clean minimal tailoring, woven border dupatta",
    origin: "Dhaka, Bangladesh",
    attributes: [
      { label: "Set includes", value: "Stitched kameez, trousers & 2.5 m dupatta" },
      { label: "Fabric", value: "Handloom cotton-linen" },
      { label: "Occasion", value: "Office, studio, daily wear" },
    ],
    colors: [{ name: "Forest Olive", hex: "#3D4A3A" }],
    sizes: ["S", "M", "L", "XL"],
    careInstructions: [
      "Cold gentle hand wash",
      "Dry in shade and steam iron",
    ],
    images: [
      {
        src: "/images/products/aranya-linen-3pc-01.jpg",
        alt: "Meghbunon Rajnigandha Handloom Three-Piece — earthy forest olive handloom cotton-linen three-piece",
        width: 1200,
        height: 1600,
      },
      {
        src: "/images/products/detail-silk-drape.jpg",
        alt: "Meghbunon Rajnigandha Handloom Three-Piece — handloom weave detail",
        width: 1200,
        height: 1600,
      },
    ],
    inStock: true,
    stockCount: 11,
    isNew: false,
    isFeatured: false,
    tags: ["three-piece", "handloom", "olive", "linen", "everyday"],
    publishedAt: "2026-12-12T00:00:00.000Z",
  },

  /* ===================== NOKSHI KATHA COLLECTION (3) ===================== */
  {
    id: "p-017",
    sku: "MB-NKT-001",
    slug: "padma-heirloom-nokshi-katha",
    name: "Padma Heirloom Nokshi Katha",
    category: "nokshi-katha",
    subcategory: "quilt",
    price: 9800,
    comparePrice: 11200,
    currency: "BDT",
    shortDescription:
      "Full-size hand-stitched Bangladeshi Nokshi Katha quilt in unbleached ivory cotton embroidered with lotus medallions and kalka paisleys.",
    description: `Hand-stitched over six weeks by women artisans in Jessore, Padma Heirloom Nokshi Katha brings centuries of rural Bengali storytelling into a calm, architectural colour palette. Four layers of soft, breathable unbleached cotton are quilted entirely by hand using fine running stitches that give the cloth its signature gentle ripple.

Central padma (lotus) rosettes, kalka paisleys, and rhythmic border bands are worked in midnight teal, deep maroon, and muted champagne-gold cotton threads. Breathable enough for Dhaka's mild winters and air-conditioned rooms, and heirloom-worthy as a wedding gift or bed throw.

Arrives folded inside a reusable unbleached cotton storage wrap.`,
    fabric: "100% layered unbleached handloom cotton",
    work: "Hand-stitched traditional Bengali kantha running stitch",
    origin: "Jessore, Bangladesh",
    attributes: [
      { label: "Dimensions", value: "90 × 100 inches (King / Queen bed)" },
      { label: "Layers", value: "4-ply soft unbleached cotton" },
      { label: "Crafting time", value: "6–8 weeks of hand needlework" },
      { label: "Motifs", value: "Padma lotus, kalka paisley & folk borders" },
      { label: "Occasion", value: "Heirloom bedding, wedding gift, living throw" },
    ],
    colors: [
      { name: "Warm Ivory", hex: "#F7F5F0" },
      { name: "Midnight Teal", hex: "#20353A" },
    ],
    sizes: [],
    measurements: { Length: "100 in (254 cm)", Width: "90 in (228 cm)" },
    careInstructions: [
      "Dry clean recommended for the first wash",
      "Gentle cold hand wash or delicate cycle with mild liquid detergent thereafter",
      "Dry flat in shade; never wring or tumble dry",
    ],
    images: [
      {
        src: "/images/products/padma-nokshi-katha-01.jpg",
        alt: "Meghbunon Padma Heirloom Nokshi Katha — hand-stitched warm ivory cotton quilt with midnight teal and maroon lotus motifs",
        width: 1200,
        height: 1600,
      },
      {
        src: "/images/home/category-nokshi-katha.jpg",
        alt: "Meghbunon Padma Heirloom Nokshi Katha — draped over dark teak chowki and cane stool in sunlit Dhaka room",
        width: 1200,
        height: 1600,
      },
    ],
    inStock: true,
    stockCount: 3,
    isNew: true,
    isFeatured: true,
    tags: ["nokshi katha", "kantha", "quilt", "jessore", "heirloom", "hand-stitched"],
    publishedAt: "2026-12-29T00:00:00.000Z",
  },
  {
    id: "p-018",
    sku: "MB-NKT-002",
    slug: "shital-tussar-nokshi-stole",
    name: "Shital Tussar Nokshi Stole",
    category: "nokshi-katha",
    subcategory: "stole",
    price: 4450,
    currency: "BDT",
    shortDescription:
      "Wearable undyed tussar-cotton Nokshi Katha shawl hand-embroidered with Bengali folk vines, birds, and geometric borders.",
    description: `Shital translates the intimacy of Bangladeshi Nokshi Katha into a featherlight wearable stole for winter mornings, cultural evenings, and travel. Woven in natural undyed tussar-cotton and hand-embroidered by craftswomen in Jamalpur, the stole features delicate folk birds, flowering vines, and clean running-stitch borders in midnight teal, rust terracotta, and antique gold.

Drape it over a plain ivory kurta, a monochrome three-piece, or a cotton sharee for instant Bengali heritage character without heaviness.`,
    fabric: "Handloom tussar-cotton blend",
    work: "Fine Jamalpur hand-stitched kantha embroidery",
    origin: "Jamalpur, Mymensingh, Bangladesh",
    attributes: [
      { label: "Dimensions", value: "2.3 m × 0.95 m (generous shawl drape)" },
      { label: "Fabric", value: "Natural undyed tussar-cotton" },
      { label: "Stitching", value: "100% hand-worked kantha needlework" },
      { label: "Occasion", value: "Winter mornings, evening layering, gifting" },
    ],
    colors: [{ name: "Natural Tussar", hex: "#E8DFCF" }],
    sizes: [],
    measurements: { Length: "2.3 m", Width: "0.95 m" },
    careInstructions: [
      "Dry clean only",
      "Steam iron lightly on the reverse side",
      "Store folded in a breathable cotton wrap",
    ],
    images: [
      {
        src: "/images/products/shital-nokshi-stole-01.jpg",
        alt: "Meghbunon Shital Tussar Nokshi Stole — Bangladeshi woman draping hand-stitched tussar kantha shawl on Dhaka veranda",
        width: 1200,
        height: 1600,
      },
      {
        src: "/images/products/padma-nokshi-katha-01.jpg",
        alt: "Meghbunon Shital Tussar Nokshi Stole — close-up of traditional Bangladeshi kantha embroidery texture",
        width: 1200,
        height: 1600,
      },
    ],
    inStock: true,
    stockCount: 6,
    isNew: true,
    isFeatured: true,
    tags: ["nokshi katha", "stole", "shawl", "tussar", "jamalpur", "winter"],
    publishedAt: "2026-12-29T00:00:00.000Z",
  },
  {
    id: "p-019",
    sku: "MB-NKT-003",
    slug: "mymensingh-folk-nokshi-throw",
    name: "Mymensingh Folk Nokshi Throw",
    category: "nokshi-katha",
    subcategory: "throw",
    price: 6850,
    currency: "BDT",
    shortDescription:
      "Medium-weight layered cotton Nokshi Katha living-room throw quilted with river-wave, floral, and dhanshish rice-stalk motifs.",
    description: `Sized thoughtfully for a reading chair, wooden diwan, or single bed, Mymensingh Folk Nokshi Throw brings tactile warmth to modern Bangladeshi interiors. Three layers of soft cotton are bound together with dense hand-stitched ripples in muted earth tones, midnight teal, and terracotta maroon.

Each throw is signed with subtle artisanal variations unique to the craftswoman who stitched it.`,
    fabric: "100% layered combed cotton",
    work: "Hand-stitched kantha floral & river-wave quilting",
    origin: "Mymensingh, Bangladesh",
    attributes: [
      { label: "Dimensions", value: "60 × 88 inches (Diwan / Sofa throw)" },
      { label: "Layers", value: "3-ply breathable cotton" },
      { label: "Crafting time", value: "4 weeks of hand needlework" },
      { label: "Occasion", value: "Home living, diwan drape, housewarming gift" },
    ],
    colors: [{ name: "Warm Ivory", hex: "#F7F5F0" }],
    sizes: [],
    measurements: { Length: "88 in (224 cm)", Width: "60 in (152 cm)" },
    careInstructions: [
      "Cold gentle hand wash with mild detergent",
      "Dry flat in shade",
    ],
    images: [
      {
        src: "/images/home/category-nokshi-katha.jpg",
        alt: "Meghbunon Mymensingh Folk Nokshi Throw — hand-stitched ivory kantha throw draped on dark teak bench",
        width: 1200,
        height: 1600,
      },
      {
        src: "/images/products/padma-nokshi-katha-01.jpg",
        alt: "Meghbunon Mymensingh Folk Nokshi Throw — folded view showing layered kantha stitching",
        width: 1200,
        height: 1600,
      },
    ],
    inStock: true,
    stockCount: 5,
    isNew: true,
    isFeatured: false,
    tags: ["nokshi katha", "throw", "home", "mymensingh", "cotton", "hand-stitched"],
    publishedAt: "2026-12-28T00:00:00.000Z",
  },

  /* ===================== CHURI COLLECTION (3) ===================== */
  {
    id: "p-020",
    sku: "MB-CHR-001",
    slug: "megh-reshmi-churi-set",
    name: "Megh Reshmi Churi Set",
    category: "churi",
    subcategory: "reshmi",
    price: 850,
    currency: "BDT",
    shortDescription:
      "28-piece curated set of matte velvet-finish Bangladeshi Reshmi glass churi in midnight teal and warm ivory with antique brass kankon.",
    description: `Curated specifically to pair with Meghbunon's midnight teal Jamdani sharees and ivory three-piece sets, Megh Reshmi Churi Set balances soft matte-finish glass bangles with four delicately textured antique champagne-gold brass kankon spacers.

Unlike glossy plastic bangles, authentic matte Reshmi glass churi absorbs daylight softly and carries the unmistakable gentle chime of traditional Bengali glasswork. Packed in a cushioned cotton-lined gift box for safe delivery anywhere in Bangladesh.`,
    fabric: "Matte velvet-finish glass & antique-toned brass",
    work: "Curated 28-piece stack (24 Reshmi glass + 4 brass kankon)",
    origin: "Old Dhaka, Bangladesh",
    attributes: [
      { label: "Set contents", value: "24 matte Reshmi churi + 4 brass kankon" },
      { label: "Finish", value: "Soft matte velvet glass & brushed brass" },
      { label: "Sizes", value: "2.4 (S), 2.6 (M), 2.8 (L)" },
      { label: "Packaging", value: "Cushioned keepsake box" },
      { label: "Pairing", value: "Midnight teal Jamdani & ivory three-piece" },
    ],
    colors: [
      { name: "Midnight Teal", hex: "#20353A" },
      { name: "Warm Ivory", hex: "#F7F5F0" },
    ],
    sizes: ["2.4", "2.6", "2.8"],
    measurements: {
      "2.4 (Small)": "57 mm inner diameter",
      "2.6 (Medium)": "60 mm inner diameter",
      "2.8 (Large)": "63 mm inner diameter",
    },
    careInstructions: [
      "Store flat in the cushioned keepsake box away from moisture",
      "Avoid direct perfume spray on the antique brass kankon spacers",
      "Wipe gently with a dry soft cotton cloth after wear",
    ],
    images: [
      {
        src: "/images/products/megh-reshmi-churi-01.jpg",
        alt: "Meghbunon Megh Reshmi Churi Set — matte midnight teal and ivory glass bangles with antique brass kankon on jamdani cloth",
        width: 1200,
        height: 1600,
      },
      {
        src: "/images/home/category-churi.jpg",
        alt: "Meghbunon Megh Reshmi Churi Set — traditional Bangladeshi bangle curation",
        width: 1200,
        height: 1600,
      },
    ],
    inStock: true,
    stockCount: 24,
    isNew: true,
    isFeatured: true,
    tags: ["churi", "reshmi churi", "bangles", "midnight teal", "brass", "eid"],
    publishedAt: "2026-12-29T00:00:00.000Z",
  },
  {
    id: "p-021",
    sku: "MB-CHR-002",
    slug: "boishakh-kacher-churi-set",
    name: "Boishakh Kacher Churi Set",
    category: "churi",
    subcategory: "kacher",
    price: 1150,
    comparePrice: 1350,
    currency: "BDT",
    shortDescription:
      "32-piece festive translucent Bangladeshi Kacher Churi in deep maroon, gold, and emerald paired with pearl-beaded and engraved brass kankon.",
    description: `Inspired by Pohela Boishakh mornings, Eid family gatherings, and Holud evenings in Dhaka, Boishakh Kacher Churi Set brings together gleaming translucent glass bangles in deep maroon, champagne gold, and emerald teal alongside engraved antique brass and delicate pearl-beaded kankon.

Wear the full stack across both wrists for festive sharees, or split into lighter monochrome pairs for everyday cotton three-pieces.`,
    fabric: "Translucent kiln-fired glass, antique brass & faux pearl",
    work: "32-piece festive stack (24 glass churi + 8 kankon spacers)",
    origin: "Old Dhaka, Bangladesh",
    attributes: [
      { label: "Set contents", value: "24 Kacher churi + 4 brass + 4 pearl kankon" },
      { label: "Finish", value: "Translucent luminous glass" },
      { label: "Sizes", value: "2.4 (S), 2.6 (M), 2.8 (L)" },
      { label: "Occasion", value: "Pohela Boishakh, Eid, wedding, Holud" },
    ],
    colors: [
      { name: "Deep Maroon", hex: "#6B1F2A" },
      { name: "Champagne Gold", hex: "#C1A67E" },
    ],
    sizes: ["2.4", "2.6", "2.8"],
    measurements: {
      "2.4 (Small)": "57 mm inner diameter",
      "2.6 (Medium)": "60 mm inner diameter",
      "2.8 (Large)": "63 mm inner diameter",
    },
    careInstructions: [
      "Keep dry and store inside the padded Meghbunon box",
      "Avoid knocking glass bangles against hard stone surfaces",
    ],
    images: [
      {
        src: "/images/products/boishakh-kacher-churi-01.jpg",
        alt: "Meghbunon Boishakh Kacher Churi Set — maroon, gold, and emerald glass bangles with brass and pearl kankon on a cane tray",
        width: 1200,
        height: 1600,
      },
      {
        src: "/images/products/megh-reshmi-churi-01.jpg",
        alt: "Meghbunon Boishakh Kacher Churi Set — close-up of Bangladeshi glass churi craftsmanship",
        width: 1200,
        height: 1600,
      },
    ],
    inStock: true,
    stockCount: 18,
    isNew: true,
    isFeatured: true,
    tags: ["churi", "kacher churi", "pohela boishakh", "maroon", "glass bangles", "festive"],
    publishedAt: "2026-12-29T00:00:00.000Z",
  },
  {
    id: "p-022",
    sku: "MB-CHR-003",
    slug: "sonargaon-brass-churi-set",
    name: "Sonargaon Brass & Glass Churi",
    category: "churi",
    subcategory: "brass",
    price: 1350,
    currency: "BDT",
    shortDescription:
      "Heritage pairing of hand-engraved Old Dhaka antique brass kankon with matte midnight teal and ivory Bangladeshi glass churi.",
    description: `Designed for quiet-luxury minimalists who prefer refined metallic texture over bright shine, Sonargaon Brass & Glass Churi pairs six intricately engraved antique brass bangles with twenty-four slender matte glass churi. Light enough for all-day wear with Tangail cotton sharees or handloom linen three-pieces.`,
    fabric: "Hand-engraved antique brass & matte glass",
    work: "30-piece heritage set (24 glass churi + 6 engraved brass kankon)",
    origin: "Old Dhaka, Bangladesh",
    attributes: [
      { label: "Set contents", value: "24 matte glass churi + 6 engraved brass kankon" },
      { label: "Sizes", value: "2.4 (S), 2.6 (M), 2.8 (L)" },
      { label: "Occasion", value: "Everyday heritage, dinner, gifting" },
    ],
    colors: [
      { name: "Champagne Gold", hex: "#C1A67E" },
      { name: "Midnight Teal", hex: "#20353A" },
    ],
    sizes: ["2.4", "2.6", "2.8"],
    careInstructions: [
      "Store in a dry zip pouch or the provided cotton-lined box",
      "Avoid water and perfume contact on engraved brass",
    ],
    images: [
      {
        src: "/images/products/megh-reshmi-churi-01.jpg",
        alt: "Meghbunon Sonargaon Brass & Glass Churi — antique brass kankon paired with matte teal and ivory glass bangles",
        width: 1200,
        height: 1600,
      },
      {
        src: "/images/products/boishakh-kacher-churi-01.jpg",
        alt: "Meghbunon Sonargaon Brass & Glass Churi — heritage bangle assortment on cane tray",
        width: 1200,
        height: 1600,
      },
    ],
    inStock: true,
    stockCount: 15,
    isNew: true,
    isFeatured: false,
    tags: ["churi", "brass", "kankon", "heritage", "bangladesh", "gifting"],
    publishedAt: "2026-12-28T00:00:00.000Z",
  },
];

export function getAllProducts(): Product[] {
  return products;
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getFeaturedProducts(limit = 4): Product[] {
  return products.filter((p) => p.isFeatured && p.inStock).slice(0, limit);
}

export function getNewArrivals(limit = 4): Product[] {
  return [...products]
    .sort(
      (a, b) =>
        new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    )
    .slice(0, limit);
}

export function getRelatedProducts(slug: string, limit = 4): Product[] {
  const current = getProductBySlug(slug);
  if (!current) return products.slice(0, limit);
  const sameCategory = products.filter(
    (p) => p.slug !== slug && p.category === current.category
  );
  const scored = sameCategory.sort((a, b) => {
    const aOverlap = a.tags.filter((t) => current.tags.includes(t)).length;
    const bOverlap = b.tags.filter((t) => current.tags.includes(t)).length;
    return bOverlap - aOverlap;
  });
  return scored.slice(0, limit);
}
