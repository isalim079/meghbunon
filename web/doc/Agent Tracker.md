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
