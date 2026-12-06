# Classmates Gaming Studio — GAME ON. TOGETHER.

Premium light-mode flagship website for Classmates Gaming Studio, Branch 1,
Bhayandar East, Maharashtra. Next.js 14 + React 18 + TypeScript + Tailwind CSS,
static export (`output: "export"`), GSAP-free CSS/SVG animation (no 3D, no WebGL).

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static export to out/
npm run typecheck  # tsc --noEmit
```

## Publish

- **GitHub Pages (project site):** `GITHUB_PAGES=true NEXT_PUBLIC_BASE_PATH=/classmates-gaming-studio npm run build` — both
  env vars are required: `GITHUB_PAGES` sets basePath/assetPrefix for `_next`
  assets, `NEXT_PUBLIC_BASE_PATH` prefixes `next/image` srcs via the custom
  loader (`src/lib/imageLoader.ts`). A build with only `GITHUB_PAGES=true`
  leaves image srcs unprefixed (caught in QA, fixed).
- **Vercel / any static host:** plain `npm run build`, serve `out/`.

## Business configuration

All business facts live in `src/config/business.ts` — phone, WhatsApp, branches,
Google listing, Instagram, advertised specs/offers, game list, and the
verified/unverified flags. Edit that one file to update rates or details.

## What is NOT built (by design)

- No real booking backend / admin dashboard — the site is an enquiry flow
  (WhatsApp deep link + call). No availability is simulated.
- No Instagram API integration — the official profile is linked; no tokens.
- No testimonials, tournaments or events — none are confirmed (see
  VERIFICATION.md).

## Verification status

See `VERIFICATION.md` — what is verified, what is advertised (Instagram
flyers), and what is unverified and therefore labelled or hidden on-site.
