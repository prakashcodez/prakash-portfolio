# Cosmic Creative Portfolio

## Current state

Light-theme portfolio flow, WebGL2 `MohairButton` hero CTA, 3D extruded hero role tiles, and deeply redesigned `#about` experience are built and verified in headless Chrome across desktop (`1672×941`, `1440×900`), tablet (`768×1024`), and mobile (`390×844`). Features include:
- Compact sticky glassmorphism navigation capsule (`Home`, `About`, `Projects`, `Contact`) with scroll-spy highlighting and automatic sky-glass to light-quartz transition (`.is-light-surface`), using calm cobalt active highlights (`--studio-cobalt-deep`) on light surfaces.
- `heroref.png`-harmonized hero palette and tactile 3D props:
  - Interactive WebGL2 `MohairButton` (`src/components/hero/MohairButton.tsx`) replacing the `View Work` CTA with a plush royal-sky-blue (`#3B78F2` / `#B8E4FF`) mohair capsule (`PlayTriangle` + `View Work` baked into `uLabel`), singularity-free `layAt()` interior combing, IEEE float16 (`HALF_FLOAT`) lattice/gradient/brush physics, crisp `700` weight typography with tight `0.12` bevel shadow (`LETTER_FRAY = 0.28`), calm sway (`2.8`), `IntersectionObserver` + `document.hidden` + `prefers-reduced-motion` pause/static frame, exact layout sizing parity with `.cta-secondary`, and a refractive glass CTA fallback when WebGL2 is unavailable.
  - Colored thick extruded 3D prism role tiles (`.role-tile--editor` periwinkle-lavender, `.role-tile--creator` cerulean-aqua) with recessed squircle sockets, upper-right sunlight rim highlight, stacked down-left extrusion steps, and centered horizontal split row on `<=640px` mobile.
  - Non-glowing crisp `SpaceParticles` (`--p-rim` pearl/sky/gold/lavender flecks, `16` desktop / `9` mobile-visible) driven by stage-normalized dual springs (`stageFast` + `stageTrail`) with per-particle `useSpring` repulsion.
- Seamless scroll-linked bottom cloud fadeout transitioning into the light-theme editorial studio flow (`#f6f8fc` pure calm resting paper with imperceptible `48px` hairline + `180px` grain and zero resting icons + sticky viewport-bounded Optical Drafting Aperture `[40, 172]` with solid `46%` core locked `mod 384px` revealing high-clarity `24px`/`96px`/`192px`/`384px` geometric weaves, concentric compass rings, Bauhaus arcs, and editorial/motion glyphs strictly on hover).
- Redesigned `#about`: left-column unboxed layered morning-sky `.about-mascot-stage` framing `astronaut-hi.gif` (`astronaut-hi-static.webp` frame 8 fallback) waving `Hi!` toward interactive `TextRepel` `#about-heading` (`Making every frame count.` with animated double-pass hand-drawn SVG pencil oval around `count`), hairline `Highlights` strip (`Since 2020`, `After Effects`, `18`), authentic editorial bio with `PencilHighlight` accents (`since 2020`, `After Effects`), 4 hairline-ruled `Disciplines` (`01`–`04`), balanced 6-row `Tools` index (`After Effects`, `Premiere Pro`, `DaVinci Resolve`, `Blender`, `Photoshop`, `Audition`), calm `#projects` (`Selected edits & motion work` + `astronaut-coding.gif`), and `#contact` + colophon (`Prakash A` · `Video Editor & Motion Designer`) with zero coding/web copy.
- Clean hierarchical organization of source masters under `source-assets/`, optimized runtime WebP/GIF assets under `public/assets/{sky,lighting,mountains,clouds,typography,astronaut}/`, and modular components under `src/components/{nav,hero,about,shared}/`.

## Identity and professional information

PRAKASH A (18 years old) is a video editor and motion graphics designer editing since 2020 with hands-on After Effects experience alongside Premiere Pro, DaVinci Resolve, Blender, Photoshop, and Audition. Hero tiles highlight "Video Editor" and "Content Creator." Real project reels, client credits, and direct contact handles remain to be supplied by the owner; no fabricated metrics or client numbers are used anywhere in the UI.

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
| `source-assets/astronaut/` (`astronaut1.png`, `astroutgif.gif`, `Astronaut_Cloudside_Idea_Celebration.gif`, `Astronaut_Floating_Island_Coding_Loop.gif`, `Astronaut_Mascot_Says_Hi.gif`) | Approved astronaut pose (`1254 × 1254`), hero floating GIF (`313 × 627`), About celebration GIF (`384 × 256`, 16 frames @ 100 ms), Projects floating-island coding loop GIF (`362 × 362`, 12 frames @ 220 ms), and About waving Hi GIF (`327 × 307`, 16 frames @ 230 ms). |
| `source-assets/typography/d68ec358-d8ae-48f4-ab1d-c82c8c111067.png` | Source 3D glossy `PRAKASHA` artwork (1672 × 941). |
| `source-assets/references/` (`heroref.png`, `Full_Floating_Island_Landscape.png`, `hero-desktop.png`, `README.txt`) | Offline composition references and production notes. |
| `source-assets/web-optimized/` | Pre-converted WebP backups preserved outside runtime `public/assets/`. |

### Production runtime assets (served cleanly from hierarchical `public/assets/` — zero raw PNGs)

- `public/assets/sky/`: `sky-desktop.webp`, `sky-mobile.webp`
- `public/assets/lighting/`: `atmospheric-haze.webp`, `sunrise-glow.webp`
- `public/assets/mountains/`: `island-left.webp`, `island-right.webp`, `mountain-right.webp`
- `public/assets/clouds/`: `bank-a.webp`, `bank-b.webp`, `cloud-01.webp`, `cloud-02.webp`, `cloud-03.webp`, `cloud-05.webp`, `cloud-06.webp`
- `public/assets/typography/`: `title-prakash.webp`, `title-a.webp`
- `public/assets/astronaut/`: `astronaut-float.gif`, `astronaut-static.webp`, `astronaut-hi.gif`, `astronaut-hi-static.webp`, `astronaut-celebration.gif`, `astronaut-celebration-static.webp`, `astronaut-coding.gif`, `astronaut-coding-static.webp`

No source MP4, MOV, or WebM was found.

## Design system and components

- **Tokens (`src/styles/tokens.css`)**: Sky, sun haze, unified Studio Cobalt daylight accent (`--studio-cobalt`, `--studio-cobalt-deep`, `--studio-cobalt-soft`), hairline tokens (`--studio-hairline`, `--studio-hairline-strong`), light-theme textured studio surface tokens (`--canvas-light-bg`, `--ink-studio`, `--ink-studio-body`, `--ink-studio-muted`, `--glass-nav-light-*`), cyan-to-periwinkle primary prism CTA (`--cta-primary-bg`), frosted quartz secondary CTA (`--cta-secondary-bg`), ice-azure/periwinkle glass tile (`--glass-tile-*`), blur radii, and z-index hierarchy (`--z-sky` through `--z-nav`).
- **Typography**: `Plus Jakarta Sans` (400–800, async preloaded with `system-ui` fallback); hero semantic `<h1>` paired with split 3D lettering (`title-prakash.webp` + `title-a.webp`); light studio sections use `400`/`500`/`600` weights with sentence-case kickers and solid `#141c33` headings.
- **Components**:
  - `src/components/nav/Navbar.tsx`: Compact sticky glassmorphism capsule (`Home`, `About`, `Projects`, `Contact`), active scroll spy, mobile drawer, and dynamic contrast shift (`.is-light-surface`) including dark-slate `BrandP` monogram transition over light surfaces.
  - `src/components/hero/Hero.tsx`: 13+ layer back-to-front parallax stage with viewport and stage-normalized dual springs (`stageFast` + `stageTrail`), scroll-driven foreground cloud lift/fadeout into `#f6f8fc`, balanced non-clickable ambient role annotations (`Video Editor` upper-right, `Content Creator` mid-left), refractive glass CTAs, and `IntersectionObserver` offscreen pause.
  - `src/components/hero/SpaceParticles.tsx`: 16 delicate `3–5.5px` (`mote`, `pearl`, SVG `glint`) micro-particles orbiting around the astronaut with per-particle `useSpring` C1 smoothstep radial repulsion, orbit-tangent wake, zero-flicker CSS ambient drift paused offscreen, and mobile `--p-left-m` / `--p-top-m` sky pocket placement (`9` mobile-visible).
  - `src/components/hero/ParallaxLayer.tsx`: GPU-accelerated parallax & zero-G float layer.
  - `src/components/hero/MohairButton.tsx`: WebGL2 mohair fur `View Work` CTA with singularity-free combing, crisp high-contrast `700` lettering (`LETTER_FRAY = 0.28`), and refractive glass fallback.
  - `src/components/about/About.tsx`, `src/components/about/TextRepel.tsx`, `src/components/about/PencilMark.tsx`: Light-theme editorial studio flow (`0.008` resting hairline with zero resting icons, `180px` paper grain, sticky viewport-bounded `studio-texture-aperture` `[40, 172]` locked `mod 384` revealing high-clarity geometric + creative patterns on hover), left-column unboxed morning-sky `.about-mascot-stage` (`astronaut-hi.gif`), `TextRepel` `#about-heading` (`Making every frame count.`), `PencilHighlight` loops (`count`, `since 2020`, `After Effects`), `Highlights` strip, 4 `Disciplines` rows (`01`–`04`), 6-row editorial `Tools` index, `#projects` (`astronaut-coding.gif` + `Selected edits & motion work`), and `#contact` + colophon (`Video Editor & Motion Designer`).
  - `src/components/shared/Icons.tsx`: Unclipped vector artwork (`BrandP`, `ClapperboardIcon` with `180×180` viewBox in periwinkle-indigo, `FilmStripInner` in ice-azure/periwinkle, `OrbitTrail`, soft `SparkleBurst`, `CreatorSparkIcon`, UI icons).

## Layout and animation

- **Desktop (`1440px`, `1672px`)**: Full-bleed sky hero framing a `min(100%, 178svh)` composition stage, WebGL2 `MohairButton` primary CTA, seamless cloud mist dissolve into a `1120px`-centered light textured editorial studio canvas with sticky cursor-revealed `[40, 172]` Optical Drafting Aperture, left-column unboxed `astronaut-hi.gif` morning-sky stage waving toward `Making every frame count.`, 3-column `Highlights`, 4 hairline-ruled `Disciplines` rows, and 2-column typographic `Tools` index.
- **Tablet (`768px`, `1024px`)**: Responsive scaling of islands, left/right 3D role tiles, single-column `Disciplines` adaptation, and collapsible frosted menu drawer below `720px`.
- **Mobile (`390px`)**: Compact nav + drawer, enlarged astronaut (`top: 6%; left: 7%; width: 86%; height: 62%`) overlapping the bottom of `PRAKASH A`, centered horizontal role tiles below boots (`top: 61.8%`), `9` non-overlapping outer-sky micro-particles, stacked unboxed mascot stage -> `TextRepel` intro, single-row 3-column `Highlights` strip (`Since 2020 | After Effects | 18`), single-column hairline `Tools` list, and `88px` `scroll-margin-top` clearance.

## Technical architecture

- React 19.2.0, React DOM 19.2.0, Motion (`motion` / `motion/react` 14.14.0), TypeScript 5.9.3, Vite 7.2/7.3.8.
- Production build (`npx tsc --noEmit` then `npx vite build`) outputs `dist/assets/index-C7qobXXd.css` (`36.06 kB` / `9.28 kB` gzip) and `dist/assets/index-CN0_aQLF.js` (`447.78 kB` / `144.61 kB` gzip) with zero TypeScript errors.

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
  - Zero console errors, zero page errors, zero failed requests, zero horizontal overflow, zero broken images across 17 `<img>`s after scroll.
  - Verified WebGL2 `MohairButton` live rendering & layout parity with `.cta-secondary`, 3D extruded `.role-tile` separation, `TextRepel` pointer repulsion (`18/23` spans active on desktop while bubbling to `.studio-texture-aperture`), animated `PencilHighlight` SVG marks with clean punctuation whitespace, balanced 3-column `.about-highlights` on `390×844`, and `384px` scroll-locked high-clarity drafting pattern revealed strictly inside the `[40, 172]` hover aperture.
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
  - Live headless Chrome verified `1672×941`, `1440×900`, `768×1024`, and `390×844` with `0` console/page/request errors, `0` horizontal overflow, `0` broken images after scroll, `0` clapper-particle intersections across all 16 particles, `Projects` / `Contact` scroll-spy transitions on click and wheel scroll, active dual-spring particle repulsion, scroll-locked Optical Drafting Aperture, and centered mobile hero role tags (`74.9px` left / `71.3px` right margin on `390×844`). Local milestone checkpoint: `af7f404`.

### 2026-11-29 — Antigravity · Mohair WebGL2 CTA, 3D extruded role tiles & `#about` refinement

- **Assets added/moved**:
  - Moved `Astronaut Mascot Says Hi.gif` to `source-assets/astronaut/Astronaut_Mascot_Says_Hi.gif`.
  - Copied runtime GIF to `public/assets/astronaut/astronaut-hi.gif` and extracted waving frame 8 (waving hand & `Hi!` speech bubble) via Pillow (`Q92 RGBA`) to `public/assets/astronaut/astronaut-hi-static.webp`.
- **Files created/modified**:
  - `src/components/hero/MohairButton.tsx`: WebGL2 mohair fur capsule button (`#3B78F2` fur, `#B8E4FF` tip, `#FFFFFF` `PlayTriangle` + `View Work` baked via `UNPACK_FLIP_Y_WEBGL = 0`), singularity-free `layAt()` interior combing removing the horizontal cowlick crease, `LETTER_FRAY = 0.28` (`1.0 * LETTER_FRAY` lock jitter), crisp `700` weight label with `gl.LINEAR` and tight `0.12` bevel shadow (`lockX = 0.026`, `lockY = 0.062`, `0.88 * ink`), IEEE float16 (`HALF_FLOAT`) lattice/gradient/brush textures, `.mohair-cta-sizer` parity with `.cta-secondary`, `IntersectionObserver` + `document.hidden` + `prefers-reduced-motion` pause/static frame, and CSS glass CTA fallback.
  - `src/styles/tokens.css`, `src/components/hero/Hero.tsx`, `src/styles/hero.css`, `src/components/hero/SpaceParticles.tsx`: Wired `MohairButton` into `.hero-actions` (`View Work` only), replaced `.role-pill` with colored thick extruded 3D prism tiles (`.role-tile--editor` periwinkle-lavender, `.role-tile--creator` cerulean-aqua) with recessed squircle sockets and mobile horizontal split row (`top: 61.8%`), and removed `--p-glow` bloom shadows/filters in favor of crisp `--p-rim` particles.
  - `src/components/about/PencilMark.tsx`: Shared hand-drawn double-pass `#2f56c8` SVG `PencilHighlight` component (`oval` & `underline` variants, `preserveAspectRatio="none"`, `vectorEffect="non-scaling-stroke"`, expanded outer-perimeter loop geometry, animated via `motion.path` with `useReducedMotion` static fallback).
  - `src/components/about/TextRepel.tsx`: `motion/react` letter-repel heading (`Making every frame count.`, `highlightWord="count"` oval pencil loop preserved across per-letter repulsion, `stiffness: 260, damping: 22, mass: 0.45, strength: 15`, `radius = fontPx * 2.25`, no `will-change`, semantic `<h2>` with `sr-only` + `aria-hidden` word spans, gated to fine pointer + non-reduced-motion, bubbling pointer events to `.light-portfolio-flow`).
  - `src/components/about/About.tsx`, `src/styles/about.css`: Flipped desktop split (`0.88fr 1.12fr`) placing unboxed layered morning-sky `.about-mascot-stage` (`astronaut-hi.gif` + podium feather mask + sky dome + SVG horizon contours + foreground mist wisps) on the left waving `Hi!` toward `#about-heading`, dialed `.studio-texture-base` to an ultra-calm `0.008` hairline canvas with zero resting icons, tuned hover Optical Drafting Aperture to `[40, 172]` (`46%` solid core, `tileLockY mod 384`) revealing crisp `~2.2×` stronger `24px`/`96px`/`192px`/`384px` geometric weaves, concentric compass rings, and editorial/motion glyphs (zero `</>` brackets), added `Highlights` strip (`Since 2020`, `After Effects`, `18`) with balanced 3-column mobile strip (`1.05fr 1.25fr 0.58fr` on `<=520px`), verbatim bio with spacious `PencilHighlight` loops, `Disciplines` `01`–`04`, 6-row editorial `Tools` index, and updated `#projects` + `#contact` + colophon (`Prakash A · Video Editor & Motion Designer`) with zero coding/web copy.
- **Verification**:
  - `npx tsc --noEmit`: 0 errors.
  - `npx vite build`: `✓ built in 2.12s` (`468` modules, `dist/index.html 1.50 kB`, `dist/assets/index-C7qobXXd.css 36.06 kB | gzip: 9.28 kB`, `dist/assets/index-CN0_aQLF.js 447.78 kB | gzip: 144.61 kB`).
  - Headless Chrome (`1672×941`, `1440×900`, `768×1024`, `390×844`): 0 console/page/request errors, 0 broken images (`17/17`), 0 horizontal overflow, WebGL2 `MohairButton` active with exact `.cta-secondary` parity and crisp `"▶ View Work"` (zero line above `V`) across all 4 viewports, pure calm resting `#about` paper (zero resting icons), tight multi-pattern hover drafting aperture (`171.33px` radius, `opacity: 0 -> 0.995`) + `TextRepel` (`Making every frame count.`), `PencilHighlight` spacing verified (`+0.17px–+0.28px` clearance before `,`/`.`), and balanced single-row `Since 2020 | After Effects | 18` highlights on `390×844`. Local milestone checkpoint created after QA sign-off.
