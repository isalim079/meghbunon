export const siteConfig = {
  name: "Meghbunon",
  legalName: "Meghbunon",
  nameBn: "মেঘবুনন",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://meghbunon.com",
  tagline: "Woven from cloud and thread",
  description:
    "Meghbunon is a Bangladeshi heritage clothing and craft house offering handwoven Jamdani sharees, tailored three-piece sets, hand-stitched Nokshi Katha, and artisanal Churi. Order on WhatsApp with delivery across Bangladesh.",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "8801517804568",
  whatsappSecondary:
    process.env.NEXT_PUBLIC_WHATSAPP_SECONDARY || "8801997725108",
  whatsappNumbers: [
    { label: "+880 1517-804568", raw: "8801517804568" },
    { label: "+880 1997-725108", raw: "8801997725108" },
  ],
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@meghbunon.com",
  phone: "+880 1517-804568",
  phoneSecondary: "+880 1997-725108",
  hours: "Saturday – Thursday, 10:00 AM – 8:00 PM BST",
  priceRange: "৳850 – ৳13,800",
  operationMode: "online-only" as "online-only" | "hybrid",
  address: {
    street: "Kalampur, Dhamrai",
    city: "Dhamrai",
    region: "Dhaka",
    postalCode: "1350",
    country: "BD",
    display: "Kalampur, Dhamrai, Dhaka, Bangladesh",
    displayBn: "কালামপুর, ধামরাই, ঢাকা, বাংলাদেশ",
  },
  physicalShop: {
    enabled: false,
    label: "Meghbunon Showroom",
    street: "",
    hours: "",
    mapsUrl: "",
    pickupAvailable: false,
  },
  delivery: {
    dhaka: "2–3 business days inside Dhaka (৳80)",
    outsideDhaka: "3–5 business days across Bangladesh (৳150)",
    freeThreshold: 8000,
    courierOnlyNote: "Online ordering via WhatsApp with nationwide courier delivery. In-person visits and pickup are currently unavailable.",
  },
  socials: {
    facebook:
      process.env.NEXT_PUBLIC_FACEBOOK_URL ||
      "https://www.facebook.com/meghbunon079",
    instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL || "",
    tiktok: process.env.NEXT_PUBLIC_TIKTOK_URL || "",
    youtube: process.env.NEXT_PUBLIC_YOUTUBE_URL || "",
  },
  foundingYear: 2026,
} as const;
