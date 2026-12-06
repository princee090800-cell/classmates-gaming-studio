# BUILD LOG — Classmates Gaming Studio

## Chunk 1 — Scaffold (2026-12-06 ~13:46 IST)
- Created `~/workspace/classmates-gaming-studio/` fresh.
- Copied proven MegaGamerz setup: package.json (Next 14.2.18, React 18, TS, Tailwind 3, GSAP, lucide-react), next.config.js (static export + custom image loader, basePath `/classmates-gaming-studio` only when GITHUB_PAGES=true), tsconfig, postcss, imageLoader.
- `npm install` clean: 106 packages added in 21s.

## Chunk 2 — Config + design system
- `src/config/business.ts`: central config with verified/unverified flags, both branches, advertised specs/offers, 6 games, WhatsApp message builder.
- Tailwind palette: navy #18283D, olive #727D58, cream #F5F2E8, clay #B88C76, sage #DCE3D4, warm white #FDFCFA. Fonts: Barlow Condensed / Manrope / IBM Plex Mono via next/font.
- globals.css: masked headline reveal, fade-ups, press-start intro, reduced-motion support, pixel pattern.

## Chunk 3 — Images (12, all generated)
- hero-peripherals, station, squad, duo, lounge, social-preview + 6 hardware shots (monitor, keyboard, mouse, headset, pc, chair). All WebP, total 3.7 MB. Warm cream/olive/navy, no neon, no text in images.
- favicon.svg: pixel-grid wordmark tile.

## Chunk 4 — Components + all 14 routes
- Nav: sticky cream header; mobile menu rendered OUTSIDE header, fixed full-screen solid navy, z-90, no backdrop-blur (MegaGamerz lesson).
- Footer, Reveal (IntersectionObserver), SectionHeading, TrustStrip (no review count), FinalCta.
- BookingFlow: 5-step enquiry (experience → session → details → review → arcade-ticket player pass "BOOKING REQUEST — NOT CONFIRMED") → WhatsApp deep link with brief's exact message format + call + copy summary. Cost estimate only for advertised PC combos.
- HardwareShowcase: 6-step loadout with annotation lines, no invented specs.
- Routes: / (full homepage, 15 sections incl. ≤1.3s Press Start intro, sessionStorage once, reduced-motion aware), /studio, /gaming, /setups, /games (search + genre/platform/age filters + detail modal + availability enquiry), /pricing (tickets + calculator using advertised rates only), /booking, /squad-booking, /gallery (concept illustrations captioned), /community, /events (honest empty state), /about, /contact (both branches + lazy map), /privacy.
- sitemap.ts, robots.ts, README.md, .env.example, VERIFICATION.md.

## Chunk 5 — Verification (2026-12-06)
- `npx tsc --noEmit`: PASS (exit 0).
- `npm run build`: PASS, 19/19 static pages, all 14 routes in the table.
- `out/`: all 14 routes present as flat `.html` files (Next static-export
  default; GitHub Pages + Vercel serve `/about` → `about.html` clean URLs,
  same pattern as the live MegaGamerz site).
- Local smoke test (python http.server): `/` 200, sitemap/robots 200, all
  images 200; content checks PASS — "Game On.", "5.0 on Google",
  wa.me/918655166496 on /booking, "Enquire for current rates" on /pricing,
  "No events announced yet" on /events, concept-illustration caption on
  /gallery, "Indralok" on home, "Counter-Strike 2" on /games, zero
  occurrences of review counts 316/319/244 anywhere.
- GitHub Pages build QA: first `GITHUB_PAGES=true`-only build left image
  srcs unprefixed (custom loader needs NEXT_PUBLIC_BASE_PATH at build time).
  Rebuilt with `GITHUB_PAGES=true NEXT_PUBLIC_BASE_PATH=/classmates-gaming-studio`:
  PASS — image srcs now `/classmates-gaming-studio/images/*.webp`.
  Local build restored afterwards (out/ is the plain local build).
- NOT verified: no headless browser is available in this environment, so the
  390px mobile-menu render test and console-error check could not be run.
  Mitigations in place: menu is fixed full-screen solid navy outside the
  header (z-90, no backdrop-blur), body overflow-x hidden, fluid clamp type.
  Parent should run the 390px check in the live browser before publishing.
