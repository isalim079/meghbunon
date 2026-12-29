export const siteConfig = {
  name: "Meghbunon",
  legalName: "Meghbunon",
  nameBn: "মেঘবুনন",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://meghbunon.com",
  tagline: "Woven from cloud and thread",
  description:
    "Meghbunon is a Bangladeshi clothing brand offering handwoven sharees and three-piece sets. Order on WhatsApp with delivery across Bangladesh.",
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
  priceRange: "৳3,450 – ৳13,800",
  address: {
    street: "House 14, Road 7, Dhanmondi",
    city: "Dhaka",
    region: "Dhaka",
    postalCode: "1205",
    country: "BD",
    display: "Dhanmondi, Dhaka 1205, Bangladesh",
  },
  delivery: {
    dhaka: "2–3 business days inside Dhaka (৳80)",
    outsideDhaka: "3–5 business days across Bangladesh (৳150)",
    freeThreshold: 8000,
  },
  socials: {
    facebook: "https://www.facebook.com/meghbunon",
    instagram: "https://www.instagram.com/meghbunon",
    tiktok: "https://www.tiktok.com/@meghbunon",
    youtube: "https://www.youtube.com/@meghbunon",
  },
  foundingYear: 2026,
} as const;
