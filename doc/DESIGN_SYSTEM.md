# Meghbunon — Design System

> **These values are binding, not suggestions.** No design file was supplied, so this document
> *is* the design. Every spacing, size, colour and state below is measured and proportional.
> If a component needs a value that is not here, add it here first, then use it.

Companion to `IMPLEMENTATION_GUIDE.md`. Version 1.0 — 2026-12-28.

---

## 0. Design thesis

The logo is a **diamond loom** in teal strokes wrapped by a **cloud weave** in gold —
*megh* (cloud) + *bunon* (weaving). The site should feel like that mark: precise woven
geometry, soft cloud negative space, a thin thread of gold.

**Therefore:**

| Do | Don't |
|---|---|
| Whitespace and hairline rules carry the luxury | Heavy drop shadows |
| Sharp 2px corners | Rounded bubbly cards (`rounded-xl`+) |
| Gold as a thread — rules, underlines, small accents | Gold as a fill for large areas |
| Tall portrait product imagery, generous margins | Cramped, edge-to-edge grids on desktop |
| Restrained motion with long easing | Bouncy, springy, playful motion |
| Uppercase tracked micro-type for labels | Decorative scripts or second display fonts |

---

## 1. Colour

### 1.1 Tokens

Source of truth: `meghbunon_logo_kit/README_BRAND_GUIDELINES.txt`.
Official four: Midnight Teal `#20353A`, Champagne Gold `#C1A67E`, Warm Ivory `#F7F5F0`,
Pure White `#FFFFFF`. Everything else below is a derived ramp.

```css
/* src/app/globals.css */
:root {
  /* --- Brand: Midnight Teal ------------------------------------ */
  --teal-900:#122226;
  --teal-800:#182B30;
  --teal:    #20353A;   /* PRIMARY — official */
  --teal-600:#2F4A50;
  --teal-400:#5C777D;
  --teal-200:#B3C2C5;

  /* --- Brand: Champagne Gold ----------------------------------- */
  --gold-700:#9C8560;   /* only gold dark enough for text on white */
  --gold-600:#AE9269;
  --gold:    #C1A67E;   /* ACCENT — official */
  --gold-300:#DBC9AC;
  --gold-100:#F0E7D9;

  /* --- Surfaces ------------------------------------------------- */
  --ivory:   #F7F5F0;   /* official — alternating section surface */
  --white:   #FFFFFF;   /* official — page background */

  --background:var(--white);
  --surface:   var(--ivory);
  --foreground:var(--teal);

  /* --- Neutral ramp (teal-tinted, never pure grey) -------------- */
  --ink-1:#101A1C;      /* max-contrast headings */
  --ink-2:#33474B;      /* body copy */
  --ink-3:#5E7074;      /* meta, captions */
  --ink-4:#8CA0A4;      /* placeholder, disabled, strike-through */
  --ink-5:#C3CFD1;      /* dividers on ivory */
  --line:     #E6EAE9;  /* default hairline border */
  --line-soft:#F1F3F2;  /* ghost hover, subtle fills */

  /* --- Status --------------------------------------------------- */
  --success:#2E7D5B;
  --warning:#B9761F;
  --danger: #B3261E;
  --whatsapp:#25D366;

  /* --- Geometry ------------------------------------------------- */
  --radius:2px;
  --radius-pill:9999px;
  --container:1440px;
  --content:1200px;

  /* --- Elevation (use sparingly) -------------------------------- */
  --shadow-sm:0 1px 2px rgba(16,26,28,.05);
  --shadow-md:0 8px 24px -8px rgba(16,26,28,.12);
  --shadow-lg:0 24px 60px -20px rgba(16,26,28,.18);

  /* --- Motion --------------------------------------------------- */
  --ease-brand:cubic-bezier(.22,1,.36,1);
  --ease-in-out:cubic-bezier(.65,0,.35,1);
  --dur-fast:200ms;
  --dur:300ms;
  --dur-slow:600ms;
}
```

Map them through `@theme inline` exactly as `nextcountry_portfolio/src/app/globals.css` does, so
`bg-teal`, `text-ink-2`, `border-line` become real utilities.

### 1.2 Usage rules

1. **Page background is always pure white.** `--ivory` is for *alternating* section surfaces only —
   never two ivory sections in a row, never more than ~35% of a page.
2. **Teal** = primary buttons, headings, footer background, navbar text.
3. **Gold ≤ 10% of any viewport.** Legitimate uses: eyebrow labels, hairline rules, underline
   grows, price emphasis, small icons, `New` badges, focus accents on dark. Illegitimate: large
   fills, body text, big buttons on white.
4. **Body copy is `--ink-2`**, meta `--ink-3`, disabled `--ink-4`. Headings `--teal` or `--ink-1`.
5. **Never put gold text on white** — `#C1A67E` on `#FFFFFF` is ~2.1:1 and fails WCAG AA.
   For gold-feeling text on white, use `--gold-700` (~4.6:1) and verify.
6. **Gold on teal is correct and beautiful** (~5.9:1) — that is the footer and dark-section pairing.
7. Contrast floor: body text ≥ 4.5:1, large headings (≥ 24px semibold) ≥ 3:1, UI borders ≥ 3:1
   against their background. Check every new pairing; do not eyeball it.

### 1.3 Section surface sequence (home page)

```
Hero            white
CategorySplit   white
NewArrivals     ivory
BrandStory      white
FeaturedSharee  teal      (inverted: ivory text, gold accents)
Craftsmanship   white
LookbookTeaser  ivory
Testimonials    white
InstagramStrip  white
NewsletterCta   teal
Footer          teal-900
```

---

## 2. Typography

**Poppins** via `next/font/google`, weights `[300,400,500,600,700]`, `subsets:["latin"]`,
`display:"swap"`, `variable:"--font-poppins"`.

Poppins is geometric with near-circular bowls, which means it **needs negative tracking at display
sizes** (otherwise it looks loose and amateur) and **generous line-height at body sizes**
(otherwise it looks cramped). Both are baked into the scale below — do not override them.

### 2.1 Scale

| Token | Class recipe | Use |
|---|---|---|
| `text-display` | `text-[38px] leading-[1.08] sm:text-[56px] lg:text-[76px] font-semibold tracking-[-0.03em]` | Hero `<h1>` only |
| `text-h1` | `text-[32px] leading-[1.12] sm:text-[44px] lg:text-[56px] font-semibold tracking-[-0.025em]` | Page titles |
| `text-h2` | `text-[26px] leading-[1.18] sm:text-[34px] lg:text-[44px] font-semibold tracking-[-0.02em]` | Section headings |
| `text-h3` | `text-[20px] leading-[1.25] sm:text-[24px] lg:text-[28px] font-medium tracking-[-0.015em]` | Card titles, PDP product name |
| `text-h4` | `text-[17px] leading-[1.35] lg:text-[20px] font-medium tracking-[-0.01em]` | Sub-blocks, accordion triggers |
| `text-body-lg` | `text-[16px] leading-[1.75] lg:text-[18px] lg:leading-[1.7] font-light` | Lead paragraphs, section intros |
| `text-body` | `text-[15px] leading-[1.7] lg:text-[16px] font-light` | Default copy |
| `text-body-sm` | `text-[13px] leading-[1.6] lg:text-[14px] font-normal` | Meta, captions, helper text |
| `text-eyebrow` | `text-[11px] lg:text-[12px] font-medium uppercase tracking-[0.2em]` | Section labels (colour `--gold-700`) |
| `text-nav` | `text-[14px] font-medium tracking-[0.02em]` | Navbar links |
| `text-btn` | `text-[14px] font-medium tracking-[0.04em] uppercase` | All buttons |
| `text-price` | `text-[17px] lg:text-[19px] font-semibold tabular-nums` | Prices |
| `text-price-sm` | `text-[15px] lg:text-[16px] font-semibold tabular-nums` | Card prices |

### 2.2 Implement as Tailwind v4 utilities

Do this in Phase 1, before any section exists. It is the main consistency lever.

```css
/* globals.css */
@utility text-display {
  font-size:38px; line-height:1.08; font-weight:600; letter-spacing:-.03em;
  @media (width >= 40rem){ font-size:56px }
  @media (width >= 64rem){ font-size:76px }
}
@utility text-h2 {
  font-size:26px; line-height:1.18; font-weight:600; letter-spacing:-.02em;
  @media (width >= 40rem){ font-size:34px }
  @media (width >= 64rem){ font-size:44px }
}
/* …one per row of the table above… */
```

Sections then read `<h2 className="text-h2">`, not six stacked breakpoint classes.

### 2.3 Rules

- **One `<h1>` per page.** Heading levels never skip.
- **Prose measure:** `max-w-[68ch]`. Centred intro paragraphs: `max-w-[56ch] mx-auto`.
- **Never `font-bold` (700) above `text-h3`** — Poppins 700 at display size reads heavy and cheap.
  700 is for small emphasis only.
- `font-light` (300) is correct for body copy on this brand; it is **not** acceptable below 15px
  or on teal backgrounds (use 400 there for legibility).
- Tabular numerals on all prices and measurements.
- Currency format: `৳12,500` — `Intl.NumberFormat("en-BD")`, symbol prefixed, no space, no decimals.

---

## 3. Spacing & layout

### 3.1 Base unit

**4px.** Only multiples of 4 (the Tailwind default scale). No arbitrary pixel padding anywhere.

### 3.2 Container

```tsx
// components/ui/Container.tsx
"mx-auto w-full max-w-[1440px] px-5 sm:px-6 lg:px-10 2xl:px-16"
```

Narrow variant for prose/legal/article: `max-w-[760px]`.
Content variant for inner grids: `max-w-[1200px]`.

### 3.3 Section rhythm

```tsx
// components/ui/Section.tsx — variant: white | ivory | teal ; size: sm | md | lg
sm : "py-12 sm:py-14 lg:py-20"
md : "py-16 sm:py-20 lg:py-28 xl:py-32"   // default
lg : "py-20 sm:py-28 lg:py-36 xl:py-40"
```

### 3.4 Vertical rhythm inside a section

| Gap | Value |
|---|---|
| Eyebrow → heading | `mt-3` |
| Heading → supporting paragraph | `mt-4 lg:mt-5` |
| Heading block → content | `mt-10 lg:mt-14` |
| Content → section CTA | `mt-10 lg:mt-14` |
| Paragraph → paragraph | `mt-4` |
| Form field → field | `mt-5` |

### 3.5 Grid gaps

| Grid | Gap |
|---|---|
| Product grid | `gap-x-3 gap-y-8 sm:gap-x-5 sm:gap-y-10 lg:gap-x-6 lg:gap-y-14` |
| Content cards | `gap-6 lg:gap-8` |
| Lookbook | `gap-5 lg:gap-8` |
| Footer columns | `gap-10 lg:gap-8` |

Note the product grid's **vertical gap is much larger than its horizontal gap**. That asymmetry is
intentional — it lets rows breathe so the grid reads as editorial rather than as a spreadsheet.

---

## 4. Responsiveness

Tailwind defaults: `sm 640 · md 768 · lg 1024 · xl 1280 · 2xl 1536`.
**Mobile-first: write the mobile class, then scale up.** Most Meghbunon traffic will be
360–414px Android.

### 4.1 Layout behaviour

| Component | 320–639 | 640–1023 | 1024+ |
|---|---|---|---|
| Product grid | **2 cols** | 3 cols | 4 cols |
| CategorySplit | stacked | 2 cols | 2 cols asymmetric 7/5 |
| PDP | gallery → info stacked | stacked, wider gallery | 2 cols, **sticky info rail** |
| Lookbook grid | 1 col | 2 cols | 3 cols |
| Footer | accordion columns | 2 cols | 4 cols |
| Navbar | hamburger → full-screen drawer | hamburger | inline links |
| Shop filters | bottom-sheet drawer | drawer | inline sidebar / bar |
| Testimonials | swipe carousel | 2 cols | 3 cols |

**2 columns on mobile for products is deliberate.** One column wastes a fashion customer's
scroll budget; three is unreadable at 360px.

### 4.2 Hard rules

1. Test at **320, 360, 390, 414, 768, 1024, 1280, 1440, 1920**.
2. All interactive targets **≥ 44×44px**, with ≥ 8px between adjacent targets.
3. Product images always `aspect-[3/4] object-cover` with
   `sizes="(max-width:639px) 50vw, (max-width:1023px) 33vw, 25vw"`.
4. Hero image `aspect-[4/5]` mobile → `aspect-[16/9]` at `lg`.
5. **Zero horizontal overflow.** Put `overflow-x-hidden` on `<body>` *and* fix the real cause.
6. Mobile menu and filter drawer lock body scroll (`useScrollLock`) and close on overlay tap,
   `Esc`, and route change.
7. Every hover-only affordance needs a tap equivalent (quick-view, swatches, card actions).
8. Use `dvh`, not `vh`, for full-height mobile sections — `100vh` is wrong under mobile browser chrome.
9. Never horizontally scroll the page to show a wide table; make `SpecTable` stack to `<dl>` rows below `sm`.
10. Font sizes never go below 13px. Ever.

---

## 5. Buttons — exact specification

`src/components/ui/button.tsx`, built with `cva` + `@radix-ui/react-slot`, following the
`nextcountry_portfolio/src/components/ui/button.tsx` pattern.

### 5.1 Base classes

```
inline-flex items-center justify-center gap-2 whitespace-nowrap
rounded-[--radius] text-btn cursor-pointer select-none
transition-all duration-[--dur] ease-[--ease-brand]
focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[--teal] focus-visible:ring-offset-2
active:scale-[.98]
disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed
[&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:pointer-events-none
```

`cursor-pointer` is explicit because Tailwind v4 / modern resets give `<button>` `cursor: default`.

### 5.2 Variants

| Variant | Rest | Hover | Active | Use |
|---|---|---|---|---|
| `primary` | `bg-[--teal] text-[--ivory]` | `bg-[--teal-800] -translate-y-0.5 shadow-[--shadow-md]` | `translate-y-0 scale-[.98]` | Main CTA |
| `gold` | `bg-[--gold] text-[--teal-900]` | `bg-[--gold-600] -translate-y-0.5 shadow-[--shadow-md]` | same | Secondary emphasis, on teal sections |
| `outline` | `border border-[--teal] text-[--teal] bg-transparent` | fill-sweep → `text-[--ivory]` | same | Elegant default |
| `ghost` | `text-[--teal] bg-transparent` | `bg-[--line-soft]` | same | Toolbars, tertiary |
| `link` | `text-[--teal] p-0 h-auto normal-case tracking-normal` | gold underline grows L→R | — | Inline text links |
| `whatsapp` | `bg-[--whatsapp] text-white` | `brightness-95 -translate-y-0.5 shadow-[--shadow-md]` | same | Order CTA |
| `icon` | `bg-white border border-[--line] text-[--ink-2]` | `border-[--teal] text-[--teal]` | same | Wishlist, close, nav |
| `inverted` | `bg-[--ivory] text-[--teal]` | `bg-white -translate-y-0.5` | same | CTA on teal sections |

**Outline fill-sweep** (the signature interaction):

```css
.btn-outline{ position:relative; overflow:hidden; z-index:0 }
.btn-outline::before{
  content:""; position:absolute; inset:0; z-index:-1;
  background:var(--teal);
  transform:scaleY(0); transform-origin:bottom;
  transition:transform var(--dur-slow) var(--ease-brand);
}
.btn-outline:hover::before{ transform:scaleY(1) }
```

**Link underline grow:**

```css
.btn-link::after{
  content:""; position:absolute; left:0; bottom:-2px; height:1px; width:0;
  background:var(--gold);
  transition:width var(--dur) var(--ease-brand);
}
.btn-link:hover::after{ width:100% }
```

### 5.3 Sizes

| Size | Height | Horizontal padding | Icon-only | Use |
|---|---|---|---|---|
| `sm` | `h-10` (40px) | `px-5` | `size-10` | Dense toolbars, chips |
| `md` *(default)* | `h-12` (48px) | `px-7` | `size-12` | Standard |
| `lg` | `h-14` (56px) | `px-9` | `size-14` | Section CTAs, PDP order |
| `xl` | `h-[60px]` | `px-11 text-[15px]` | — | Hero CTA |

### 5.4 Extra props

- `loading` — swaps the leading icon for a spinner, sets `aria-busy`, keeps the label so there is
  no layout shift, and disables interaction.
- `fullWidth` — `w-full`. All primary CTAs are `fullWidth` below `sm`.
- `asChild` — Radix `Slot`, so `<Button asChild><Link …/></Button>` renders a real anchor.
  Use this for every navigational button; never `onClick={() => router.push()}`.

### 5.5 Button content rules

- Sentence-case the *source* string, let `text-btn` uppercase it via CSS, so screen readers read
  normal words.
- Verb-first labels: "Shop sharee", "Order on WhatsApp", "View lookbook". Never "Click here".
- Max two buttons per section CTA block; one of them must be `outline` or `link`.

---

## 6. Component specifications

### 6.1 ProductCard

```
Wrapper      group relative
Image        aspect-[3/4] overflow-hidden bg-[--ivory]
             next/image fill object-cover
             sizes="(max-width:639px) 50vw, (max-width:1023px) 33vw, 25vw"
Hover (lg)   image scale-105 over 700ms ease-brand
             images[1] cross-fades in over 500ms
Badges       top-left, stacked gap-1.5
             New      → bg-[--gold-100] text-[--gold-700]
             Sold out → bg-[--ink-5] text-[--ink-1]
Wishlist     top-right, size-10 icon button
             always visible below lg; opacity-0 → group-hover:opacity-100 at lg+
Body         mt-4
Title        text-h4 line-clamp-2 text-[--teal]
Meta         text-body-sm text-[--ink-3] mt-1   (fabric)
Price row    mt-2 flex items-baseline gap-2
             text-price-sm text-[--teal]
             comparePrice → line-through text-[--ink-4] text-[13px]
Swatches     mt-3, max 4 dots + "+N"
```

**Markup rule:** the whole card is one `<Link>`; the wishlist button is a **sibling**, absolutely
positioned above it. Never nest a `<button>` inside an `<a>` — it is invalid HTML and breaks
keyboard navigation.

### 6.2 Inputs

```
Base      h-12 w-full px-4 bg-white border border-[--line] rounded-[--radius]
          text-[15px] text-[--ink-1] placeholder:text-[--ink-4]
          transition-colors duration-[--dur]
Focus     border-[--teal] ring-2 ring-[--teal]/15 outline-none
Error     border-[--danger] ring-2 ring-[--danger]/12
Disabled  bg-[--line-soft] text-[--ink-4] cursor-not-allowed
Label     text-body-sm font-medium text-[--ink-2] mb-2 block
Helper    text-[13px] text-[--ink-3] mt-1.5
Error msg text-[13px] text-[--danger] mt-1.5   (linked via aria-describedby)
Textarea  min-h-[140px] py-3 (no fixed height)
```

Required fields get a gold `*` after the label, plus `aria-required`.

### 6.3 Badges & chips

| | |
|---|---|
| Badge | `h-7 px-3 text-[11px] uppercase tracking-[0.12em] rounded-[--radius] inline-flex items-center` |
| Filter chip | same, but `rounded-full`, `border border-[--line]`, selected → `bg-[--teal] text-[--ivory] border-[--teal]` |
| Removable chip | adds a `size-4` X at `ml-1.5`, whole chip is the button, `aria-label="Remove <filter>"` |

### 6.4 Cards & surfaces

Default card: `bg-white border border-[--line] rounded-[--radius] p-6 lg:p-8`.
**No shadow by default.** Elevation is reserved for overlays (dropdowns, drawers, toasts) and
hovering buttons. This brand reads premium through whitespace and hairlines, not drop shadows.

### 6.5 SectionHeading

Composed as `Eyebrow → h2 → optional lead paragraph`, with an optional right-aligned CTA at `lg+`.

```tsx
<div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
  <div className="max-w-[640px]">
    <Eyebrow>New arrivals</Eyebrow>
    <h2 className="text-h2 mt-3 text-[--teal]">Woven for the season</h2>
    <p className="text-body-lg mt-4 lg:mt-5 text-[--ink-2]">…</p>
  </div>
  <Button variant="link" asChild><Link href="/shop">View all</Link></Button>
</div>
```

`Eyebrow` renders `text-eyebrow text-[--gold-700]` with a 24px gold hairline before the text
(`before:w-6 before:h-px before:bg-[--gold]`) that draws `scaleX 0→1` on reveal.

### 6.6 Drawers & dialogs

- Mobile nav: full-screen, slides from the right, 400ms ease-brand, links stagger in at 40ms.
- Filter drawer: bottom sheet below `sm` (max 85dvh, drag handle), right panel at `sm+`.
- Overlay `bg-[--teal-900]/40 backdrop-blur-[2px]`.
- Both: focus trap, `Esc` to close, body scroll lock, focus restored to the trigger on close.

### 6.7 Footer

Teal-900 background, ivory text, gold hairline dividers.
Columns at `lg`: Shop · Company · Help · Connect. Collapses to accordions below `sm`.
Wordmark (`wordmark-white.svg`) top-left, newsletter form top-right, payment/delivery note and
copyright in a bottom bar separated by `border-t border-white/10`.

---

## 7. Motion tokens

| Token | Value | Use |
|---|---|---|
| `--dur-fast` | 200ms | Colour, border, opacity on small UI |
| `--dur` | 300ms | Buttons, inputs, chips |
| `--dur-slow` | 600ms | Fill sweeps, overlays |
| Reveal | 800ms | Scroll reveals (GSAP default) |
| Image reveal | 1200ms | Hero clip-path, parallax |
| `--ease-brand` | `cubic-bezier(.22,1,.36,1)` | Everything entering |
| `--ease-in-out` | `cubic-bezier(.65,0,.35,1)` | Anything leaving or looping |

**Nothing exceeds 1.2s.** No springs, no bounce — this brand does not bounce.
Full animation inventory and the mandatory `prefers-reduced-motion` gate: `IMPLEMENTATION_GUIDE.md` §8.

---

## 8. Accessibility floor

- Contrast: body ≥ 4.5:1, large text ≥ 3:1, UI borders ≥ 3:1.
- Visible focus ring on **every** interactive element —
  `focus-visible:ring-2 ring-[--teal] ring-offset-2`. Never `outline: none` without a replacement.
- Tap targets ≥ 44×44px.
- Every image has a meaningful `alt`; decorative images get `alt=""`.
- Icon-only buttons have `aria-label`.
- Skip-link to `#content` as the first focusable element.
- Form errors are text, linked by `aria-describedby`, and never signalled by colour alone.
- `prefers-reduced-motion` honoured globally.

---

## 9. Enforcement

```bash
# no raw hex in components
grep -rE "#[0-9a-fA-F]{6}" src/components src/app --include=*.tsx

# no rogue font sizes outside the scale
grep -rE "text-\[[0-9]+px\]" src/components src/app --include=*.tsx

# no rounded corners beyond the system
grep -rE "rounded-(md|lg|xl|2xl|3xl)" src/components src/app --include=*.tsx
```

All three should return nothing (or only `globals.css` and `ui/` primitives). Wire them into a
pre-commit hook once the build settles.
