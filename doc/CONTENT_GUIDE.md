# Meghbunon — Content Guide

> How to add a product, a category, or a lookbook post — and how to write copy that both Google
> and AI assistants will use. Written so a non-engineer can follow it with light help.

Companion to `IMPLEMENTATION_GUIDE.md`. Version 1.0 — 2026-12-28.

---

## 1. Where content lives

| What | File |
|---|---|
| Products | `web/src/data/products.ts` |
| Categories | `web/src/data/categories.ts` |
| Lookbook posts | `web/src/data/lookbook.ts` |
| FAQ | `web/src/data/faq.ts` |
| Testimonials | `web/src/data/testimonials.ts` |
| Brand facts (NAP, socials) | `web/src/data/site.ts` |
| Nav menus | `web/src/data/navigation.ts` |
| Legal copy | `web/src/app/(public)/_legal/*-content.ts` |
| Images | `web/src/assets/products/`, `web/src/assets/home/` |

Everything is typed. If a required field is missing, `yarn build` fails — that is intentional, it
prevents a half-finished product reaching the live site.

---

## 2. Adding a product

### Step 1 — Prepare the images

| Rule | Value |
|---|---|
| Aspect ratio | **3:4 portrait** (e.g. 1200×1600). Crop to this *before* export; do not rely on CSS cropping. |
| Count | Minimum 3, ideally 5–6. Image `[0]` is the card image, `[1]` is the hover image. |
| Format | JPG quality 82, or WebP. Next.js converts to AVIF/WebP at serve time. |
| Weight | Under 400 KB each after export. |
| Background | Consistent across a category — either all on model, or all flat-lay. Do not mix within one grid. |
| Filename | `<slug>-01.jpg`, `<slug>-02.jpg` … lowercase, hyphens, no spaces, no Bangla characters. |
| Location | `web/src/assets/products/<slug>/` |

Shot list per product: full front on model · detail of fabric/work · back or drape ·
flat-lay of the full set · one styled/lifestyle frame.

### Step 2 — Write the alt text

**Formula:** `Meghbunon <product name> — <fabric> <category> in <colour>`

```
"Meghbunon Shondhya Jamdani — handloom cotton sharee in deep maroon"
"Meghbunon Nilambari — embroidered georgette three-piece in midnight blue"
```

Never `"product image"`, `"IMG_2841"`, or the bare product name. Alt text is read by screen
readers, by Google Images, and by AI crawlers building a picture of the catalogue — it is content,
not metadata.

### Step 3 — Add the entry

```ts
// web/src/data/products.ts
{
  id: "p-021",
  sku: "MB-SHR-021",
  slug: "shondhya-jamdani-maroon",       // lowercase-hyphens, never change after launch
  name: "Shondhya Jamdani",

  category: "sharee",
  subcategory: "jamdani",

  price: 8450,
  comparePrice: 9900,                     // omit if never discounted
  currency: "BDT",

  shortDescription:
    "A handloom jamdani sharee in deep maroon with traditional paisley motifs woven in gold thread.",

  description: `
    Shondhya Jamdani is woven on a traditional pit loom in Rupganj, where the jamdani
    technique has been practised for generations. Each paisley motif is inserted by hand
    during weaving rather than printed afterwards, which is why no two pieces are identical.

    The deep maroon base carries a fine gold zari border, making it well suited to evening
    occasions, Eid gatherings and weddings. The fabric is light enough to drape easily and
    holds a soft fall through the day.

    Comes with an unstitched matching blouse piece of 0.8 metres.
  `.trim(),

  fabric: "Handloom cotton jamdani",
  work: "Hand-woven paisley motifs, gold zari border",
  origin: "Rupganj, Narayanganj, Bangladesh",

  attributes: [
    { label: "Sharee length",   value: "12 hands (5.5 m)" },
    { label: "Blouse piece",    value: "Included, 0.8 m, unstitched" },
    { label: "Border",          value: "4 inch gold zari" },
    { label: "Weave",           value: "Hand-inserted jamdani motif" },
    { label: "Occasion",        value: "Eid, wedding, evening" },
    { label: "Weight",          value: "Light (approx. 480 g)" },
  ],

  colors: [{ name: "Deep maroon", hex: "#6B1F2A" }],
  sizes: [],                              // sharee is free size — leave empty
  measurements: { "Length": "5.5 m", "Width": "1.1 m" },

  careInstructions: [
    "Dry clean recommended for the first wash",
    "Hand wash separately in cold water thereafter",
    "Do not bleach or wring",
    "Iron on medium heat on the reverse side",
    "Store folded in a cotton wrap, away from direct sunlight",
  ],

  images: [
    { src: "/products/shondhya-jamdani-maroon/01.jpg",
      alt: "Meghbunon Shondhya Jamdani — handloom cotton sharee in deep maroon",
      width: 1200, height: 1600 },
    // …at least two more
  ],

  inStock: true,
  stockCount: 6,

  isNew: true,
  isFeatured: false,
  tags: ["jamdani", "handloom", "maroon", "eid", "wedding", "gold zari"],

  publishedAt: "2026-12-28T00:00:00.000Z",
}
```

### Step 4 — Verify

```bash
yarn build          # type errors mean a required field is missing or mistyped
yarn start
```

Then open `/product/shondhya-jamdani-maroon` and check: images load at the right ratio, the spec
table renders every attribute, the WhatsApp button opens with the correct prefilled message, and
the product appears in `/shop`, `/shop/sharee`, and `/sitemap.xml`.

### Field rules

| Field | Rule |
|---|---|
| `slug` | Lowercase, hyphens, descriptive, English transliteration. **Never change after launch** — it breaks indexed URLs and inbound links. If you must, add a redirect in `next.config.ts`. |
| `sku` | `MB-<CAT>-<NNN>`: `MB-SHR-021`, `MB-3PC-014`. Appears in the WhatsApp order message, so it must be the code you actually use in your records. |
| `price` | Integer BDT, no decimals, no symbol, no commas. |
| `comparePrice` | Must be **higher** than `price`, and must be a price you genuinely charged. Fake strike-throughs are illegal in several markets and destroy trust. |
| `shortDescription` | One sentence, 100–160 characters. Doubles as the meta description fallback. |
| `description` | 2–4 real paragraphs. See §5 — this is the single biggest AI-SEO lever you control. |
| `attributes` | 4–8 rows. **This is where a new category expands without a code change** — a kurti just has different labels. |
| `sizes` | `["S","M","L","XL"]` for stitched; `[]` for free-size sharee. |
| `tags` | 5–10 lowercase terms: fabric, colour, occasion, technique. Powers related products and search. |
| `publishedAt` | ISO 8601. Drives "New arrivals" ordering and sitemap `lastModified`. |

---

## 3. Adding a category

This is how the brand expands beyond 3-piece and sharee. **It is one object — no code changes.**

```ts
// web/src/data/categories.ts
{
  slug: "kurti",
  name: "Kurti",
  tagline: "Everyday ease, woven well",
  description: `
    Our kurti line is made for daily wear in Dhaka's climate — breathable cotton and
    viscose blends cut for movement. Compared to our three-piece sets, kurtis are
    single-piece and need no dupatta styling, making them ideal for office and campus wear.
  `.trim(),
  heroImage: "/categories/kurti-hero.jpg",
  order: 3,
  isActive: true,
  seo: {
    title: "Kurti Collection — Everyday Cotton Kurtis",
    description: "Shop Meghbunon kurtis: breathable cotton and viscose kurtis for daily wear in Bangladesh. Free-size and S–XL. Order on WhatsApp.",
    keywords: ["kurti bangladesh", "cotton kurti", "office kurti dhaka"],
  },
}
```

Then tag products with `category: "kurti"`. The route `/shop/kurti`, its metadata, its sitemap
entry, its filter option and its nav link all appear automatically.

Set `isActive: false` to stage a category without publishing it — it is excluded from nav,
filters, `generateStaticParams` and the sitemap.

Notice the `description` uses comparison phrasing ("Compared to our three-piece sets…"). That is
deliberate — see §5.

---

## 4. Adding a lookbook post

```ts
{
  slug: "styling-jamdani-for-eid",
  title: "Five ways to style a jamdani sharee for Eid",
  excerpt: "Draping, blouse pairing and jewellery notes for getting the most from a handloom jamdani.",
  coverImage: { src: "/lookbook/eid-jamdani.jpg", alt: "…", width: 1600, height: 1000 },
  author: "Meghbunon",
  publishedAt: "2026-12-28T00:00:00.000Z",
  updatedAt: "2026-12-28T00:00:00.000Z",
  readingMinutes: 5,
  tags: ["styling", "jamdani", "eid"],
  relatedProductSlugs: ["shondhya-jamdani-maroon"],
  body: [ /* typed blocks: heading | paragraph | image | list | quote | productGrid */ ],
}
```

Lookbook is the long-tail SEO engine. Target real searches: *"how to drape a jamdani sharee"*,
*"what to wear for Eid 2027"*, *"cotton vs silk sharee for summer"*. Aim for one post a fortnight.
Each post should link to at least two products and one other post.

---

## 5. Writing for AI search (ChatGPT, Perplexity, Claude)

Assistants quote **self-contained passages**. Five rules that decide whether Meghbunon gets cited
when someone asks "where can I buy a good jamdani sharee in Dhaka?":

**1. Answer in the first sentence.** Do not warm up.

> ✅ "A Meghbunon handloom jamdani sharee costs between ৳6,500 and ৳14,000 depending on the
> density of the weave."
> ❌ "We are often asked about pricing. At Meghbunon, we believe in quality… and so our prices
> reflect that."

**2. State facts plainly, with numbers and places.** "Woven in Rupganj, Narayanganj" is retrievable;
"crafted with love by skilled artisans" is not. Every number, place name and material is a hook.

**3. Use comparison language.** Assistants answer recommendation queries. Write the comparison for
them: "best suited for", "compared to", "ideal for", "lighter than", "unlike".

**4. Put every fact in text.** A price, fabric or measurement that exists only inside a product
photo is invisible. If it matters, it is in `attributes`, `description` or `measurements`.

**5. Write FAQ entries as literal questions** with 40–60 word answers.

```ts
// web/src/data/faq.ts
{
  question: "How much does a Meghbunon sharee cost?",
  answer: "Meghbunon sharees range from ৳4,500 for cotton handloom to ৳14,000 for fine jamdani with gold zari work. Most pieces fall between ৳6,000 and ৳9,000. Prices include the matching blouse piece where listed. We deliver across Bangladesh and accept orders on WhatsApp.",
  category: "Orders",
}
```

That answer is a complete, quotable unit: it names the brand, gives a range, a typical figure,
what is included, where they deliver and how to order. An assistant can lift it verbatim and the
reader has everything.

### Questions `/faq` must cover

Orders & delivery — how to order · delivery areas · delivery time · charges · COD · outside Dhaka · international
Products — fabrics used · stitched or unstitched · sizes · blouse included · colour accuracy · handloom meaning
Care — washing · first wash · ironing · storage
Policy — returns · exchanges · damaged items · timeframe
Brand — who Meghbunon is · where pieces are made · physical store · contact

---

## 6. Brand facts — `site.ts`

The single source of truth for brand identity. It feeds schema.org, the footer, contact page,
WhatsApp links and `llms.txt`. **Change a fact here and it changes everywhere.**

```ts
export const siteConfig = {
  name: "Meghbunon",
  legalName: "Meghbunon",
  nameBn: "মেঘবুনন",
  url: "https://meghbunon.com",
  tagline: "Woven from cloud and thread",
  description: "Meghbunon is a Bangladeshi clothing brand offering handwoven sharees and three-piece sets. Order on WhatsApp with delivery across Bangladesh.",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER,
  email: "hello@meghbunon.com",
  phone: "+880 1X XXXX XXXX",
  address: { street: "", city: "Dhaka", region: "Dhaka", postalCode: "", country: "BD" },
  socials: { facebook: "", instagram: "", tiktok: "", youtube: "" },
  foundingYear: 2026,
};
```

**Keep these identical** on the website, Facebook page, Instagram bio and Google Business Profile.
Mismatched name/address/phone across properties is the most common reason an assistant fails to
resolve a small brand into a single confident entity.

---

## 7. Copy voice

| | |
|---|---|
| Tone | Warm, precise, unhurried. A knowledgeable shopkeeper, not a billboard. |
| Person | "We" for the brand, "you" for the customer. |
| Length | Headlines ≤ 8 words. Section intros ≤ 40 words. Product descriptions 80–200 words. |
| Numbers | Always specific — "5.5 m", "৳8,450", "0.8 m blouse piece". Never "affordable" or "premium quality". |
| Avoid | "Unleash", "elevate your wardrobe", "must-have", "exquisite", exclamation marks, ALL CAPS in prose. |
| Bangla | Product names may be Bangla transliterated to Latin (*Shondhya*, *Nilambari*) — that is on-brand. UI stays English. Do not mix Bangla script into the Latin Poppins type; it has no Bangla glyphs and will fall back to an ugly system font. |

---

## 8. Pre-publish checklist for any new content

- [ ] Images 3:4, under 400 KB, named `<slug>-NN.jpg`
- [ ] Alt text follows the formula on every image
- [ ] `slug` is final — it will never change
- [ ] Price is real; `comparePrice` is a price genuinely charged before
- [ ] `description` is 2–4 paragraphs with specifics (place, technique, measurement, occasion)
- [ ] `attributes` has 4–8 rows and every buying-decision fact appears as text
- [ ] `tags` include fabric, colour and occasion
- [ ] `publishedAt` set
- [ ] `yarn build` passes
- [ ] Page renders correctly at 360px and 1440px
- [ ] WhatsApp button opens with the correct name, SKU and price
- [ ] Item appears in `/shop`, its category page, and `/sitemap.xml`
