# Meghbunon.com — Implementation Guide

> **Read this first.** It is the master document. `DESIGN_SYSTEM.md` holds the visual spec,
> `CONTENT_GUIDE.md` explains how to add products/content, `SEO_CHECKLIST.md` is the pre-launch gate.
> Anything that contradicts these four documents is wrong; fix the code, not the doc.

**Domain:** meghbunon.com · **Brand:** মেঘবুনন (Meghbunon) · **Market:** Bangladesh
**Products at launch:** 3-piece, Sharee (more categories later — the architecture must absorb them without route changes)
**Document version:** 1.0 — 2026-12-28

---

## 1. Context & scope

Meghbunon is a new Bangladeshi clothing brand. The domain is bought and the business needs to
**launch now**. This is a brand storefront, not a full e-commerce platform — the owner has
deliberately scoped the first release.

### Locked decisions

| Topic | Decision | Consequence for you |
|---|---|---|
| Commerce depth | **Catalog + WhatsApp order** | No cart, no checkout, no payment gateway. Every product has an "Order on WhatsApp" CTA with a prefilled message, plus an enquiry-form fallback. Do not build cart state "just in case". |
| Product data | **Local typed data** in `src/data/`, served through Next.js route handlers | RTK Query points at `/api`. Swapping to a real backend later = change one `baseUrl`. |
| Language | **English only** | No i18n library, no locale routing, no Bangla font loading. |
| Design | **Not supplied** | `DESIGN_SYSTEM.md` *is* the design. Its values are binding, not suggestions. |
| Brand colors | From the delivered logo kit | Midnight Teal `#20353A`, Champagne Gold `#C1A67E`, Warm Ivory `#F7F5F0`, white page background. |
| Auth | **Static UI only** | Login page validates input and shows a "coming soon" state. No session, no user dashboard. Keep the Redux `authSlice` shape realistic so real auth drops in later. |
| Pages | Core + Wishlist + Legal + Lookbook | Plus a dedicated `/faq` for AI search. |
| Package manager | **yarn 1 (classic)** | No `.yarnrc.yml`, no PnP, no Berry. Commit `yarn.lock`. |
| Dark mode | **Not built** | Background is white, one theme. Do not install `next-themes`. |

### Success criteria

A fast, visually refined, exceptionally mobile-responsive storefront that ranks in Google **and**
gets cited by ChatGPT / Perplexity / Claude. Lighthouse mobile: Performance ≥ 90, A11y ≥ 95,
Best Practices ≥ 95, SEO 100.

---

## 2. Reference material on disk

### Brand kit — `meghbunon_full_logo_kit_final/meghbunon_logo_kit/`

Read `README_BRAND_GUIDELINES.txt` before touching anything visual.

| Need | File |
|---|---|
| Navbar logo (light bg) | `02_website_logos/horizontal/navbar-horizontal-light.svg` |
| Navbar logo (dark bg / footer) | `02_website_logos/horizontal/navbar-horizontal-dark.svg` |
| Icon mark | `02_website_logos/icon_only/meghbunon-icon.svg` |
| Wordmark | `02_website_logos/wordmark_only/meghbunon-wordmark-dark.svg` / `-white.svg` |
| Stacked lockup | `02_website_logos/stacked/meghbunon-full-light.svg` / `-dark.svg` |
| Favicons + manifest | `03_favicons/` (complete set, incl. `favicon-head-snippet.html`) |
| OG image | `02_website_logos/og-image-1200x630.png` |
| Preloader | `06_animated_logo_and_loaders/svg/meghbunon-loader-light.svg` |
| Loader reference markup | `06_animated_logo_and_loaders/web_components/loader-component.html` |

The logo is a **diamond loom** (teal strokes) wrapped by a **cloud weave** (gold fill) — "megh"
(cloud) + "bunon" (weaving). That motif is the visual thesis: woven lines, cloud softness, gold
thread on deep teal. Use it. Hairline rules and diagonal weave patterns are on-brand; heavy drop
shadows and rounded bubbly cards are not.

### Architecture reference — `/media/srs/SRS1/workFile/nextcountry_website/nextcountry_portfolio`

Copy the **conventions**, not the code.

| Pattern | Reference file |
|---|---|
| Layout shell | `src/app/(public)/layout.tsx` |
| Per-page section barrel | `src/app/(public)/(home)/_sections/index.ts` |
| Page composing sections | `src/app/(public)/(home)/page.tsx` |
| Tailwind v4 token system | `src/app/globals.css` (`:root` → `@theme inline`) |
| `cva` + `asChild` primitive | `src/components/ui/button.tsx` |
| `cn()` helper | `src/lib/utils.ts` |
| SEO routes | `src/app/robots.ts`, `src/app/sitemap.ts` |
| Root metadata + JSON-LD | `src/app/layout.tsx` |

---

## 3. Tech stack

```
next@^16              react@19.2.x          typescript@^5
tailwindcss@^4        @tailwindcss/postcss
@reduxjs/toolkit      react-redux
gsap@^3.13            @gsap/react
react-hook-form       zod                   @hookform/resolvers
embla-carousel-react
class-variance-authority   clsx   tailwind-merge
lucide-react
@radix-ui/react-slot  @radix-ui/react-dialog  @radix-ui/react-accordion
eslint@^9             eslint-config-next
```

**Deliberately excluded.** Do not add without asking:

- `next-themes` / dark mode — one theme, white background
- `framer-motion` — GSAP is the animation engine; two motion libraries is dead weight
- any cart / payment / i18n library
- `redux-persist` — one `localStorage` array does not justify it; see §6.5

> **GSAP note.** GSAP 3.13+ ships every plugin free (ScrollTrigger, SplitText, Flip, Observer,
> ScrollSmoother) from the public npm `gsap` package. If any plugin import fails at install,
> degrade to ScrollTrigger + Observer and say so. Never add a paid/private registry.

### Install

```bash
cd /media/srs/SRS1/personal/my_project/meghbunon
yarn create next-app web --typescript --tailwind --app --src-dir --import-alias "@/*" --no-turbopack
# then strip the boilerplate and install:
yarn add @reduxjs/toolkit react-redux gsap @gsap/react react-hook-form zod @hookform/resolvers \
         embla-carousel-react class-variance-authority clsx tailwind-merge lucide-react \
         @radix-ui/react-slot @radix-ui/react-dialog @radix-ui/react-accordion
```

`yarn --version` must report `1.x`. If it reports 3/4, run `yarn set version classic` before anything else.

---

## 4. Folder structure

```
meghbunon/
├── doc/                               ← these four guides
├── meghbunon_full_logo_kit_final/     ← brand kit (source assets, not shipped)
└── web/                               ← the Next.js app
    ├── public/
    │   ├── favicon.ico  favicon.svg  favicon-16x16.png … favicon-512x512.png
    │   ├── apple-touch-icon.png  site.webmanifest
    │   ├── og-image.png
    │   └── brand/loader.svg
    ├── src/
    │   ├── app/
    │   │   ├── layout.tsx             root: fonts, ReduxProvider, global JSON-LD, base metadata
    │   │   ├── globals.css            ALL design tokens live here
    │   │   ├── template.tsx           page-transition curtain
    │   │   ├── not-found.tsx
    │   │   ├── robots.ts
    │   │   ├── sitemap.ts
    │   │   ├── llms.txt/route.ts
    │   │   ├── llms-full.txt/route.ts
    │   │   ├── api/
    │   │   │   ├── products/route.ts          GET ?category&size&color&min&max&sort&page&q
    │   │   │   ├── products/[slug]/route.ts   GET one
    │   │   │   ├── products/[slug]/related/route.ts
    │   │   │   ├── categories/route.ts
    │   │   │   ├── lookbook/route.ts
    │   │   │   └── enquiry/route.ts           POST order enquiry
    │   │   └── (public)/
    │   │       ├── layout.tsx         Preloader + AnnouncementBar + Navbar + main + Footer
    │   │       ├── (home)/
    │   │       │   ├── page.tsx
    │   │       │   └── _sections/
    │   │       │       index.ts  Hero.tsx  CategorySplit.tsx  NewArrivals.tsx
    │   │       │       BrandStory.tsx  FeaturedSharee.tsx  Craftsmanship.tsx
    │   │       │       LookbookTeaser.tsx  Testimonials.tsx  InstagramStrip.tsx
    │   │       │       NewsletterCta.tsx
    │   │       ├── shop/
    │   │       │   ├── page.tsx                all products
    │   │       │   ├── [category]/page.tsx     /shop/three-piece · /shop/sharee
    │   │       │   └── _components/
    │   │       │       ProductGrid.tsx  FilterBar.tsx  FilterDrawer.tsx  SortSelect.tsx
    │   │       │       ActiveFilters.tsx  EmptyState.tsx  GridSkeleton.tsx
    │   │       ├── product/[slug]/
    │   │       │   ├── page.tsx
    │   │       │   └── _sections/
    │   │       │       index.ts  Gallery.tsx  ProductInfo.tsx  OrderPanel.tsx
    │   │       │       SpecTable.tsx  CareAccordion.tsx  RelatedProducts.tsx
    │   │       ├── lookbook/
    │   │       │   ├── page.tsx
    │   │       │   ├── [slug]/page.tsx
    │   │       │   └── _components/{LookbookCard,ArticleBody}.tsx
    │   │       ├── wishlist/page.tsx
    │   │       ├── about/{page.tsx,_sections/*}
    │   │       ├── contact/{page.tsx,_sections/*}
    │   │       ├── faq/page.tsx
    │   │       ├── login/page.tsx               static
    │   │       ├── privacy-policy/page.tsx
    │   │       ├── terms/page.tsx
    │   │       ├── return-refund-policy/page.tsx
    │   │       ├── shipping-delivery/page.tsx
    │   │       └── _legal/
    │   │           index.ts  types.ts  LegalDocument.tsx
    │   │           privacy-content.ts  terms-content.ts
    │   │           return-refund-content.ts  shipping-content.ts
    │   ├── assets/
    │   │   ├── brand/   navbar-logo-light.svg  navbar-logo-dark.svg  icon.svg
    │   │   │            wordmark-dark.svg  wordmark-white.svg  loader.svg
    │   │   ├── home/    hero/  story/  craft/  categories/
    │   │   └── products/
    │   ├── components/
    │   │   ├── ui/        Button Badge Chip Input Textarea Select Label Card Accordion
    │   │   │              Dialog Drawer Skeleton Container Section SectionHeading Eyebrow
    │   │   │              Price Rating Breadcrumbs Pagination Tooltip Toast
    │   │   ├── layout/    Navbar MobileNav Footer AnnouncementBar Preloader
    │   │   │              SearchOverlay ScrollProgress BackToTop
    │   │   ├── product/   ProductCard ProductCardSkeleton ColorSwatches SizePills
    │   │   │              WishlistButton WhatsAppOrderButton StockBadge
    │   │   ├── motion/    Reveal SplitHeading ParallaxImage Marquee MagneticButton
    │   │   │              CountUp ImageClipReveal
    │   │   ├── seo/       JsonLd ProductJsonLd BreadcrumbJsonLd FaqJsonLd ArticleJsonLd
    │   │   └── providers/ ReduxProvider GsapProvider ToastProvider
    │   ├── store/
    │   │   ├── index.ts  hooks.ts
    │   │   ├── api/     baseApi.ts productsApi.ts categoriesApi.ts lookbookApi.ts enquiryApi.ts
    │   │   └── slices/  uiSlice.ts filterSlice.ts wishlistSlice.ts authSlice.ts
    │   ├── data/      products.ts categories.ts lookbook.ts faq.ts testimonials.ts
    │   │              navigation.ts site.ts
    │   ├── types/     product.ts category.ts lookbook.ts api.ts
    │   ├── lib/       utils.ts seo.ts jsonld.ts whatsapp.ts format.ts filters.ts
    │   │              gsap.ts storage.ts validation.ts
    │   ├── hooks/     useMediaQuery.ts useReducedMotion.ts useScrollLock.ts useWishlist.ts
    │   │              useDebounce.ts useGsapContext.ts useIsomorphicLayoutEffect.ts
    │   └── config/    site.config.ts seo.config.ts animation.config.ts breakpoints.ts
    ├── next.config.ts  tailwind.config.ts  postcss.config.mjs  tsconfig.json
    ├── eslint.config.mjs  .env.example  .env.local  .gitignore  README.md
    └── package.json  yarn.lock
```

### Conventions

- **Route groups** `(public)` wrap the shared shell. Add `(auth)` later when real auth lands.
- **`_sections/`** — page-specific, never reused. One file per visual band, barrel-exported via
  `index.ts`, composed in `page.tsx`. Copied straight from the nextcountry pattern.
- **`_components/`** — page-specific sub-parts smaller than a section.
- **`components/`** — reusable across ≥ 2 pages. If it is used once, it belongs in `_sections` or
  `_components`. Enforce this; it is what keeps the tree readable.
- `tsconfig.json` paths: `"@/*": ["./src/*"]`.
- **Server Components by default.** Add `"use client"` only for interactivity, GSAP, or Redux —
  and push it as far down the tree as possible. A section that is 90% static with one interactive
  button should keep the section as a server component and mark only the button.

---

## 5. Design foundation (summary — full spec in `DESIGN_SYSTEM.md`)

All tokens live in `src/app/globals.css` as `:root` custom properties mapped through
`@theme inline`, exactly like `nextcountry_portfolio/src/app/globals.css`.

**Never hardcode a hex value or a one-off pixel value in a component.** CI check:

```bash
grep -rE "#[0-9a-fA-F]{6}" src/components src/app --include=*.tsx   # must return nothing
```

| | |
|---|---|
| Primary | Midnight Teal `#20353A` |
| Accent | Champagne Gold `#C1A67E` |
| Surface | Warm Ivory `#F7F5F0` |
| Background | Pure White `#FFFFFF` |
| Font | Poppins 300/400/500/600/700, `next/font/google`, `--font-poppins` |
| Radius | `2px` (sharp = editorial luxury); pills only for filter chips |
| Base unit | 4px — only multiples of 4 |
| Container | `max-w-[1440px] px-5 sm:px-6 lg:px-10 2xl:px-16` |
| Section rhythm | `py-16 sm:py-20 lg:py-28 xl:py-32` |
| Brand easing | `cubic-bezier(.22,1,.36,1)` |

Type scale, button matrix, and per-component specs: see `DESIGN_SYSTEM.md`. Expose each type step
as a Tailwind v4 `@utility` (`text-display`, `text-h2`, `text-body`, `text-eyebrow`…) so sections
read `className="text-h2"` rather than repeating six breakpoint values. **This is the single most
important consistency lever in the build** — do it in Phase 1, before any section exists.

---

## 6. Data & state architecture

### 6.1 Types — `src/types/product.ts`

```ts
export type CategorySlug = "three-piece" | "sharee" | (string & {});

export interface ProductImage {
  src: string;
  alt: string;          // see CONTENT_GUIDE.md for the alt-text formula
  width: number;
  height: number;
}

export interface Product {
  id: string;
  sku: string;
  slug: string;
  name: string;

  category: CategorySlug;
  subcategory?: string;

  price: number;              // BDT, integer
  comparePrice?: number;      // strike-through original
  currency: "BDT";

  shortDescription: string;   // 1 sentence, card + meta description
  description: string;        // 2–4 real paragraphs — AI crawlers read this

  fabric: string;
  work?: string;              // e.g. "Hand block print", "Zari embroidery"
  origin?: string;            // e.g. "Tangail, Bangladesh"

  /** Category-flexible attributes rendered as a crawlable spec table.
   *  This is what lets a new category ship without a schema change. */
  attributes: { label: string; value: string }[];

  colors: { name: string; hex: string }[];
  sizes: string[];                        // [] for free-size sharee
  measurements?: Record<string, string>;  // { "Kameez length": "42 in", ... }
  careInstructions: string[];

  images: ProductImage[];     // [0] is the card image, [1] the hover image

  inStock: boolean;
  stockCount?: number;

  isNew?: boolean;
  isFeatured?: boolean;
  tags: string[];

  seo?: { title?: string; description?: string; keywords?: string[] };
  publishedAt: string;        // ISO — drives sitemap lastModified & "new" sorting
}
```

`Category` carries `slug, name, tagline, description, heroImage, seo, order, isActive`.

> **Expansion requirement, satisfied structurally:** adding a future category (kurti, panjabi,
> unstitched…) means appending one object to `categories.ts` and tagging products with its slug.
> No new routes, no new components, no schema migration. Resist the urge to hardcode
> `"three-piece" | "sharee"` anywhere outside `data/categories.ts`.

### 6.2 SSR vs RTK Query — read before writing any page

**This is the most common way to get this build wrong.** SEO dies if product content is fetched
client-side, and AI crawlers (which largely do not execute JS) see an empty page.

**Server-rendered / statically generated — import the data module directly, no `fetch`:**
`/`, `/shop`, `/shop/[category]` (first page), `/product/[slug]`, `/lookbook`, `/lookbook/[slug]`,
`/faq`, all legal pages. These pages also emit the JSON-LD.
Use `generateStaticParams` for `[category]` and `[slug]`.

**RTK Query (client) — interaction only:**
filter / sort / search / pagination on `/shop`, related-product fetches, wishlist hydration,
enquiry `POST`. Seed initial client state from the server-rendered props so there is no
fetch-on-mount flash.

```tsx
// src/app/(public)/shop/[category]/page.tsx  — correct shape
import { getProductsByCategory, getCategory } from "@/data/products";

export function generateStaticParams() {
  return categories.filter(c => c.isActive).map(c => ({ category: c.slug }));
}

export async function generateMetadata({ params }) { /* buildMetadata(...) */ }

export default async function CategoryPage({ params, searchParams }) {
  const { category } = await params;
  const initialProducts = getProductsByCategory(category, await searchParams); // sync, local data
  return (
    <>
      <ItemListJsonLd products={initialProducts} />
      <CategoryHero category={getCategory(category)} />
      {/* client island; hydrates RTK Query with initialProducts, never refetches on mount */}
      <ProductGrid initialProducts={initialProducts} category={category} />
    </>
  );
}
```

`src/lib/filters.ts` holds the filter/sort/paginate logic and is imported by **both** the server
page and the API route handler, so server HTML and client refetches can never diverge.

### 6.3 Store — `src/store/index.ts`

```ts
tagTypes: ["Product", "Category", "Lookbook"]
baseQuery: fetchBaseQuery({ baseUrl: process.env.NEXT_PUBLIC_API_URL ?? "/api" })
keepUnusedDataFor: 300
```

`ReduxProvider` is a `"use client"` component wrapping `{children}` in the **root** layout. The
store instance is created inside the component via `useRef`, never at module scope — a
module-scope store leaks state between requests on the server.

```tsx
"use client";
export function ReduxProvider({ children }: { children: React.ReactNode }) {
  const storeRef = useRef<AppStore>(undefined);
  if (!storeRef.current) storeRef.current = makeStore();
  return <Provider store={storeRef.current}>{children}</Provider>;
}
```

### 6.4 Slices

| Slice | State | Notes |
|---|---|---|
| `uiSlice` | `mobileNavOpen, searchOpen, filterDrawerOpen, preloaderDone` | Pure UI |
| `filterSlice` | `category, sizes[], colors[], priceRange, sort, page, query` | **Mirrored to URL search params** so filtered views are shareable and crawlable |
| `wishlistSlice` | `ids: string[]` | Persisted to `localStorage` by a small middleware in `lib/storage.ts` |
| `authSlice` | `{ user: null, status: "unauthenticated" }` | Stub. Keep the shape the real auth will use so the swap is mechanical. |

### 6.5 Wishlist persistence

Write ~20 lines of middleware in `lib/storage.ts` that writes `wishlist.ids` to `localStorage` on
change and rehydrates on mount (inside `useEffect`, never during render — SSR has no
`localStorage` and reading it during render causes a hydration mismatch). Do not install
`redux-persist` for one array.

### 6.6 WhatsApp ordering — `src/lib/whatsapp.ts`

```ts
export function buildOrderUrl(
  product: Product,
  opts: { size?: string; color?: string; qty?: number } = {},
) {
  const lines = [
    `Hello Meghbunon! I'd like to order:`,
    ``,
    `*${product.name}*`,
    `SKU: ${product.sku}`,
    opts.size  ? `Size: ${opts.size}`   : null,
    opts.color ? `Colour: ${opts.color}` : null,
    `Quantity: ${opts.qty ?? 1}`,
    `Price: ৳${product.price.toLocaleString("en-BD")}`,
    ``,
    `${siteConfig.url}/product/${product.slug}`,
  ].filter(Boolean).join("\n");

  return `https://wa.me/${env.whatsappNumber}?text=${encodeURIComponent(lines)}`;
}
```

Used by `WhatsAppOrderButton` on the PDP and as the product-card quick action. The number comes
from `NEXT_PUBLIC_WHATSAPP_NUMBER` — **never hardcode it**.

---

## 7. Pages

| Route | Rendering | Key content |
|---|---|---|
| `/` | Static | Hero · CategorySplit · NewArrivals · BrandStory · FeaturedSharee · Craftsmanship · LookbookTeaser · Testimonials · InstagramStrip · NewsletterCta |
| `/shop` | Static + client filters | Full grid, filter bar (desktop) / drawer (mobile), sort, pagination |
| `/shop/[category]` | SSG per category | Category hero + copy (SEO weight) + grid |
| `/product/[slug]` | SSG per product | Gallery · Info · OrderPanel · SpecTable · CareAccordion · Related |
| `/lookbook` | Static | Editorial grid |
| `/lookbook/[slug]` | SSG | Article with `Article` JSON-LD |
| `/about` | Static | Brand story, craft, values, founders |
| `/contact` | Static + form | RHF + zod → `/api/enquiry`; WhatsApp, email, address, map |
| `/faq` | Static | **High-value AI-SEO page** — see §9 |
| `/wishlist` | Client | Reads `wishlistSlice`, resolves via RTK Query |
| `/login` | Static | Form validates, then shows "Accounts are coming soon" |
| `/privacy-policy` `/terms` `/return-refund-policy` `/shipping-delivery` | Static | Rendered by shared `LegalDocument` from `_legal/*-content.ts` |
| `not-found` | Static | Branded 404 with links to both categories |

---

## 8. Animation system (GSAP)

`src/lib/gsap.ts` registers plugins once and exports a configured `gsap`. `GsapProvider` sets
`gsap.defaults({ ease: "power3.out", duration: 0.8 })` and
`ScrollTrigger.config({ ignoreMobileResize: true })`.

Every animation lives inside `useGSAP(() => {…}, { scope: ref })` from `@gsap/react` so cleanup is
automatic. No manual `ctx.revert()`, no `useEffect` + `gsap.context` by hand.

### Accessibility gate — apply this first, everywhere

```ts
useGSAP(() => {
  const mm = gsap.matchMedia();
  mm.add("(prefers-reduced-motion: no-preference)", () => { /* the animation */ });
  mm.add("(prefers-reduced-motion: reduce)", () => { gsap.set(targets, { opacity: 1, y: 0, clearProps: "all" }); });
}, { scope: ref });
```

**Content that animates in must already exist in the DOM for crawlers.** Animate `opacity` and
`transform` only. Never `display:none`, never render-on-scroll.

### Inventory

| # | Where | Animation |
|---|---|---|
| 1 | Preloader | Brand loader SVG; mark draws, then a teal curtain wipes up. **Max 1.2s, once per session** (`sessionStorage`), never blocking LCP — hero HTML is present underneath. |
| 2 | Hero | `SplitText` headline by line, `yPercent:100` mask reveal, 0.08 stagger; image `clip-path: inset(100% 0 0 0)` → `inset(0)` over 1.2s; `yPercent:-8` parallax on scroll (desktop only). |
| 3 | Section headings | `SplitText` line-mask reveal, `ScrollTrigger start:"top 85%"`, `once:true`; gold hairline under the eyebrow draws `scaleX 0→1`. |
| 4 | Product grids | `ScrollTrigger.batch()` — `y:40, opacity:0 → 0`, stagger 0.08, batched per row. Essential for a 4-col grid; per-card triggers will jank. |
| 5 | CategorySplit | Hover: image `scale 1.06`, overlay darkens, gold rule + CTA slide in. On mobile the same reveal fires on scroll-in. |
| 6 | Marquee | Teal tagline strip, infinite `xPercent` loop driven by `Observer`; speed/direction react to scroll velocity. |
| 7 | PDP gallery | Thumb → main transition with `Flip`; vertical thumb rail at `lg`, Embla swipe + dots below. Hover zoom on desktop. |
| 8 | Craftsmanship | Pinned horizontal scroll (3 panels) at `lg+` only. **Never pin below `lg`** — it breaks mobile scrolling. Plain vertical stack instead. |
| 9 | CountUp | Stats (years, pieces woven, happy customers), `ScrollTrigger`-triggered. |
| 10 | Magnetic CTA | Pointer-follow translate, gated to `matchMedia("(hover:hover) and (pointer:fine)")`. |
| 11 | Navbar | Hides on scroll-down, reveals on scroll-up; transparent → white + hairline after 80px. |
| 12 | Page transition | Gold→teal curtain wipe in `template.tsx`. Keep under 400ms. |
| 13 | Footer | Wordmark `clip-path` wipe reveal. |

**Budget:** nothing over 1.2s; no scroll-linked animation below `lg` except simple reveals;
`will-change` only on elements actively animating, removed after.

---

## 9. SEO & AI SEO

Full checklist in `SEO_CHECKLIST.md`. Architecture summary:

- `src/config/seo.config.ts` + `src/lib/seo.ts` export `buildMetadata()`. Every page defines
  `metadata` or `generateMetadata` with unique title, description, canonical, OG.
- Root template: `{ default: "Meghbunon — Premium 3-Piece & Sharee in Bangladesh", template: "%s | Meghbunon" }`,
  `metadataBase: new URL("https://meghbunon.com")`.
- Dynamic `sitemap.ts` from `products.ts` / `categories.ts` / `lookbook.ts` with real
  `lastModified` from `publishedAt`.
- JSON-LD per route: `Organization` + `WebSite` (root) · `ClothingStore` with NAP + `sameAs`
  (home) · `ItemList` (shop/category) · `Product` + `Offer` with `priceCurrency:"BDT"` (PDP) ·
  `BreadcrumbList` · `FAQPage` · `Article` (lookbook).
- One `<h1>` per page, ordered headings, descriptive `alt` on every image, `<nav aria-label>`,
  skip-link to `#content`.
- `next/image` with correct `sizes`; `priority` on the hero LCP image **only**.

### AI SEO (GEO/AEO) — an explicit requirement, not a nice-to-have

1. **`/llms.txt`** — brand summary, what Meghbunon sells, categories, price range, how to order,
   delivery areas, contact, linked index of key pages. **`/llms-full.txt`** — full catalogue + FAQ
   as plain markdown.
2. **`robots.ts` explicitly allows AI crawlers**: `GPTBot`, `OAI-SearchBot`, `ChatGPT-User`,
   `PerplexityBot`, `Perplexity-User`, `ClaudeBot`, `Claude-SearchBot`, `Claude-User`,
   `Google-Extended`, `Bingbot`, `Amazonbot`, `Applebot-Extended`, `meta-externalagent`,
   `cohere-ai`, `YouBot`. Being crawlable is the prerequisite for being cited.
3. **Answer-shaped content.** `/faq` H2s are literal questions, each followed by a direct 40–60
   word answer in the *first* paragraph. Assistants lift self-contained passages; bury the answer
   and you do not get quoted.
4. **Every product fact exists as crawlable text**, never only inside an image. Fabric, work,
   length, blouse/dupatta details, measurements, care — all in `SpecTable` as a real `<table>`/`<dl>`.
5. **Entity consistency.** `src/data/site.ts` is the single source for brand name, legal name,
   phone, WhatsApp, address, socials. `sameAs` lists every profile. Matching NAP across site +
   schema + socials is what lets an assistant resolve "Meghbunon" to one entity.
6. **Comparison-friendly phrasing** in category and lookbook copy ("best suited for",
   "compared to", "ideal for") — the shape of text retrieved for recommendation queries.
7. **Freshness:** `dateModified` in schema, real `lastModified` in sitemap, regular lookbook posts.
8. **Standalone descriptive titles** — an assistant often sees the title alone.

---

## 10. Build phases

**Phase 0 — Doc & scaffold.** These four guides (done). Then `yarn create next-app`, strip
boilerplate, install deps with yarn 1, create the full folder tree, configure `tsconfig` /
`next.config.ts` / eslint, copy brand-kit favicons+OG+loader into `public/` and lockups into
`src/assets/brand/`.

**Phase 1 — Design foundation.** `globals.css` tokens + `@theme inline` + `@utility` type classes;
Poppins; `cn()`; then every `ui/` primitive. Build a temporary `/styleguide` page rendering every
variant × size × state. Review it against `DESIGN_SYSTEM.md`. **Delete the route before launch.**

**Phase 2 — Shell.** `AnnouncementBar`, `Navbar` + `MobileNav` + `SearchOverlay`, `Footer`,
`Preloader`, `ScrollProgress`, `(public)/layout.tsx`, root layout with providers + fonts +
metadata + global JSON-LD, `not-found.tsx`.

**Phase 3 — Data & state.** Types, `site.ts`, `categories.ts`, 16–24 seeded products across both
categories, `lookbook.ts`, `faq.ts`; `lib/filters.ts`; route handlers; store, slices, RTK Query
endpoints, wishlist persistence.

**Phase 4 — Pages.** Shop + category + filters + URL sync → PDP → home sections → lookbook →
about, contact, faq, wishlist, login → legal ×4.

**Phase 5 — Animation.** GSAP setup, reduced-motion branch first, then the 13 animations.

**Phase 6 — SEO & AI SEO.** Metadata, JSON-LD, sitemap, robots, `llms.txt`, `llms-full.txt`,
alt-text audit, heading-order audit.

**Phase 7 — Hardening.** Responsive sweep across all nine widths, Lighthouse, keyboard and
screen-reader pass, clean `yarn build`, bundle check, deploy.

### Blocked on the owner

- **WhatsApp business number** → `NEXT_PUBLIC_WHATSAPP_NUMBER` (needed by Phase 4)
- **Product photography + names/prices/fabric details** → seeds `data/products.ts` (Phase 3).
  Use clearly-labelled placeholders until supplied; never ship invented prices.
- Social profile URLs, business address, contact email → `data/site.ts`

---

## 11. Environment variables

`.env.example` (commit this; never commit `.env.local`):

```
NEXT_PUBLIC_SITE_URL=https://meghbunon.com
NEXT_PUBLIC_API_URL=/api
NEXT_PUBLIC_WHATSAPP_NUMBER=8801XXXXXXXXX
NEXT_PUBLIC_CONTACT_EMAIL=hello@meghbunon.com
NEXT_PUBLIC_GA_ID=
```

---

## 12. Verification

Run all of these before calling the build done.

1. `yarn build` completes with **zero** TypeScript and ESLint errors; `yarn start` serves it.
   Confirm `/shop`, `/shop/three-piece`, `/shop/sharee` and every `/product/[slug]` appear as
   **prerendered** in the build output. If any is dynamic, §6.2 was done wrong.
2. ```bash
   curl -s localhost:3000/product/<slug> | grep -o '<h1[^>]*>.*</h1>'
   curl -s localhost:3000/product/<slug> | grep -c 'Silk\|৳'
   ```
   Product name, price and fabric must be in the **raw HTML**, not injected on hydration. Same
   check for `/shop`.
3. `/sitemap.xml`, `/robots.txt`, `/llms.txt`, `/llms-full.txt` all return valid content with
   every product URL present.
4. Paste PDP, home and `/faq` HTML into Google Rich Results Test + the Schema.org validator.
   `Product`, `Offer`, `BreadcrumbList`, `FAQPage`, `Organization` valid, zero errors.
5. Responsive sweep at **320, 360, 390, 414, 768, 1024, 1280, 1440, 1920**: no horizontal
   scrollbar, 2-col product grid on mobile, sticky PDP rail only at `lg+`, tap targets ≥ 44px,
   drawers lock scroll and close on overlay tap / Esc / route change.
6. Lighthouse mobile (throttled): Perf ≥ 90, A11y ≥ 95, BP ≥ 95, SEO 100. LCP < 2.0s, CLS < 0.05, INP < 200ms.
7. Enable OS "Reduce motion", reload: every section fully visible, nothing stuck at `opacity:0`,
   no pinned sections.
8. Keyboard-only pass: visible focus ring on every control, logical tab order, skip-link works,
   drawers trap focus and restore it on close.
9. Tap "Order on WhatsApp" on a **real phone** — WhatsApp opens with the prefilled message
   containing name, SKU, size, colour, price and URL.
10. Add/remove wishlist items, hard-reload — selections persist; `/wishlist` reflects them.
11. Filter on `/shop` — URL search params update; pasting that URL fresh reproduces the same
    filtered result server-side.
12. `grep -rE "#[0-9a-fA-F]{6}" src/components src/app --include=*.tsx` returns nothing.
