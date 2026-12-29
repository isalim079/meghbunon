# Meghbunon (মেঘবুনন)

**Woven from cloud and thread** — A modern Bangladeshi heritage fashion & craft storefront built with Next.js 16, React 19, TypeScript, Tailwind CSS v4, and GSAP.

Meghbunon showcases handloom **Dhakai Jamdani & Muslin Sharees**, tailored **Bangladeshi Three-Piece** sets, hand-stitched **Jessore & Jamalpur Nokshi Katha**, and curated **Old Dhaka Reshmi & Kacher Churi** — with direct WhatsApp ordering and nationwide delivery across all 64 districts of Bangladesh.

---

## Key Features

- **Four Bangladeshi Heritage Collections**
  - **Sharee** — Rupganj handloom Jamdani, Sonargaon sheer Muslin, Pathrail Tangail Taant cotton, and Rajshahi Mulberry Silk.
  - **Three-Piece** — Breathable stitched cotton, handloom linen, embroidered georgette, and festive silk-muslin sets (sizes S–XL).
  - **Nokshi Katha** — Hand-stitched heirloom quilts, diwan throws, and wearable tussar kantha stoles from Jessore, Jamalpur, and Mymensingh.
  - **Churi** — Matte velvet-finish Reshmi glass bangles, translucent Pohela Boishakh Kacher Churi, and antique brass *kankon* sets.
- **Direct WhatsApp Commerce** — Pre-filled WhatsApp order links per product (including SKU, name, size, color, and price in BDT `৳`).
- **Editorial Motion & Parallax** — Restrained, luxury-paced GSAP ScrollTrigger reveals, image clip reveals, marquee highlights, and living mosaic galleries (fully respecting `prefers-reduced-motion`).
- **Catalog Filtering & Wishlist** — Category pages (`/shop/[category]`), search overlay, faceted filters, and persistent Redux Toolkit wishlist state.
- **SEO & AI-Search Ready** — Structured `schema.org` JSON-LD (`ClothingStore`, `Product`, `FAQPage`, `BreadcrumbList`), dynamic `sitemap.xml`, `robots.txt`, and native `/llms.txt` + `/llms-full.txt` endpoints.
- **Strict Design System** — Built around Meghbunon's brand palette (Midnight Teal, Champagne Gold, Warm Ivory, Pure White) with sharp 2px geometry and responsive mobile-first layouts.

---

## Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | [Next.js 16.5](https://nextjs.org/) (App Router, Turbopack) |
| **UI Library** | [React 19](https://react.dev/) & [TypeScript 5](https://www.typescriptlang.org/) |
| **Styling** | [Tailwind CSS v4](https://tailwindcss.com/) (`@tailwindcss/turbopack`), `class-variance-authority`, `clsx`, `tailwind-merge` |
| **Animation** | [GSAP 3](https://gsap.com/) + `@gsap/react` |
| **State & Data** | [Redux Toolkit](https://redux-toolkit.js.org/) (`react-redux`) + Next.js Route Handlers (`/api/*`) |
| **UI Primitives** | [Radix UI](https://www.radix-ui.com/) (Accordion, Dialog, Slot), [Embla Carousel](https://www.embla-carousel.com/), [Lucide React](https://lucide.dev/) |
| **Forms & Validation** | [React Hook Form](https://react-hook-form.com/) + [Zod v4](https://zod.dev/) |
| **Typography** | `Poppins` via `next/font/google` |
| **Package Manager** | Yarn (`yarn@1.22.22`) |

---

## Folder Structure

```text
meghbunon/
├── README.md                          # Project overview & developer guide
├── doc/                               # Architecture, design & content documentation
│   ├── DESIGN_SYSTEM.md               # Color tokens, typography scale, spacing & UI specs
│   ├── CONTENT_GUIDE.md               # How to add products, categories, lookbook posts & copy
│   ├── IMPLEMENTATION_GUIDE.md        # Engineering architecture & animation standards
│   └── SEO_CHECKLIST.md               # Technical SEO & AI-crawler checklist
├── meghbunon_full_logo_kit_final/     # Master brand SVGs, favicons, social & packaging kit
└── web/                               # Next.js 16 storefront application
    ├── package.json
    ├── next.config.ts
    ├── tsconfig.json
    ├── public/
    │   ├── brand/                     # Logo wordmarks & icons
    │   └── images/
    │       ├── home/                  # Hero, category split, brand story & craft visuals
    │       ├── products/              # 3:4 portrait product & craft detail photography
    │       ├── lookbook/              # Editorial lookbook story imagery
    │       └── gallery/               # Artisan & mosaic gallery photography
    └── src/
        ├── app/
        │   ├── globals.css            # Brand CSS variables, @theme tokens & typography utilities
        │   ├── layout.tsx             # Root layout, Poppins font, providers
        │   ├── robots.ts              # Dynamic robots.txt
        │   ├── sitemap.ts             # Dynamic sitemap.xml
        │   ├── llms.txt/              # Concise brand & catalog summary for AI assistants
        │   ├── llms-full.txt/         # Full product & FAQ index for AI assistants
        │   ├── api/                   # REST endpoints (products, categories, lookbook, enquiry)
        │   └── (public)/
        │       ├── (home)/            # Homepage & modular sections
        │       │   ├── page.tsx
        │       │   └── _sections/     # Hero, CategorySplit, NewArrivals, NokshiKathaShowcase,
        │       │                      # ThreePieceAndChuriShowcase, BrandStory, FeaturedSharee,
        │       │                      # Craftsmanship, ParallaxCraft, LookbookTeaser, etc.
        │       ├── shop/              # Full catalog & dynamic /shop/[category] pages
        │       ├── product/[slug]/    # Product detail page (gallery, specs, WhatsApp order)
        │       ├── lookbook/          # Editorial lookbook & article pages
        │       ├── wishlist/          # Saved wishlist view
        │       ├── about/             # Brand heritage & artisan partnerships
        │       ├── contact/           # Contact details & enquiry form
        │       ├── faq/               # Searchable FAQ accordion
        │       └── (legal pages)/     # Shipping, Returns, Privacy Policy, Terms
        ├── components/
        │   ├── layout/                # Navbar, MobileNav, Footer, SearchOverlay, Preloader
        │   ├── motion/                # Reveal, ImageClipReveal, Marquee
        │   ├── product/               # ProductCard, WhatsAppOrderButton, WishlistButton
        │   ├── providers/             # ReduxProvider, GsapProvider
        │   ├── seo/                   # JsonLd structured data renderer
        │   └── ui/                    # Button, Container, Section, Eyebrow, Input, Badge, etc.
        ├── data/                      # Typed static catalog & brand source of truth
        │   ├── categories.ts          # Active collections (Sharee, Three-Piece, Nokshi Katha, Churi)
        │   ├── products.ts            # Full product catalog with attributes, sizes & BDT pricing
        │   ├── gallery.ts             # Mosaic & lookbook gallery pool
        │   ├── lookbook.ts            # Editorial stories
        │   ├── navigation.ts          # Header & footer links
        │   ├── faq.ts                 # Frequently asked questions
        │   ├── testimonials.ts        # Customer reviews
        │   └── site.ts                # Brand identity, WhatsApp numbers, delivery info
        ├── lib/                       # Helpers (formatBDT, filters, seo, jsonld, whatsapp, validation)
        ├── store/                     # Redux Toolkit store, slices (wishlist, ui, auth) & RTK Query
        └── types/                     # TypeScript interfaces (Product, Category, Lookbook, API)
```

---

## Design System at a Glance

Full specification lives in [`doc/DESIGN_SYSTEM.md`](doc/DESIGN_SYSTEM.md).

| Token | Hex | Role |
|---|---|---|
| Midnight Teal (`--teal`) | `#20353A` | Primary brand color — headings, primary buttons, footer |
| Champagne Gold (`--gold`) | `#C1A67E` | Subtle accent — hairlines, eyebrows, dark-surface highlights |
| Warm Ivory (`--ivory`) | `#F7F5F0` | Alternating editorial section background |
| Pure White (`--white`) | `#FFFFFF` | Default page canvas |

- **Corners:** Sharp `2px` (`--radius`) across cards, buttons, and frames.
- **Imagery:** `16:9` hero (`1600×900`) and `3:4` portrait product cards (`1200×1600`), compressed under `400 KB` JPG.

---

## Getting Started

### Prerequisites

- **Node.js** `20+`
- **Yarn** `1.22.x` (`corepack enable` recommended)

### 1. Install dependencies

```bash
cd web
yarn install
```

### 2. Configure environment variables (optional)

Create `web/.env.local` if you want to override defaults from `src/data/site.ts`:

```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_WHATSAPP_NUMBER=8801517804568
NEXT_PUBLIC_WHATSAPP_SECONDARY=8801997725108
NEXT_PUBLIC_CONTACT_EMAIL=hello@meghbunon.com
```

### 3. Run the development server

```bash
cd web
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts (`web/`)

| Command | Description |
|---|---|
| `yarn dev` | Start Next.js development server |
| `yarn build` | Type-check and build production bundle |
| `yarn start` | Start production server |
| `yarn lint` | Run ESLint across `web/src` |

---

## Adding Products or Categories

All catalog data is strictly typed in `web/src/data/`:

1. **Add a Category:** Append a new entry in `web/src/data/categories.ts` — routes (`/shop/<slug>`), filters, metadata, and `sitemap.xml` update automatically.
2. **Add a Product:** Prepare `3:4` portrait images (`1200×1600`, `<400 KB`) in `web/public/images/products/` and add the typed object to `web/src/data/products.ts`.
3. See [`doc/CONTENT_GUIDE.md`](doc/CONTENT_GUIDE.md) for the full editorial checklist, alt-text formula, and AI-SEO writing guide.

---

## License

Private repository — © 2026 Meghbunon. All rights reserved.
