# Cosmic Creative Portfolio

## Current state

Light-theme portfolio flow is updated and verified in headless Chrome across desktop (`1672×941`, `1440×900`), tablet (`768×1024`), and mobile (`390×844`). Features include:
- Compact sticky glassmorphism navigation capsule (`Home`, `About`, `Projects`, `Contact`) with scroll-spy highlighting and automatic sky-glass to light-quartz transition (`.is-light-surface`), using calm cobalt active highlights (`--studio-cobalt-deep`) on light surfaces.
- `heroref.png`-harmonized hero palette and props: serene cyan-to-azure-to-periwinkle `View Work` glass prism without nested play badge dot, dark-indigo `MailOutline` on frosted `Contact` CTA, periwinkle-indigo `ClapperboardIcon`, ice-azure/periwinkle `FilmStripInner` glass tile, soft pearlescent `SparkleBurst`, subtle rose/coral restricted to the astronaut chest badge and softened `BrandP` dot, balanced left/right non-clickable ambient role annotations (`Content Creator` mid-left, `Video Editor` upper-right; single centered horizontal row on mobile `<= 640px`), enlarged mobile astronaut overlapping the bottom edge of `PRAKASH A`, and 16 `3–5.5px` micro-particles (`SpaceParticles`, `9` visible on mobile) driven by stage-normalized dual springs (`stageFast` + `stageTrail`) with per-particle `useSpring` C1 smoothstep repulsion and orbit wake.
- Seamless scroll-linked bottom cloud fadeout transitioning into the light-theme editorial studio flow (`#f6f8fc` whisper-quiet `48px` vellum base grid + `180px` grain + sticky viewport-bounded Optical Drafting Aperture revealing a scroll-locked `96px` Studio Cobalt blueprint/twill & `16px` dot-matrix around the cursor on fine-pointer desktop), clean single `16px`-radius showcase frame for `astronaut-celebration.gif`, concise anti-slop copy, 4 hairline-ruled `Disciplines` index rows (`01`–`04`), 2-column typographic `Tools` index, calm `#projects` slot framing `astronaut-coding.gif` with an `Availability & contact` link, and calm `#contact` + colophon (`Prakash A` · `Video Editor & Motion Designer`).
- Clean hierarchical organization of source masters under `source-assets/`, optimized runtime WebP/GIF assets under `public/assets/{sky,lighting,mountains,clouds,typography,astronaut}/`, and modular components under `src/components/{nav,hero,about,shared}/`.

## Identity and professional information

PRAKASH A presents video editing, motion graphics, visual design, and creative technology. Hero badges highlight "Video Editor" and "Content Creator." Real project reels, client credits, résumé timeline, and direct contact handles remain to be supplied by the owner; no fabricated metrics or client numbers are used anywhere in the UI.

## Visual direction and references

- `source-assets/references/heroref.png` (1672 × 941) governs hero hierarchy, sky palette, depth, lighting, typography, glass UI, astronaut, and prop placement.
- `source-assets/sky/sky.png` (1672 × 941) and `source-assets/references/Full_Floating_Island_Landscape.png` serve as offline visual references.
- **Overall palette & light theme rule**: Blue sky remains dominant in the hero with upper-right golden sunlight bloom, soft pastel clouds, and periwinkle/ice-azure glass props faithful to `heroref.png` (keeping warm rose/coral restricted to the astronaut's tiny chest button and softened `BrandP` dot). Lower portfolio sections use a crisp **light editorial studio palette** (`#f6f8fc` porcelain-white textured surface, subtle `48px`/`16px` vellum base grid + archival paper grain + cursor-revealed `96px` Studio Cobalt optical drafting blueprint, `#141c33` / `#3a4663` / `#64728e` neutral ink hierarchy, and `#2563eb` Studio Cobalt as the single daylight accent).

## Asset inventory

### Source masters (preserved outside runtime bundle under `source-assets/`)

| Paths | Inspection and use |
| --- | --- |
| `source-assets/sky/` (`sky.png`, `Sky_{Bright,Cinematic}_Original.png`, `Sky_{Cloudscape,Minimal}_Sunlight.png`, `4K`/`8K` upscaled) | Opaque RGB skies (1672 × 941 through 7680 × 4320). Preserved masters. |
| `source-assets/lighting/Sunrise_Glow_RGBA.png` | Transparent corner lighting overlay, 1774 × 887. |
| `source-assets/mountains/` (`Floating_Islands_and_Mountains_RGBA.png`, `Mountain_Panorama_With_Sky.png`) | Source terrain masters (1774 × 887 & 1931 × 814). |
| `source-assets/clouds/` (`Atmospheric_Haze_RGBA.png`, `Cloud_Bank_{A,B}_RGBA.png`, `cloud_01.png`–`cloud_06.png`) | Source transparent cloud and haze masters. |
| `source-assets/astronaut/` (`astronaut1.png`, `astroutgif.gif`, `Astronaut_Cloudside_Idea_Celebration.gif`, `Astronaut_Floating_Island_Coding_Loop.gif`) | Approved astronaut pose (`1254 × 1254`), hero floating GIF (`313 × 627`), About celebration GIF (`384 × 256`, 16 frames @ 100 ms), and Projects floating-island coding loop GIF (`362 × 362`, 12 frames @ 220 ms). |
| `source-assets/typography/d68ec358-d8ae-48f4-ab1d-c82c8c111067.png` | Source 3D glossy `PRAKASHA` artwork (1672 × 941). |
| `source-assets/references/` (`heroref.png`, `Full_Floating_Island_Landscape.png`, `hero-desktop.png`, `README.txt`) | Offline composition references and production notes. |
| `source-assets/web-optimized/` | Pre-converted WebP backups preserved outside runtime `public/assets/`. |

### Production runtime assets (served cleanly from hierarchical `public/assets/` — zero raw PNGs)

- `public/assets/sky/`: `sky-desktop.webp`, `sky-mobile.webp`
- `public/assets/lighting/`: `atmospheric-haze.webp`, `sunrise-glow.webp`
- `public/assets/mountains/`: `island-left.webp`, `island-right.webp`, `mountain-right.webp`
- `public/assets/clouds/`: `bank-a.webp`, `bank-b.webp`, `cloud-01.webp`, `cloud-02.webp`, `cloud-03.webp`, `cloud-05.webp`, `cloud-06.webp`
- `public/assets/typography/`: `title-prakash.webp`, `title-a.webp`
- `public/assets/astronaut/`: `astronaut-float.gif`, `astronaut-static.webp`, `astronaut-celebration.gif`, `astronaut-celebration-static.webp`, `astronaut-coding.gif`, `astronaut-coding-static.webp`

No source MP4, MOV, or WebM was found.

## Design system and components

- **Tokens (`src/styles/tokens.css`)**: Sky, sun haze, unified Studio Cobalt daylight accent (`--studio-cobalt`, `--studio-cobalt-deep`, `--studio-cobalt-soft`), hairline tokens (`--studio-hairline`, `--studio-hairline-strong`), light-theme textured studio surface tokens (`--canvas-light-bg`, `--ink-studio`, `--ink-studio-body`, `--ink-studio-muted`, `--glass-nav-light-*`), cyan-to-periwinkle primary prism CTA (`--cta-primary-bg`), frosted quartz secondary CTA (`--cta-secondary-bg`), ice-azure/periwinkle glass tile (`--glass-tile-*`), blur radii, and z-index hierarchy (`--z-sky` through `--z-nav`).
- **Typography**: `Plus Jakarta Sans` (400–800, async preloaded with `system-ui` fallback); hero semantic `<h1>` paired with split 3D lettering (`title-prakash.webp` + `title-a.webp`); light studio sections use `400`/`500`/`600` weights with sentence-case kickers and solid `#141c33` headings.
- **Components**:
  - `src/components/nav/Navbar.tsx`: Compact sticky glassmorphism capsule (`Home`, `About`, `Projects`, `Contact`), active scroll spy, mobile drawer, and dynamic contrast shift (`.is-light-surface`) including dark-slate `BrandP` monogram transition over light surfaces.
  - `src/components/hero/Hero.tsx`: 13+ layer back-to-front parallax stage with viewport and stage-normalized dual springs (`stageFast` + `stageTrail`), scroll-driven foreground cloud lift/fadeout into `#f6f8fc`, balanced non-clickable ambient role annotations (`Video Editor` upper-right, `Content Creator` mid-left), refractive glass CTAs, and `IntersectionObserver` offscreen pause.
  - `src/components/hero/SpaceParticles.tsx`: 16 delicate `3–5.5px` (`mote`, `pearl`, SVG `glint`) micro-particles orbiting around the astronaut with per-particle `useSpring` C1 smoothstep radial repulsion, orbit-tangent wake, zero-flicker CSS ambient drift paused offscreen, and mobile `--p-left-m` / `--p-top-m` sky pocket placement (`9` mobile-visible).
  - `src/components/hero/ParallaxLayer.tsx`: GPU-accelerated parallax & zero-G float layer.
  - `src/components/about/About.tsx`: Light-theme editorial studio flow (`studio-texture-base`, `studio-texture-grain`, and sticky viewport-bounded `studio-texture-aperture` masked via `useMotionTemplate` + `tileLockY` scroll alignment), clean `16px`-radius `astronaut-celebration.gif` frame, 4 hairline-ruled `Disciplines` rows (`01`–`04`), 2-column typographic `Tools` index, `#projects` (`astronaut-coding.gif` + `Availability & contact` link), and `#contact` + colophon.
  - `src/components/shared/Icons.tsx`: Unclipped vector artwork (`BrandP`, `ClapperboardIcon` with `180×180` viewBox in periwinkle-indigo, `FilmStripInner` in ice-azure/periwinkle, `OrbitTrail`, soft `SparkleBurst`, `CreatorSparkIcon`, UI icons).

## Layout and animation

- **Desktop (`1440px`, `1672px`)**: Full-bleed sky hero framing a `min(100%, 178svh)` composition stage, seamless cloud mist dissolve into a `1120px`-centered light textured editorial studio canvas with sticky cursor-revealed `96px` Studio Cobalt Optical Drafting Aperture, asymmetric intro + `astronaut-celebration.gif` frame, 4 hairline-ruled `Disciplines` rows, and 2-column typographic `Tools` index.
- **Tablet (`768px`, `1024px`)**: Responsive scaling of islands, left/right ambient role tags, single-column `Disciplines` adaptation, and collapsible frosted menu drawer below `720px`.
- **Mobile (`390px`)**: Compact nav + drawer, enlarged astronaut (`top: 6%; left: 7%; width: 86%; height: 62%`) overlapping the bottom of `PRAKASH A`, centered horizontal role tags below boots (`top: 62.2%`), `9` non-overlapping outer-sky micro-particles, stacked celebration frame -> intro, single-column hairline `Tools` list, and `88px` `scroll-margin-top` clearance.

## Technical architecture

- React 19.2.0, React DOM 19.2.0, Motion (`motion` / `motion/react` 14.14.0), TypeScript 5.9.3, Vite 7.2/7.3.8.
- Production build (`npx tsc --noEmit` then `npx vite build`) outputs `dist/assets/index-8IErhzoc.css` (`28.30 kB` / `7.38 kB` gzip) and `dist/assets/index-BGJKZhOi.js` (`410.36 kB` / `131.68 kB` gzip) with zero TypeScript errors.

## Installed dependencies and their purposes

- `react`, `react-dom`: Component UI tree and hydration.
- `motion`: Pointer spring parallax, `useScroll` cloud dissolve transforms, `useTransform` particle proximity physics, `whileInView` About reveals, `useReducedMotion` compliance.
- `@types/react`, `@types/react-dom`, `typescript`, `vite`: Type safety and bundling.

## Asset prompts and exports

No paid API or external AI image generation was used; `astronaut-celebration-static.webp` was extracted locally via Python Pillow from the supplied `Astronaut_Cloudside_Idea_Celebration.gif` middle celebration frame (`384×256`, lossless/Q92 WebP alpha).

## Decisions, budgets and known issues

- **Superseded earlier Codex & previous dark-mode About draft**:
  - Replaced dark `#0c0e1a` About draft (undone by owner) with a **light-theme textured editorial design** (`#f6f8fc` grain + hairline grid) plus `astronaut-celebration.gif`.
  - Replaced generic blue/purple `View Work` button and uniform purple props with multi-color studio accents (Ruby Crimson, Sunlit Amber, Emerald Teal, Cobalt Indigo) and refractive glass depth without losing `heroref.png` sky cohesion.
  - Replaced `Work` active nav state on Hero homepage with `Home`, `About`, `Projects`, `Contact`.
  - Reorganized cluttered root PNG/GIF directories into `source-assets/<category>/` and `public/assets/<category>/`, removing redundant unused runtime `astronaut.png` (1.08 MB).
- **Verified in headless Chrome (`1672×941`, `1440×900`, `768×1024`, `390×844`)**:
  - Zero console errors, zero page errors, zero failed requests, zero horizontal overflow, zero broken images once scrolled.
  - Verified particle dual-spring repulsion (`translateX(-17.25px) translateY(-5.07px) scale(1.15)`), sticky Optical Drafting Aperture (`opacity: 1`, `radial-gradient(340px ...)` + scroll-locked `translateY(-90px)`), mobile enlarged astronaut overlapping bottom of `PRAKASH A` with horizontal role tags below boots, and active scroll-spy + `.is-light-surface` navbar switch.
- **Known future work**:
  - Replace `#projects` placeholder copy and `#contact` pending note once Prakash A provides final showreel videos, project case studies (`Cosmic Cutz`), résumé milestones, and direct email/social handles.

## Current task and next steps

- Owner review of the harmonized Hero + anti-slop light editorial About/Projects/Contact experience at `http://localhost:5173/`.
- Next milestone: collect project reels, breakdowns, `Cosmic Cutz` content, and contact URLs to build the full `#projects` theater and active `#contact` section.

## Development history

### 2026-11-28 — Codex · Initial hero

Initialized local Git and added AGENTS.md and this context. Added package and TypeScript configuration, HTML entry, React hero, CSS scene and optimized production assets. Local hero checkpoint: `7d2a0e3` / `8dcff32`.

### 2026-11-28 — Antigravity · Full hero visual rework, GIF centerpiece & Motion parallax

Reworked hero composition around `heroref.png` with `astroutgif.gif`, split pearlescent `PRAKASH A` WebP typography, isolated waterfall islands, custom 3D SVGs, cerulean sky lift, and spring-interpolated Motion parallax verified across 8 viewports (`31ae572` / `defb2d6`).

### 2026-11-29 — Antigravity · Light-theme About section, hierarchical reorg, unclipped props & 3D particles

- **Files created/modified/moved**:
  - Reorganized source masters cleanly into `source-assets/{sky,lighting,mountains,clouds,astronaut,typography,references,web-optimized}/` via `git mv`, and organized optimized WebP/GIF runtime assets into `public/assets/{sky,lighting,mountains,clouds,typography,astronaut}/` (removing redundant `astronaut.png` & unused composite WebP from `public/assets/`).
  - Reorganized `src/` modules into `src/components/nav/Navbar.tsx`, `src/components/hero/{Hero.tsx,ParallaxLayer.tsx,SpaceParticles.tsx}`, `src/components/about/About.tsx`, `src/components/shared/Icons.tsx`, `src/styles/{tokens.css,hero.css,about.css}`, and `src/main.tsx`.
  - Added `public/assets/astronaut/astronaut-celebration.gif` (+ `astronaut-celebration-static.webp`) and `astronaut-coding.gif` (+ `astronaut-coding-static.webp`), moving loose source GIFs cleanly into `source-assets/astronaut/`.
- **Key changes & design fixes**:
  - Switched nav to compact (`48px` tall) sticky capsule (`Home`, `About`, `Projects`, `Contact`) with scroll-spy highlighting and dynamic `.is-light-surface` mode (dark-slate `BrandP` bow + crisp quartz glass over light About background).
  - Fixed abrupt SVG edge/shadow clipping on `ClapperboardIcon` (`180×180` viewBox, expanded drop-shadow bounds, `overflow: visible`), updated props & craft pills to a cohesive multi-color palette (`Video Editor` ruby-crimson + `Content Creator` amber-gold + emerald-teal `FilmStripInner` + ruby/slate clapper), and upgraded `View Work` / `Contact` CTAs to non-generic refractive prism & pearl frosted glassmorphism pills with hover sheen sweep.
  - Added `SpaceParticles`: 13 parallax-linked 3D colored particles orbiting cleanly around the astronaut with seamless magnetic cursor repulsion & spring hover scale.
  - Built light-theme textured `#about` section (`#f6f8fc` hairline web grid + paper grain), smooth scroll-driven cloud mist dissolve bridge, `astronaut-celebration.gif` frosted glass stage, 4 Core Craft cards, workflow pipeline, toolkit stack, and `#projects` (with `astronaut-coding.gif`) / `#contact` milestone anchors.
- **Verification**:
  - `npx tsc --noEmit` passed cleanly; `npx vite build` built in `2.11s` (`dist/assets/index-D9JOHdEz.css` `32.51 kB`, `index-B_A7zPPX.js` `411.62 kB`).
  - Headless Chromium verified `1672×941`, `1440×900`, `768×1024`, and `390×844` with 0 console/page errors, 0 broken images after scroll, 0 horizontal overflow, `2,860.4 KB` total asset transfer across all sections, confirmed unclipped clapperboard (`141×141`), particle pointer physics (`1.16x` reactive scale), and smooth light-surface scroll & nav transitions. Local milestone checkpoints: `2f8e9d4` and follow-up Coding GIF integration commit.

### 2026-11-29 — Antigravity · Hero color harmony, dual-spring micro-particles & anti-slop About redesign

- **Files modified**:
  - `index.html`: Added `400` weight to `Plus Jakarta Sans` preload/stylesheet.
  - `src/styles/tokens.css`: Restored `heroref.png` cyan-azure-periwinkle `--cta-primary-bg`, cool lavender `--cta-secondary-bg`, and ice-azure/periwinkle `--glass-tile-*`; replaced multi-color slop accents with unified Studio Cobalt (`--studio-cobalt`, `--studio-cobalt-deep`, `--studio-cobalt-soft`) and hairline tokens.
  - `src/components/shared/Icons.tsx`: Shifted `ClapperboardIcon` to periwinkle-indigo (`#8a90ff`/`#696fe6`/`#5256c8` + `#2a3166`/`#ffffff` stripes), `FilmStripInner` to ice-azure/periwinkle (`#72b6ff`/`#8a82ff`/`#639bff`), `SparkleBurst` to soft `#ffffff`/`#c6c2ff`/`#9ddcff`, softened `BrandP` `#brand-p-dot` (`#ff6b8b`/`#ffa4ba`), and removed unused Core Craft bento icon exports.
  - `src/components/hero/Hero.tsx` & `src/styles/hero.css`: Removed `.cta-badge-dot` wrapper inside `View Work` CTA, reverted `.cta-icon-mail` to `var(--ink-primary)`, switched light-nav `.is-active` and focus outlines to Studio Cobalt, moved `.layer-role-secondary` (`Content Creator`) to mid-left (`right: 61%; top: 59.5%` desktop; `left: 9%; top: 56%` tablet), de-buttonized `.role-pill` into non-clickable frosted annotations (`pointer-events: none`, `font-weight: 600`, flat subtle icon circles), enlarged mobile (`<= 640px`) astronaut (`top: 6%; left: 7%; width: 86%; height: 62%` with `.layer-title` at `top: 13.5%; left: 2.5%; width: 95%`) so helmet cleanly overlaps bottom of `PRAKASH A`, placed mobile role tags in a centered horizontal row at `top: 62.2%`, and wired `stageRef`-normalized dual springs (`stageFast` + `stageTrail`) + `stageAspectRef`.
  - `src/components/hero/SpaceParticles.tsx`: Rebuilt around 16 `3–5.5px` micro-particles (`mote`, `pearl`, SVG `glint`) in serene pearl/sky/soft-gold/whisper-lavender palettes without dark inset shadows, per-particle `useSpring` C1 smoothstep radial repulsion + orbit wake, zero-flicker CSS drift paused offscreen, and 9 mobile-safe `--p-left-m`/`--p-top-m` positions clear of all props/islands/tags.
  - `src/components/about/About.tsx` & `src/styles/about.css`: Removed Core Craft 4-card bento grid, ambient blur blobs, `.studio-eyebrow` dot pill, `.about-focus-tags`, celebration halo/double-box/FPS pill, puffy tool/pipeline chips, and `Request Private Reel` pill; implemented sticky viewport-bounded Optical Drafting Aperture (`useMotionTemplate` radial aperture `150→340px` + `tileLockY` scroll lock revealing `96px` Studio Cobalt blueprint/twill & `16px` dot-matrix), concise anti-slop editorial copy, 4 hairline-ruled `Disciplines` rows (`01`–`04`), 2-column typographic `Tools` index, calm `#projects` (`astronaut-coding.gif` + `Availability & contact` link), and `#contact` + colophon.
  - `src/components/nav/Navbar.tsx`: Updated scroll-spy bottom promotion so `#projects` remains active when scrolled into view via `View Work` / `Projects` and promotes `Contact` when `#projects` clears the header or when `Contact` / `Availability & contact` is explicitly targeted (`portfolio:nav-target`, clearing on upward scroll or wheel/touch input).
  - `src/components/hero/SpaceParticles.tsx` & `src/styles/hero.css`: Moved `m-orbit-ml-2` to `left: 28.2%; top: 54.2%` to clear `.layer-clapper`'s `180×180` box, and adjusted mobile `<= 640px` pill split (`right: 53.6%` / `left: 48.6%`) so unequal-width role tags sit visually centered.
- **Verification**:
  - `npx tsc --noEmit` passed with zero errors; `npx vite build` built in `2.17s` (`dist/assets/index-CCtU_AeZ.css` `28.30 kB`, `dist/assets/index-CZPmvuM8.js` `411.18 kB`).
  - Live headless Chrome verified `1672×941`, `1440×900`, `768×1024`, and `390×844` with `0` console/page/request errors, `0` horizontal overflow, `0` broken images after scroll, `0` clapper-particle intersections across all 16 particles, `Projects` / `Contact` scroll-spy transitions on click and wheel scroll, active dual-spring particle repulsion, scroll-locked Optical Drafting Aperture, and centered mobile hero role tags (`74.9px` left / `71.3px` right margin on `390×844`). Working changes remain uncommitted for coordinator/owner review.
