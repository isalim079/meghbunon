# Meghbunon — SEO & AI SEO Checklist

> The pre-launch gate. Nothing ships until every box here is ticked.
> Covers classic search (Google/Bing) **and** AI search (ChatGPT, Perplexity, Claude, Google AI
> Overviews) — the owner asked for both explicitly.

Companion to `IMPLEMENTATION_GUIDE.md`. Version 1.0 — 2026-12-28.

---

## 1. The one rule that matters most

**Product content must be in the server-rendered HTML.**

Googlebot renders JavaScript, slowly and inconsistently. `GPTBot`, `PerplexityBot`, `ClaudeBot`
and most AI retrievers **do not render JavaScript at all** — they read the raw HTML response. A
product page whose name, price and fabric arrive via a client-side RTK Query fetch is, to them, a
blank page.

See `IMPLEMENTATION_GUIDE.md` §6.2 for the SSR / RTK Query split. Verify with:

```bash
curl -s https://meghbunon.com/product/<slug> | grep -o '<h1[^>]*>.*</h1>'
curl -s https://meghbunon.com/product/<slug> | grep -c '৳'
curl -s https://meghbunon.com/shop | grep -c 'product/'
```

All three must return real content. If they do not, **nothing else on this page will save you.**

---

## 2. Per-page metadata

Every page defines `metadata` or `generateMetadata` via `buildMetadata()` from `src/lib/seo.ts`.
Title ≤ 60 chars, description 140–160 chars, unique canonical. No page may reuse another's.

| Route | Title | Description focus |
|---|---|---|
| `/` | `Meghbunon — Premium 3-Piece & Sharee in Bangladesh` | Brand + both categories + how to order |
| `/shop` | `Shop All — Sharee & Three-Piece` | Full range, price span, delivery |
| `/shop/three-piece` | `Three-Piece Collection` | Fabrics, occasions, sizes, price range |
| `/shop/sharee` | `Sharee Collection — Handloom & Jamdani` | Weaves, origin, price range |
| `/product/[slug]` | `{product.name} — {fabric} {category}` | `shortDescription` + price + availability |
| `/lookbook` | `Lookbook — Styling & Stories` | Styling guidance, seasonal |
| `/lookbook/[slug]` | `{post.title}` | `post.excerpt` |
| `/about` | `About Meghbunon` | Who, where woven, what makes it different |
| `/contact` | `Contact Us` | WhatsApp, email, hours, location |
| `/faq` | `Frequently Asked Questions` | Orders, delivery, sizing, care, returns |
| `/wishlist` | `Your Wishlist` | `robots: { index: false }` |
| `/login` | `Login` | `robots: { index: false }` |
| Legal ×4 | Respective | Plain summary |

Root template: `{ default: "Meghbunon — Premium 3-Piece & Sharee in Bangladesh", template: "%s | Meghbunon" }`
with `metadataBase: new URL("https://meghbunon.com")`.

- [ ] Every indexable page has a unique title and description
- [ ] Every page has a self-referencing `alternates.canonical`
- [ ] `/wishlist` and `/login` are `noindex`
- [ ] Filtered shop URLs (`?color=`, `?size=`) canonical to the clean category URL
- [ ] OG + Twitter card on every page; `og-image-1200x630.png` as default, product image on PDP

---

## 3. Structured data (JSON-LD)

Built in `src/lib/jsonld.ts`, rendered by `components/seo/JsonLd.tsx` as
`<script type="application/ld+json">` — same pattern as `nextcountry_portfolio/src/app/layout.tsx`.

| Route | Schema types |
|---|---|
| Root layout | `Organization`, `WebSite` |
| `/` | `ClothingStore` (full NAP + `sameAs` + `openingHours` + `priceRange`) |
| `/shop`, `/shop/[category]` | `ItemList` of `Product`, `BreadcrumbList`, `CollectionPage` |
| `/product/[slug]` | `Product` + `Offer`, `BreadcrumbList`, product-level `FAQPage` |
| `/lookbook/[slug]` | `Article`, `BreadcrumbList` |
| `/faq` | `FAQPage` |
| `/about`, `/contact` | `AboutPage` / `ContactPage`, `BreadcrumbList` |

**Product schema must include:** `name`, `sku`, `image[]`, `description`, `brand`, `material`,
`color`, `offers` → `{ "@type":"Offer", price, priceCurrency:"BDT", availability, itemCondition, url, priceValidUntil, seller }`.

Do **not** emit `aggregateRating` or `review` unless the reviews are real and displayed on the
page. Fabricated review markup is a manual-action risk.

- [ ] All JSON-LD validates in the Schema.org validator with zero errors
- [ ] Google Rich Results Test shows Product, Breadcrumb and FAQ as eligible
- [ ] Prices in schema match prices on the page exactly
- [ ] `availability` reflects `inStock` truthfully

---

## 4. Technical SEO

- [ ] `sitemap.ts` generated from `products.ts` / `categories.ts` / `lookbook.ts`, with real
      `lastModified` from `publishedAt` — not `new Date()` on every build
- [ ] `/sitemap.xml` includes every product, category, lookbook post, and static page; excludes
      `/wishlist` and `/login`
- [ ] `robots.ts` disallows `/api/`, `/_next/`; points at the sitemap; sets `host`
- [ ] Trailing-slash behaviour consistent; one canonical host (redirect `www` → apex, or the reverse)
- [ ] HTTPS everywhere, HSTS on
- [ ] `/styleguide` route **deleted** before launch
- [ ] Custom branded 404 linking to both categories
- [ ] `next.config.ts` → `images: { formats: ["image/avif","image/webp"] }`
- [ ] Redirects in place for any slug that changed during development

### Core Web Vitals (mobile, throttled)

| Metric | Target |
|---|---|
| LCP | < 2.0s |
| CLS | < 0.05 |
| INP | < 200ms |
| Lighthouse Performance | ≥ 90 |
| Lighthouse SEO | 100 |

- [ ] `priority` on the hero LCP image **only** — never on grid images
- [ ] Every `next/image` has a correct `sizes` attribute
- [ ] Every image has explicit `width`/`height` or `fill` with a sized parent (prevents CLS)
- [ ] Fonts use `display: "swap"` via `next/font` (self-hosted, no render-blocking Google call)
- [ ] Preloader never blocks LCP — hero HTML renders underneath it
- [ ] No layout shift when the navbar switches from transparent to white

---

## 5. On-page

- [ ] Exactly one `<h1>` per page; heading levels never skip (`h1→h2→h3`)
- [ ] Category pages carry 150–300 words of genuine descriptive copy, not just a grid
- [ ] Every image has descriptive `alt` per the `CONTENT_GUIDE.md` formula; decorative ones `alt=""`
- [ ] Breadcrumbs visible **and** in JSON-LD on shop, PDP and lookbook
- [ ] Internal links: every PDP links to its category, related products and one lookbook post
- [ ] Descriptive anchor text — never "click here" or "read more" alone
- [ ] `<nav aria-label>`, `<main id="content">`, skip-link as first focusable element
- [ ] `lang="en"` on `<html>`
- [ ] No text rendered as an image anywhere

---

## 6. AI SEO (GEO / AEO)

The explicit requirement: Meghbunon should surface when someone asks ChatGPT or Perplexity for a
sharee shop in Bangladesh.

### 6.1 Let the crawlers in

`src/app/robots.ts` must **explicitly allow** these agents. Blocking them — including by default
via an over-broad disallow — guarantees you are never cited.

```
GPTBot · OAI-SearchBot · ChatGPT-User
PerplexityBot · Perplexity-User
ClaudeBot · Claude-SearchBot · Claude-User
Google-Extended · Googlebot · Bingbot
Amazonbot · Applebot · Applebot-Extended
meta-externalagent · cohere-ai · YouBot
```

- [ ] All listed agents allowed on `/`
- [ ] Verified live: `curl -s https://meghbunon.com/robots.txt`
- [ ] No Cloudflare / host-level AI-bot blocking rule silently overriding `robots.txt` —
      check the hosting dashboard, this is a common silent failure

### 6.2 `llms.txt`

- [ ] `/llms.txt` returns `text/plain`, under ~3 KB: what Meghbunon is, categories, price ranges,
      how to order, delivery coverage, contact, and a linked index of key pages
- [ ] `/llms-full.txt` returns the full catalogue (name, price, fabric, category, URL) plus the
      full FAQ, as plain markdown
- [ ] Both are regenerated from `src/data/*` at build time — never hand-maintained, or they rot

Shape of `/llms.txt`:

```
# Meghbunon

> Meghbunon is a Bangladeshi clothing brand selling handwoven sharees and three-piece sets,
> with delivery across Bangladesh. Orders are placed on WhatsApp.

## What we sell
- Sharee (handloom cotton, jamdani, silk) — ৳4,500–৳14,000
- Three-piece (cotton, georgette, embroidered) — ৳2,800–৳9,500

## How to order
Message us on WhatsApp at <number>, or use the enquiry form at https://meghbunon.com/contact.
Delivery: 2–3 days inside Dhaka, 3–5 days elsewhere in Bangladesh.

## Key pages
- Shop all: https://meghbunon.com/shop
- Sharee: https://meghbunon.com/shop/sharee
- Three-piece: https://meghbunon.com/shop/three-piece
- FAQ: https://meghbunon.com/faq
- Full catalogue: https://meghbunon.com/llms-full.txt
```

### 6.3 Answer-shaped content

- [ ] `/faq` H2s are literal questions as a customer would type them
- [ ] Each answer's **first paragraph** is a complete 40–60 word answer, self-contained
- [ ] FAQ covers: pricing, delivery area, delivery time, charges, COD, sizing, fabric,
      blouse included, washing, returns, where pieces are made, how to contact
- [ ] Each product page carries 2–3 product-specific Q&As
- [ ] Category copy uses comparison phrasing ("best suited for", "compared to", "lighter than")

### 6.4 Facts as text

- [ ] Every price, fabric, measurement, length and care instruction appears as crawlable text
- [ ] `SpecTable` renders a real `<table>`/`<dl>`, not an image or a canvas
- [ ] No buying-decision fact exists only inside a photograph

### 6.5 Entity consistency

- [ ] `src/data/site.ts` is the only source for name, phone, WhatsApp, email, address, socials
- [ ] Identical NAP on the website, Facebook page, Instagram bio and Google Business Profile
- [ ] `sameAs` in `Organization` schema lists every social profile
- [ ] `/about` states plainly who Meghbunon is, where it is based, when it started, what it makes
- [ ] Brand name written consistently as "Meghbunon" (one word, capital M) everywhere

### 6.6 Freshness

- [ ] `dateModified` in `Article` and `Product` schema
- [ ] Real `lastModified` in the sitemap
- [ ] A lookbook publishing cadence agreed (target: one post per fortnight)

---

## 7. Post-launch (week one)

- [ ] Google Search Console: property verified, sitemap submitted
- [ ] Bing Webmaster Tools: verified, sitemap submitted (Bing's index feeds ChatGPT search)
- [ ] Google Business Profile created with matching NAP and real photos
- [ ] Facebook and Instagram bios link to `meghbunon.com` and match `site.ts`
- [ ] Analytics installed and firing
- [ ] Live Rich Results Test on one PDP and `/faq`
- [ ] Live PageSpeed Insights on `/` and one PDP — mobile tab, not desktop
- [ ] Sanity-ask ChatGPT and Perplexity: *"Where can I buy a jamdani sharee online in Bangladesh?"*
      Record the answer as a baseline, then re-check monthly. Citation takes weeks to months —
      the absence of a mention in week one is expected, not a failure.

---

## 8. Quick verification script

```bash
BASE=https://meghbunon.com

curl -s $BASE/robots.txt | grep -i -E "GPTBot|PerplexityBot|ClaudeBot"   # must match
curl -s $BASE/llms.txt | head -20                                         # must be plain text
curl -s $BASE/sitemap.xml | grep -c "<loc>"                               # == total pages
curl -s $BASE/product/<slug> | grep -o '<h1[^>]*>.*</h1>'                 # real name in HTML
curl -s $BASE/product/<slug> | grep -o 'application/ld+json'              # schema present
curl -s $BASE/shop | grep -c 'href="/product/'                            # == products on page 1
curl -sI $BASE/wishlist | grep -i x-robots                                # or check meta noindex
```

---

## 9. Realistic expectations

Set these with the owner so nobody panics in week two.

| Timeline | What to expect |
|---|---|
| Days 1–7 | Indexing begins; brand-name searches start resolving |
| Weeks 2–6 | Long-tail product and lookbook queries appear in Search Console |
| Months 2–4 | Category terms begin ranking; AI assistants start surfacing the brand for niche queries |
| Months 4+ | Competitive terms ("sharee online Bangladesh") become reachable — with sustained content |

AI citation is downstream of classic crawlability, entity clarity and genuinely useful content.
There is no switch. Everything in §6 raises the probability; nothing guarantees it.
