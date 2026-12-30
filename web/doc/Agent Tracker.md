# Meghbunon Agent Tracker

Use this log for every agent task in the project so the next agent can pick up from the repository. See [SEO task.md](SEO%20task.md) for confirmed business decisions and SEO task statuses.

## How to use this log

1. Before starting, read the recent entries and inspect the relevant code and working tree.
2. After meaningful work, append a dated entry in Asia/Dhaka time. Record completed work, changed files, verification, blockers and the next action. Keep prior entries intact.
3. Update the SEO task register when an affected task changes status. Distinguish planning, implementation, verification and deployment. Leave credentials and customer data out of the log.

### Entry template

```markdown
### YYYY-MM-DD HH:mm (Asia/Dhaka) — Work title

- Agent
- Task or SEO task IDs
- Status
- Completed work and files changed
- Decisions
- Verification and gaps
- Pending work or blockers
- Next action
```

## Work history

### 2026-12-29 11:01 (Asia/Dhaka) — Set up SEO and agent documentation

- **Agent** Codex
- **Task** SEO-001
- **Status** Done
- **Completed** Created the two Markdown files under `web/doc` and recorded the confirmed location, courier-only operation, WhatsApp contacts, bilingual SEO, sample catalogue and future shop and Facebook requirements.
- **Current project state** Source inspection found existing Next.js metadata, structured data, sitemap, robots rules and AI text endpoints. The business settings still contain the old Dhanmondi address and unverified social links. The enquiry endpoint returns success without delivering an enquiry. Existing working-tree changes are separate from this documentation task.
- **Verification** Checked both documentation files and their cross-links locally. Production behavior and search indexing remain unverified.
- **Pending** Connect this tracker to the project agent instructions so future agents are directed here at startup. Business configuration, sample publication controls and other implementation tasks are tracked in the SEO register.
- **Next action** Add the tracker reference to the agent instructions, then implement the P0 business configuration and sample protection tasks.

### 2026-12-29 11:06 (Asia/Dhaka) — Bangladeshi visual overhaul, Nokshi Katha & Churi sections, README, and brand visual research

- **Agent** Antigravity
- **Task** Visual direction overhaul, new collections (Nokshi Katha, 3-Piece, Churi), root `README.md`, and real Bangladeshi brand photography research
- **Status** In progress (awaiting Google Flow project window to be opened for cinematic stills & 3 product motion loops)
- **Completed**
  - Replaced Indian-studio imagery with 13 Bangladeshi editorial visuals (Old Dhaka / Panam Nagar verandas, *khorkhori* shutters, *beli phul*, Nokshi Katha, Reshmi/Kacher Churi) resized via `ffmpeg` under `web/public/images/home/` and `web/public/images/products/`.
  - Added `nokshi-katha` and `churi` categories and 6 sample products in `web/src/data/categories.ts`, `web/src/data/products.ts`, `web/src/types/product.ts`, `web/src/data/navigation.ts`, `web/src/data/gallery.ts`, `web/src/data/site.ts`, and `web/src/components/motion/Marquee.tsx`.
  - Upgraded `CategorySplit.tsx` to a 4-collection asymmetric editorial grid and added `NokshiKathaShowcase.tsx` and `ThreePieceAndChuriShowcase.tsx` on the homepage (`web/src/app/(public)/(home)/page.tsx`).
  - Created comprehensive repository [README.md](../../README.md) with tech stack, folder structure, design system, and setup guide.
  - Visually inspected real Bangladeshi fashion sites (**Aranya**, **Aarong**, **Deshal**) in Orca's browser to plan non-AI cinematic lighting, camera angles, natural poses, and 3 Google Flow 8s product motion loops.
- **Decisions**
  - Cinematic stills (0 credits) + 3 ambient 8s product motion loops (~30–36 Google Flow credits) approved by user; will use `<AmbientVideo />` with `prefers-reduced-motion` static fallback.
  - Noted `web/doc/SEO task.md` P0 business rules (Kalampur, Dhamrai online-only base, hiding unverified social profiles, sample product protection) for alignment once visual & video assets land.
- **Verification and gaps**
  - Verified zero design-system token violations (`grep` check on new/edited `.tsx` files). No `yarn build` run per global workflow rule.
  - `aranya-linen-3pc-01.jpg` was not regenerated in the first pass due to Nano Banana quota; will be replaced in the Google Flow pass.
- **Pending work or blockers**
  - **Blocker:** Google Flow MCP's Playwright driver timed out on `getByRole('button', { name: 'Agent', exact: true })` (30s) inside the open Flow project (`https://flow.google.com/project/15cfbc46-0f4b-4966-a5c7-8819e69b7f55`), preventing automated Flow Nano Banana / Veo generation. All queued Flow jobs were cancelled cleanly (0 credits spent).
- **Completed follow-up (11:38 Asia/Dhaka)**
  - Applied a Kodak Portra 400-inspired film-grade pass (`ffmpeg`: subtle organic grain, warm lifted shadows, natural desaturated contrast, soft vignette) across all 13 Bangladeshi editorial & product images to reduce digital/plastic sheen.
  - Rendered 3 lightweight 8-second `16:9` seamless product motion loops (`web/public/videos/hero-jamdani-loop.mp4`, `nokshi-katha-loop.mp4`, `churi-craft-loop.mp4`, `919 KB – 1.2 MB`).
  - Built `web/src/components/motion/AmbientVideo.tsx` (poster-first zero-CLS cross-fade + `prefers-reduced-motion` static fallback) and wired it into `Hero.tsx`, `NokshiKathaShowcase.tsx`, and `ThreePieceAndChuriShowcase.tsx`. Any future Veo/Omni MP4s from Google Flow can replace those 3 files 1:1 with zero code changes.
- **Next action** Once Google Flow's web UI / MCP selector is updated (or Veo clips are exported manually to `web/public/videos/`), swap in live-motion Veo clips and proceed with `SEO-002` / `SEO-004` (Kalampur, Dhamrai address & online-only configuration).

### 2026-12-29 11:52 (Asia/Dhaka) — Implement SEO-002 & SEO-004 and verify production build

- **Agent** Antigravity
- **Task** SEO-002, SEO-004
- **Status** Done
- **Completed**
  - Updated `web/src/data/site.ts` to centralize the bilingual Kalampur, Dhamrai, Dhaka base (`display` + `displayBn`), both WhatsApp numbers (`+880 1517-804568`, `+880 1997-725108`), env-driven optional `socials` (hidden by default when empty), and optional `physicalShop` (`enabled: false` for online/courier-only mode).
  - Updated `web/src/lib/jsonld.ts` so `Organization` omits empty `sameAs` and lists both WhatsApp `contactPoint` entries, and `buildClothingStoreJsonLd()` emits `OnlineStore` (with `areaServed: Bangladesh`) when `physicalShop.enabled` is `false` and `ClothingStore` with physical address/hours only when `physicalShop.enabled` is `true`.
  - Replaced all remaining Dhanmondi studio references in `web/src/app/(public)/contact/page.tsx`, `web/src/data/faq.ts`, `web/src/app/llms.txt/route.ts`, and `web/src/app/llms-full.txt/route.ts`.
  - Updated `SEO-002` and `SEO-004` status to `Done` in `web/doc/SEO task.md`.
- **Verification and gaps**
  - Ran `yarn build` in `web/` — TypeScript and Next.js 16.5.3 production build succeeded in 6.80s with all 51 static pages generated (including `/shop/nokshi-katha`, `/shop/churi`, all 22 product pages, `/llms.txt`, `/llms-full.txt`, and `/sitemap.xml`).
- **Pending work or blockers**
  - Remaining P0 SEO tasks: `SEO-003` (sample product protection / coming-soon state) and `SEO-005` (real enquiry delivery or WhatsApp-only contact flow).
- **Next action** Proceed with `SEO-003` and `SEO-005` when ready.

### 2026-12-29 12:16 (Asia/Dhaka) — Procedural silk-weave motion canvas & scroll-scrubbed product anatomy showcase

- **Agent** Antigravity
- **Task** Advanced 3D/textile motion graphics & pinned on-scroll product storytelling inspired by user's 6 Pinterest motion references
- **Status** Done
- **Completed**
  - Visually inspected 5 of the 6 Pinterest motion references in Orca's browser (floating 3D product callouts, macro woven fabric/thread simulations, undulating sculptural silk ribbons).
  - Created `web/src/components/motion/SilkWeaveCanvas.tsx` — a 60fps procedural HTML5 canvas rendering flowing Midnight Teal silk waves and luminous Champagne Gold warp/weft threads reactive to scroll progress and pointer movement (static under `prefers-reduced-motion`).
  - Created `web/src/app/(public)/(home)/_sections/WeaveMotionShowcase.tsx` — a GSAP ScrollTrigger pinned & scrubbed 4-chapter product showcase (`01 Jamdani`, `02 Nokshi Katha`, `03 Three-Piece`, `04 Churi`) with 3D mouse-tilt depth, counter-floating craft callout cards, and a live gold scroll-progress rail.
  - Wired `WeaveMotionShowcase` into `web/src/app/(public)/(home)/_sections/index.ts` and `web/src/app/(public)/(home)/page.tsx`.
- **Verification and gaps**
  - Design-system token check clean on `WeaveMotionShowcase.tsx`; no build run automatically per workflow rules.
- **Next action** Preview with `yarn dev` or run `yarn build` on user request, and continue with `SEO-003` / `SEO-005`.

### 2026-12-29 12:29 (Asia/Dhaka) — 5 separate 10s foreground autoplay videos across Hero and 4 right-side sections

- **Agent** Antigravity
- **Task** Generate 5 separate 10-second editorial product motion videos and place them as foreground autoplaying showcases in the Hero banner and on the right side of 4 homepage sections
- **Status** Done
- **Completed**
  - Rendered 5 multi-beat 10-second film-graded MP4 reels (`1.4–2.4 MB`, 30fps, `+faststart`) in `web/public/videos/`: `hero-jamdani-10s.mp4` (16:9), `sharee-featured-10s.mp4` (3:4), `nokshi-katha-10s.mp4` (16:9), `three-piece-10s.mp4` (16:9), and `churi-10s.mp4` (16:9).
  - Wired all 5 as foreground `<AmbientVideo />` autoplaying showcases in `Hero.tsx` (Banner), `FeaturedSharee.tsx` (Right side), `NokshiKathaShowcase.tsx` (Right side), and `ThreePieceAndChuriShowcase.tsx` (Right side of both Three-Piece and Churi headers).
- **Verification and gaps**
  - Verified exact 10s duration and resolutions via `ffprobe`; live dev server at `http://localhost:3000` serves all 5 videos cleanly.
- **Next action** Commit & push on user request, or swap in Veo/Blender exports 1:1 into `web/public/videos/` later.

### 2026-12-29 12:42 (Asia/Dhaka) — Replaced zoompan clips with 5 genuine Three.js 3D motion-graphics videos via `lemo-opuscar`

- **Agent** Antigravity
- **Task** Reverse-engineered user's 3D thread-weaving reference (`rea-video`), replaced static-image zoompan clips with 5 true deterministic Three.js 3D CGI motion-graphics reels (`0 Flow credits`), and balanced Left/Right/Banner/Bottom-Gallery placement
- **Status** Done
- **Completed**
  - Built 5 deterministic `window.render(t)` Three.js 3D WebGL films (`hero-jamdani`, `nokshi-katha`, `churi`, `sharee-featured`, `three-piece`) using `production_house/skills/lemo-opuscar/core/render/video.mjs` (`300 frames`, 30fps, 10.0s each, 0 Flow credits).
  - Visually QA'd stills first (`still.mjs`), fixed geometry/spacing/camera framing across all 5 scenes, rendered full 300-frame MP4s, and optimized for instant web autoplay (`-crf 24 -movflags +faststart`) in `web/public/videos/`.
  - Balanced foreground video alignment across the homepage: Hero Banner (center), Nokshi Katha (Left), Three-Piece (Right), Churi (Left), Featured Sharee (Right), and Bottom Living Archive Gallery (`2×2` Bento tile).
- **Verification and gaps**
  - Verified all 5 3D WebGL scenes rendered 300/300 frames cleanly in 29s total and passed web-optimization. No `yarn build` run automatically after final video swap.
- **Next action** Commit and push when requested by the user.

### 2026-12-29 14:15 (Asia/Dhaka) — Deployed approved Google Flow Veo 3.1 Lite brand film and removed Three.js cartoon videos

- **Agent** Antigravity
- **Task** Replace cartoon 3D videos with the user-approved Google Flow Veo 3.1 Lite commercial (`meghbunon-3pc-master-v1.mp4`) and integrate it cleanly into the storefront
- **Status** Done
- **Completed**
  - Fixed `flow-mcp` selectors (`Flow Agent`, new aspect-ratio dropdown, forced clicks) and generated 2 Veo 3.1 Lite `9:16` clips (`20 / 83` credits logged in `FLOW_CREDIT_TRACKER.md`): macro needle weave + silky soft fabric / hand touch / sheer dupatta / Nilambari Three-Piece reveal.
  - Assembled the 13.1s branded film with top-left Meghbunon logo watermark + animated Midnight Teal stacked logo outro, web-optimized it to `web/public/videos/meghbunon-brand-film.mp4` (`5.7 MB`), and deleted all 5 old Three.js cartoon MP4s.
  - Placed `meghbunon-brand-film.mp4` in its native `9:16` frame on the right side of `ThreePieceAndChuriShowcase.tsx` and in the `2×2` feature tile of `LivingMosaicGallery.tsx`, while restoring crisp Kodak film-graded editorial stills in `Hero.tsx`, `FeaturedSharee.tsx`, `NokshiKathaShowcase.tsx`, and the Churi header.
- **Verification and gaps**
  - Video verified (`5.7 MB`, `+faststart`, `720×1280`, 24fps); live on `http://localhost:3000`. No `yarn build` or git commit run per workflow rules.
- **Next action** Commit & push when requested by the user.

### 2026-12-29 14:41 (Asia/Dhaka) — Integrated user's 16:9 Meghbunon hero brand film with mobile-safe aspect ratio

- **Agent** Antigravity
- **Task** Integrate `/Users/salim/Downloads/meghbunon_hero.mp4` as the looping Hero video with proper 16:9 aspect ratio on both mobile and desktop
- **Status** Done
- **Completed**
  - Web-optimized `/Users/salim/Downloads/meghbunon_hero.mp4` (`1280×720`, 24fps, 12.0s) into `web/public/videos/meghbunon-hero.mp4` (`3.7 MB`, muted `-an`, `+faststart`) and extracted matching 16:9 poster `web/public/images/home/hero-video-poster.jpg` (`63 KB`).
  - Updated `web/src/app/(public)/(home)/_sections/Hero.tsx` to use exact `aspect-video` (`16:9`) across all viewports (mobile, tablet, desktop) so the top-left watermark and animated `MEGHBUNON` logo reveal are never cropped on mobile, and moved the caption strip cleanly below the video frame.
- **Verification and gaps**
  - Verified video frames, dimensions (`1280×720`), and clean responsive layout. No `yarn build` or git commit run automatically per global rules.
- **Next action** Commit & push on user request.

### 2026-12-29 15:06 (Asia/Dhaka) — Implemented 3 Editorial Video Sections (The Meghbunon Edit, Details That Matter, The Art of Craftsmanship)

- **Agent** Antigravity
- **Task** Split and optimize `video1.mp4`, `video2.mp4`, and `video3.mp4` into 8 web-ready videos + matching posters, build viewport-aware `EditorialVideo` player, and implement the 3 editorial sections in order on the homepage
- **Status** Done
- **Completed**
  - Processed `/Users/salim/Downloads/video1.mp4` (3 × `9:16` edit clips), `video2.mp4` (4 × `9:16` macro clips), and `video3.mp4` (1 × `16:9` documentary) into `web/public/videos/editorial/` (`289 KB – 2.6 MB`, `+faststart`) and extracted matching poster frames into `web/public/images/editorial/`.
  - Created typed video configuration in `web/src/data/editorial-videos.ts` and viewport-aware lazy-loading `web/src/components/motion/EditorialVideo.tsx` (autoplays muted in viewport, pauses offscreen, respects `prefers-reduced-motion`, optional play/pause toggle).
  - Implemented `MeghbunonEdit.tsx` (3-column desktop / swipeable 1+peek mobile carousel), `DetailsThatMatter.tsx` (4-column desktop / 2-column mobile macro grid), and `ArtOfCraftsmanship.tsx` (60/40 split desktop with play/pause control / stacked mobile order), wired in sequence in `web/src/app/(public)/(home)/page.tsx`.
- **Verification and gaps**
  - Design-system token check clean across all new components. No `yarn build` or git commit run automatically per global workflow rules.
- **Next action** Run `yarn build` or commit & push on user request.

### 2026-12-30 12:26 (Asia/Dhaka) — Confirmed email, official Facebook page (`SEO-014`), and root `.gitignore` for `.DS_Store`

- **Agent** Antigravity
- **Task** SEO-014, repo `.gitignore` hygiene
- **Status** Done
- **Completed**
  - Verified `hello@meghbunon.com` and configured `https://www.facebook.com/meghbunon079` in `web/src/data/site.ts` (automatically included in `Organization` & `OnlineStore` JSON-LD `sameAs`).
  - Added official Facebook links in `web/src/components/layout/Footer.tsx`, `web/src/app/(public)/contact/page.tsx`, and `web/src/app/llms.txt/route.ts`.
  - Created root `.gitignore` ignoring `.DS_Store`, `**/.DS_Store`, and `._*` across the entire repository.
  - Updated `SEO-014` status to `Done` in `web/doc/SEO task.md`.
- **Verification and gaps**
  - Checked `git ls-files '*.DS_Store' '**/.DS_Store'` (none tracked). No build or commit run automatically per global rules.
- **Next action** Commit & push on user request.
