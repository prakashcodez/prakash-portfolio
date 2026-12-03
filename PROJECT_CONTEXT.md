# Cosmic Creative Portfolio

## Current state

Light-theme portfolio flow, WebGL2 `MohairButton` hero CTA, 3D extruded hero role tiles, and deeply redesigned `#about` experience are built and verified in headless Chrome across desktop (`1672×941`, `1440×900`), tablet (`768×1024`), and mobile (`390×844`). Features include:
- Compact sticky glassmorphism navigation capsule (`Home`, `About`, `Projects`, `Contact`) with scroll-spy highlighting and automatic sky-glass to light-quartz transition (`.is-light-surface`), using calm cobalt active highlights (`--studio-cobalt-deep`) on light surfaces.
- `heroref.png`-harmonized hero palette and tactile 3D props:
  - Interactive WebGL2 `MohairButton` (`src/components/hero/MohairButton.tsx`) replacing the `View Work` CTA with a plush royal-sky-blue (`#3B78F2` / `#B8E4FF`) mohair capsule (`PlayTriangle` + `View Work` baked into `uLabel`), singularity-free `layAt()` interior combing, IEEE float16 (`HALF_FLOAT`) lattice/gradient/brush physics, crisp `700` weight typography (`LETTER_FRAY = 0.34`), fuller combed mohair locks matching the updated `MohairCapsule` fur-length preset (`furLength = 7.8`, `LOCK_LEN0 = 0.06`, `LOCK_LEN1 = 0.032`, `STRAND_W = 0.9`, `lockSize = 5` with `Math.max(0.02, lockSize/100, lockY/3)`, `sway = 4.3`, `flyaways = 6`, `swirl = 70`, expanded transparent canvas padding `34px/30px` so wisps never clip), `IntersectionObserver` + `document.hidden` + `prefers-reduced-motion` pause/static frame, exact layout sizing parity with `.cta-secondary`, and a refractive glass CTA fallback when WebGL2 is unavailable.
  - Colored thick extruded 3D prism role tiles (`.role-tile--editor` periwinkle-lavender, `.role-tile--creator` cerulean-aqua) with recessed squircle sockets, upper-right sunlight rim highlight, stacked down-left extrusion steps, and centered horizontal split row on `<=640px` mobile.
  - Non-glowing crisp `SpaceParticles` (`--p-rim` pearl/sky/gold/lavender flecks, `16` desktop / `9` mobile-visible) driven by stage-normalized dual springs (`stageFast` + `stageTrail`) with per-particle `useSpring` repulsion.
- Seamless scroll-linked bottom cloud fadeout transitioning into the light-theme editorial studio flow (`#f6f8fc` pure calm resting paper with zero visible icons/grids at rest + `180px` paper grain + sticky viewport-bounded hover aperture `[38, 162]` locked `mod 320` revealing `16` varied multi-colored thin-stroke icons on a `320×320` tile with zero star shapes that never disrupt reading text).
- Redesigned `#about`: left-side-only 5-layer pointer-driven parallax studio stage (`wall-and-lighting.webp` back `±7/±4px`, `editing-desk.webp` mid `±14/±7px`, enlarged 100%-unfaded full `astronaut-hi.gif` `490×460px` shifted left (`right: 12.5%; bottom: 6%`, `±19/±9px`) behind dense enriched panoramic front foliage `foreground-leaves.webp` at `bottom: -18px` / `±26/±10px`, plus trailing bottom vine overlay `vine-border.webp` at `z-index: 7` / `±32/±12px` with `height: auto`), starting flush below the undamaged Hero (`margin-top: 0`) with `0%..35%` top dissolve + `0%..18%` bottom dissolve keeping the wall and table solid behind the foliage, stationary portal masks (`0%..78%` right, `#000` from `8.2%` upward), and `.about-scene-edge-seal`; bold `800`-weight `TextRepel` `#about-heading` (`Making every frame count.` with `#1477f5` cobalt `count.`), icon-badged `Highlights` (`Since 2020 / Creative Journey`, `30K+ / YouTube Subscribers` with `public/assets/icons/youtube-logo.webp`, `Motion & Visuals / Creative Focus`), highlighter-marker accents (`MarkerHighlight.tsx`), and merged PC editing tools + After Effects editorial bio; followed seamlessly by `#what-i-do` (`WhatIDoSection.tsx` with `6` frosted glass skill pills & swappable `public/assets/what-i-do/` 5-layer scroll + pointer cloud parallax + right-bleeding cloud edge + enlarged `astronaut-celebration.gif`), `Tools` index (`Disciplines` removed per owner request), redesigned `#projects` (`SelectedWorkSection.tsx` with Cloudflare Stream/R2 playback & Admin API catalog loader, category filter bar, 3 interactive 16:9 frosted video cards, and portal Theater Modal), and `#contact` + colophon. Hover drafting pattern upgraded to crisp Lucide creative-tool SVGs (`16` icons on `320×320`).
- Clean hierarchical organization of source masters under `source-assets/` (including `source-assets/what-i-do/README.txt` and `source-assets/projects/`), optimized runtime WebP/GIF assets under `public/assets/{sky,lighting,mountains,clouds,typography,astronaut,about-scene,icons,what-i-do,projects}/`, and modular data/components under `src/{data,lib,types}/` and `src/components/{nav,hero,about,projects,shared}/`.

## Identity and professional information

PRAKASH A (18 years old) is a video editor and motion graphics designer editing since 2020 with 30K+ YouTube subscribers and hands-on After Effects + PC editing experience alongside Premiere Pro, DaVinci Resolve, Blender, Photoshop, and Audition. Hero tiles highlight "Video Editor" and "Content Creator." Real project reels, client credits, and direct contact handles remain to be supplied by the owner.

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
| `source-assets/about-scene/` (`wall_and_lighting.png`, `editing_desk.png`, `blurred_leaves.png`, `foreground_leaves_panoramic.png`) | Layered studio room background (`1001×994`), RGBA editing desk cutout (`1536×1024`), original bokeh foliage cutout (`1254×1254`), and panoramic front foliage cutout (`2172×724`). |
| `source-assets/web-optimized/` | Pre-converted WebP backups preserved outside runtime `public/assets/`. |

### Production runtime assets (served cleanly from hierarchical `public/assets/` — zero raw PNGs)

- `public/assets/sky/`: `sky-desktop.webp`, `sky-mobile.webp`
- `public/assets/lighting/`: `atmospheric-haze.webp`, `sunrise-glow.webp`
- `public/assets/mountains/`: `island-left.webp`, `island-right.webp`, `mountain-right.webp`
- `public/assets/clouds/`: `bank-a.webp`, `bank-b.webp`, `cloud-01.webp`, `cloud-02.webp`, `cloud-03.webp`, `cloud-05.webp`, `cloud-06.webp`
- `public/assets/typography/`: `title-prakash.webp`, `title-a.webp`
- `public/assets/astronaut/`: `astronaut-float.gif`, `astronaut-static.webp`, `astronaut-hi.gif`, `astronaut-hi-static.webp`, `astronaut-celebration.gif`, `astronaut-celebration-static.webp`, `astronaut-coding.gif`, `astronaut-coding-static.webp`
- `public/assets/about-scene/`: `wall-and-lighting.webp` (`45.1 KB`), `editing-desk.webp` (`184.2 KB`), `foreground-leaves.webp` (`253.2 KB`)

No source MP4, MOV, or WebM was found.

## Design system and components

- **Tokens (`src/styles/tokens.css`)**: Sky, sun haze, unified Studio Cobalt daylight accent (`--studio-cobalt`, `--studio-cobalt-deep`, `--studio-cobalt-soft`), hairline tokens (`--studio-hairline`, `--studio-hairline-strong`), light-theme textured studio surface tokens (`--canvas-light-bg`, `--ink-studio`, `--ink-studio-body`, `--ink-studio-muted`, `--glass-nav-light-*`), cyan-to-periwinkle primary prism CTA (`--cta-primary-bg`), frosted quartz secondary CTA (`--cta-secondary-bg`), ice-azure/periwinkle glass tile (`--glass-tile-*`), blur radii, and z-index hierarchy (`--z-sky` through `--z-nav`).
- **Typography**: `Plus Jakarta Sans` (400–800, async preloaded with `system-ui` fallback); hero semantic `<h1>` paired with split 3D lettering (`title-prakash.webp` + `title-a.webp`); light studio sections use `400`/`500`/`600` weights with sentence-case kickers and solid `#141c33` headings.
- **Components**:
  - `src/components/nav/Navbar.tsx`: Compact sticky glassmorphism capsule (`Home`, `About`, `Projects`, `Contact`), active scroll spy, mobile drawer, and dynamic contrast shift (`.is-light-surface`) including dark-slate `BrandP` monogram transition over light surfaces.
  - `src/components/hero/Hero.tsx`: 13+ layer back-to-front parallax stage with viewport and stage-normalized dual springs (`stageFast` + `stageTrail`), scroll-driven foreground cloud lift/fadeout into `#f6f8fc`, balanced non-clickable ambient role annotations (`Video Editor` upper-right, `Content Creator` mid-left), refractive glass CTAs, and `IntersectionObserver` offscreen pause.
  - `src/components/hero/SpaceParticles.tsx`: 16 delicate `3–5.5px` (`mote`, `pearl`, SVG `glint`) micro-particles orbiting around the astronaut with per-particle `useSpring` C1 smoothstep radial repulsion, orbit-tangent wake, zero-flicker CSS ambient drift paused offscreen, and mobile `--p-left-m` / `--p-top-m` sky pocket placement (`9` mobile-visible).
  - `src/components/hero/ParallaxLayer.tsx`: GPU-accelerated parallax & zero-G float layer.
  - `src/components/hero/MohairButton.tsx`: WebGL2 mohair fur `View Work` CTA with singularity-free combing, fuller visible mohair hairs & flyaways, crisp high-contrast `700` lettering (`LETTER_FRAY = 0.34`), and refractive glass fallback.
  - `src/components/about/About.tsx`, `src/components/about/TextRepel.tsx`, `src/components/about/MarkerHighlight.tsx`: Light-theme editorial studio flow (`#f6f8fc` zero-icon resting paper, `180px` paper grain, sticky viewport-bounded `studio-texture-aperture` `[38, 162]` locked `mod 320` revealing `16` varied multi-colored thin-stroke icons on a `320×320` tile with zero star shapes on hover), Hero-About merged left-side 4-layer room parallax stage (`wall-and-lighting.webp`, `editing-desk.webp`, full unfaded enlarged left-shifted `astronaut-hi.gif` `490×460px`, `foreground-leaves.webp` front foliage inside stationary `.about-scene-fg-portal` + `.about-scene-fg-bottom-mask`, all `loading="eager"`), bold `800` `TextRepel` `#about-heading` (`Making every frame count.`, `#1477f5` accent on `count.`), icon-badged `Highlights` (`Since 2020`, `30K+`, `Motion & Visuals`), translucent sky-blue `MarkerHighlight` accents (`2020`, `30K+`, `Prakash A`, `since 2020`), merged PC editing tools + After Effects copy, 4 `Disciplines` rows (`01`–`04`), 6-row editorial `Tools` index, `#projects`, `#contact`, and colophon.
  - `src/components/shared/Icons.tsx`: Unclipped vector artwork (`BrandP`, `ClapperboardIcon` with `180×180` viewBox in periwinkle-indigo, `FilmStripInner` in ice-azure/periwinkle, `OrbitTrail`, soft `SparkleBurst`, `CreatorSparkIcon`, UI icons).

## Layout and animation

- **Desktop (`1440px`, `1672px`)**: Full-bleed sky hero framing a `min(100%, 178svh)` composition stage, WebGL2 `MohairButton` primary CTA, seamless cloud mist dissolve into a clean `#f6f8fc` studio canvas with `[38, 162]` hover aperture, left-only 4-layer parallax studio room stage dissolving softly before `TextRepel` `Making every frame count.`, 3-badge `Highlights`, editorial bio with highlighter markers, 4 `Disciplines`, and 2-column `Tools`.
- **Tablet (`768px`, `1024px`)**: Stacked full-width `#about` parallax studio stage dissolving smoothly into light `#f6f8fc` above left-aligned copy, responsive scaling of hero islands/tiles, and collapsible menu drawer below `720px`.
- **Mobile (`390px`)**: Compact nav + drawer, enlarged hero astronaut overlapping `PRAKASH A`, centered horizontal role tiles below boots, `9` non-overlapping outer-sky micro-particles, stacked room/astronaut stage -> bold `Making every frame count.` copy -> wrapped highlight badges -> single-column `Tools` list.

## Technical architecture

- React 19.2.0, React DOM 19.2.0, Motion (`motion` / `motion/react` 14.14.0), TypeScript 5.9.3, Vite 7.2/7.3.8.
- Production build (`npx tsc --noEmit` then `npx vite build`) outputs `dist/assets/index-gEO1H23N.css` (`36.85 kB` / `9.41 kB` gzip) and `dist/assets/index-CAqnJPCA.js` (`447.44 kB` / `144.46 kB` gzip) with zero TypeScript errors.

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
  - Replace `#projects` placeholder copy and `#contact` pending note once Prakash A provides final showreel videos, project case studies (`Cosmic Cutz`), résumé milestones, and direct email/social handles; optionally swap `.about-headline` font-family if Prakash supplies a custom display font file, or drop custom highlight/pattern PNGs if supplied later.

## Current task and next steps

- Owner review of the 4-layer left studio parallax `#about` band, marker highlights, enlarged unfaded `astronaut-hi.gif`, fuller-hair `MohairButton`, and airy non-cluttered hover pattern at `http://localhost:5173/`.
- Next milestone: wire any owner-supplied display font/pattern assets if provided, then build out the full `#projects` theater and active `#contact` section (and future coding zone).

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

### 2026-11-29 — Antigravity · Mohair WebGL2 CTA, 3D extruded role tiles & `#about` refinement (`74c5a5e`)

- Initial integration of `MohairButton.tsx`, extruded 3D role tiles, non-glowing `SpaceParticles`, `astronaut-hi.gif`, and `TextRepel.tsx`, checkpointed at `74c5a5e`.

### 2026-11-29 — Antigravity · 4-layer left studio parallax, highlighter markers, fuller mohair hairs & panoramic foliage (`1039401`, `38d12f7`)

- Moved/optimized studio room plates into `source-assets/about-scene/` and `public/assets/about-scene/`, replaced `PencilMark.tsx` with `MarkerHighlight.tsx`, colored `count.` cobalt `#1477f5`, increased `MohairButton` fur size/flyaways, built left-only 4-layer parallax with `foreground-leaves.webp` in front of unfaded `astronaut-hi.gif`, and upgraded hover lens to `16` varied icons (`320×320` tile), checkpointed at `1039401` and `38d12f7`.

### 2026-11-29 — Antigravity · Seamless Hero-About bridge, stationary parallax portal, enlarged astronaut & updated metrics (`30b0125`)

- Built stationary `.about-scene-fg-portal` + `.about-scene-fg-bottom-mask` clipping-free leaf parallax, enlarged left-shifted `astronaut-hi.gif` (`490×460px`), eager scene loading (`loading="eager"`), and updated top `Highlights` (`Since 2020`, `30K+`, `Motion & Visuals`). Checkpointed at `30b0125`.

### 2026-11-29 — Antigravity · Zero-cut Hero preservation, smooth top `#about` mist merge & elevated front leaves

- **Files modified (`src/styles/about.css`)**:
  - Reset `.about-hero-band` `margin-top` to `0` across desktop, tablet, and mobile (`Hero` 100% full-screen clouds undisturbed; zero `#about` overlap into first viewport).
  - Expanded `.about-scene-dissolve` top fade (`0% -> 34%` multi-stop `#f6f8fc` gradient matching Hero's bottom veil cleanly without any abrupt neon/shelf cutoff line) and tuned `.about-story-col` `padding-top` to `44px`.
  - Elevated foreground panoramic foliage slightly (`.about-scene-fg-wrap` `bottom: 18px` desktop, `10px` mobile; `.about-scene-fg-bottom-mask` `4%..20%`) so bottom leaves frame the podium clearly while staying completely cut-free across parallax extremes.
- **Verification**:
  - `npx tsc --noEmit`: 0 errors.
  - `npx vite build`: `✓ built in 2.25s` (`468` modules; `dist/index.html` `1.50 kB`, `dist/assets/index-gEO1H23N.css` `36.85 kB`, `dist/assets/index-CAqnJPCA.js` `447.44 kB`).
  - Headless Chrome (`1672×941`, `1440×900`, `768×1024`, `390×844`) verified `0` console/page/request errors, `0` `>=400` responses, `20/20` loaded `<img>`s (`broken: []`), `0` horizontal overflow, undamaged full-viewport Hero clouds (`scroll = 0` at `1672×941` and `1440×900`), seamless top dissolve across Hero->About without horizontal line, and cut-free elevated front leaves at both parallax extremes. Local checkpoint committed after QA.

### 2026-11-29 — Antigravity · YouTube badge, opaque podium-hiding foliage & seamless edge seal

- **Decisions & Changes**:
  - **YouTube PNG badge (`src/components/about/About.tsx`, `src/styles/about.css`)**: Added user-supplied YouTube PNG logo preserved in `source-assets/icons/youtube-logo.png` (`640×443` RGBA) and exported optimized `public/assets/icons/youtube-logo.webp` (`128×89`, `2,096` bytes) inside `.about-highlight-icon--youtube` on the `30K+ YouTube Subscribers` highlight item.
  - **Solid foliage podium concealment & seamless bottom/right fade (`public/assets/about-scene/foreground-leaves.webp`, `src/components/about/About.tsx`, `src/styles/about.css`)**:
    - Enriched `public/assets/about-scene/foreground-leaves.webp` (`246,828` bytes, composited from preserved `source-assets/about-scene/foreground_leaves_panoramic.png` + `blurred_leaves.png` without modifying `source-assets/`) so the central-left and central-right valleys rise cleanly to `47%–53%` solid foliage canopy height with zero sliced leaf edges.
    - Held `.about-scene-fg-portal` `100%` opaque (`#000`) from `0%..78%` horizontally before feathering gradually to `transparent` at `99%`, shifted `.about-scene-character` cleanly (`right: 12.5%; bottom: 6%` desktop, `bottom: 6%` mobile/tablet), anchored `.about-scene-fg-wrap` below the clip edge (`bottom: -18px` desktop, `-14px` tablet/mobile) with taller `.about-scene-fg-panoramic` (`clamp(315px, 29vw, 418px)` desktop, `clamp(215px, 55vw, 255px)` mobile), and smoothstepped `.about-scene-fg-bottom-mask` (`0% -> #000 8.2%`) so leaves remain `100%` non-translucent over the astronaut's purple platform.
    - Added stationary `.about-scene-edge-seal` (`z-index: 6` above all 4 scene layers) gently merging the outer `0%..4%` bottom and `0%..8.5%` right (plus left on `<= 960px`) boundaries into `--canvas-light-bg` (`#f6f8fc`) with zero abrupt cut edges.
  - Kept `Hero.tsx`, `hero.css`, and `MohairButton.tsx` untouched per direction.
- **Verification**:
  - `npx tsc --noEmit`: `0` errors; `npx vite build`: `✓ built in 2.48s` (`468` modules; `dist/index.html` `1.50 kB`, `dist/assets/index-CZobaJdK.css` `38.56 kB`, `dist/assets/index-DPbl8ZoE.js` `447.33 kB`).
  - Headless Chrome (`1672×941`, `1440×900`, `768×1024`, `390×844`) verified `0` console/page/request/`>=400` errors, `21/21` loaded `<img>`s (`broken: []`), `0` horizontal overflow across all four viewports, active 4-layer mouse parallax, `story_still: true`, crisp `30K+ YouTube Subscribers` logo badge, full foliage concealment of the astronaut's purple podium without translucency, seamless bottom/right fading at rest and across parallax travel, and intact Hero clouds & `MohairButton`. Local checkpoint committed after QA.
- **Remaining Work**:
  - Real video reel cards/Thumbnails/links in `#projects`, real email/social handles in `#contact`, and owner approval before publishing.

### 2026-11-29 — Antigravity · Bottom vine transition, wall/table preservation, Lucide hover pattern & `#what-i-do` cloud parallax

- **Decisions & Changes**:
  - **Bottom vine seam & room wall/table depth (`source-assets/about-scene/vine-border.png`, `public/assets/about-scene/vine-border.webp`, `src/components/about/About.tsx`, `src/styles/about.css`)**:
    - Pulled `.about-scene-dissolve` bottom ramp down from `0%..45%` to `0%..18%` and anchored `.about-scene-mid` at `bottom: 4.5%` so the editing desk and studio wall remain vivid all the way behind the foreground leaves instead of vanishing prematurely above the foliage.
    - Saved trailing RGBA vine branch (`1024×229`, `79,634` bytes) to `public/assets/about-scene/vine-border.webp` and overlaid `.about-scene-vine-portal` / `.about-scene-vine-wrap` (`z-index: 7`, `height: auto`, `bottom: 4px`, pointer parallax `±32/±12px`) so organic leaf tips frame the bottom transition without top or bottom clipping.
  - **Upgraded hover pattern tiles (`src/styles/about.css`)**: Replaced hand-drawn shapes in `.studio-texture-blueprint` with `16` multi-colored crisp `lucide-static` SVGs (`clapperboard`, `leaf`, `scissors`, `aperture`, `headphones`, `video`, `sliders-horizontal`, `mic`, `clock`, `layers`, `music`, `wand-2`, `camera`, `film`, `palette`, `pen-tool`) aligned cleanly on the `320×320` sticky pattern grid (zero stars or misaligned play shapes).
  - **Built `#what-i-do` continuation & removed `Disciplines` (`src/data/whatIDo.ts`, `src/components/about/WhatIDoSection.tsx`, `src/components/about/About.tsx`, `src/styles/about.css`, `source-assets/what-i-do/README.txt`, `public/assets/what-i-do/icons/`)**:
    - Removed `DISCIPLINES` list and `.disciplines-index` styles per owner direction.
    - Implemented left-column `What I Do?` editorial header + `6` glass skill cards (`Video Editing & Post-Production`, `Motion Graphics & Visual Storytelling`, `Digital Content Creation`, `Talking-Head & Short-Form Editing`, `Visual Design & Creative Technology`, `AI-Assisted Creative Workflows`) with optional custom `iconSrc` slots and zero decorative blue corner elements.
    - Built right-column 5-layer deep cloud parallax stage (`.what-i-do-cloud-stage`) combining scroll-driven (`useScroll`) and pointer-driven (`useSpring`) depth separation across atmospheric haze (`atmospheric-haze.webp`), far/mid/front cloud clusters (`cloud-01`, `cloud-03`, `bank-a`, `cloud-02`, `cloud-05`, `cloud-06`, `bank-b`), and floating `astronaut-celebration.gif` inside stationary perimeter fade `.wid-edge-seal`, ready for upcoming sky/GIF/icon uploads under `source-assets/what-i-do/` & `public/assets/what-i-do/`.
- **Verification**:
  - `npx tsc --noEmit`: `0` errors; `npx vite build`: `✓ built in 2.29s` (`470` modules; `dist/index.html` `1.50 kB`, `dist/assets/index-yRXP9mEX.css` `48.32 kB`, `dist/assets/index-CHB4Qnak.js` `457.43 kB`).
  - Headless Chrome (`1672×941`, `1440×900`, `768×1024`, `390×844`) verified `0` console/page/request/`>=400` errors, `31/31` loaded `<img>`s (`broken: []`), `disciplinesCount: 0`, `whatIDoCards: 6`, `0` horizontal overflow across all four viewports, unclipped trailing vine leaves over visible room wall/table depth, crisp Lucide hover pattern icons, and active 5-layer differential parallax in `#what-i-do` with seamless `#f6f8fc` edge integration.
- **Remaining Work**:
  - Swap in upcoming owner-supplied sky backdrop, right-side floating character GIF, and any custom What I Do icons under `public/assets/what-i-do/`.
  - Real video reel cards/links in `#projects`, contact handles in `#contact`, and owner approval before publishing.

### 2026-11-29 — Antigravity · Cloud bleed / astronaut resize & Selected Editing Work (`#projects`) with Cloudflare + Admin-ready catalog (`48bded8`, `0f2b79e`)

- **Decisions & Changes**:
  - **What I Do visual polish (`src/styles/about.css`)**: Enlarged `.wid-character-picture` across desktop (`clamp(290px, 26vw, 385px)`), tablet (`clamp(260px, 42vw, 340px)`), and mobile (`clamp(230px, 60vw, 290px)`), removed right-side edge fade from `.wid-edge-seal`, and bled `.what-i-do-cloud-stage` cleanly to the right viewport edge across all breakpoints (`48bded8`, `0f2b79e`).
  - **YouTube + Cloudflare video delivery, orientation-aware player & light-theme scrollbar (`src/styles/tokens.css`, `src/types/video.ts`, `src/lib/cloudflareMedia.ts`, `src/lib/videoCatalog.ts`, `src/data/selectedWork.ts`, `.env.example`, `src/vite-env.d.ts`)**:
    - Styled `:root` (`color-scheme: light`, light sky-porcelain custom scrollbar track `#edf3fb` + frosted cobalt pill thumb) across both page root and `.work-modal-shell` so Windows/Chrome matches the daylight portfolio aesthetic without dark scrollbar chrome.
    - Added `parseYouTubeUrl()` supporting `youtube.com/watch?v=`, `youtu.be/`, `youtube.com/shorts/`, `youtube.com/embed/`, and bare IDs, auto-detecting Shorts as `portrait` (`9:16`) alongside explicit `orientation` support across YouTube, Cloudflare Stream (`streamUid`), Cloudflare R2 (`r2Key` / `directUrl`), and optional Admin API (`VITE_VIDEO_CATALOG_URL`).
  - **Selected Editing Work UI (`src/components/projects/{SelectedWorkSection.tsx,WorkVideoCard.tsx,WorkTheaterModal.tsx}`, `src/styles/projects.css`, `src/components/about/About.tsx`, `src/main.tsx`, `public/assets/projects/`)**:
    - Generated/optimized 16:9 WebP card posters (`public/assets/projects/`) keeping uniform 16:9 card thumbnails in the grid while supporting both `9:16` portrait and `16:9` landscape playback inline and in fullscreen Theater Mode. Wired all four live YouTube portfolio videos (`@cosmic-portfolio`):
      - **KAAVAL AI 2** (`https://www.youtube.com/shorts/jk1oHy8n3Ck`, `Reels`, `9:16` portrait, `0:33`, `kaaval-ai-2-poster.webp` 62.4 KB)
      - **KAAVAL AI TN** (`https://www.youtube.com/shorts/bI-XIAkHpGE`, `Talking-head`, `9:16` portrait, `1:35`, `kaaval-ai-tn-poster.webp` 69.8 KB)
      - **Cosmic Cutz Teaser** (`https://youtu.be/Zc7Yvy4KN6o`, `Reels`, `16:9` landscape, `0:10`, `cosmic-cutz-teaser-poster.webp` 41.1 KB)
      - **Needless** (`https://youtu.be/xwLSudoPwKc`, `Reels`, `16:9` landscape, `0:39`, `needless-poster.webp` 39.5 KB letterbox-cropped to crisp 16:9)
    - Built the `Selected work.` header (accent underline + spark ticks + YouTube & circular launch icon on `More on Cosmic AE`), frosted category filter bar (`All`, `Reels`, `Talking-head`), direct inline YouTube playback without popup + `"YouTube ↗"` quick-open links, navbar-safe portal `WorkTheaterModal` (`padding-top: 86px`, side-by-side 9:16 layout on desktop/tablet portrait videos and 16:9 widescreen on landscape videos), interactive WebGL2 **`PearlSpume`** glass-bead sphere card (`MoreEditsCard.tsx` + `PearlSpume.tsx`) split cleanly into back-wall (`z <= 0` behind `children`) and front-wall (`z > 0` in front of `children`) depth passes so the non-rotating 3D extruded **`More edits loading...`** pill sits physically inside the sphere core and is revealed as the front glass beads part on hover, and relocated `Tools` after `Selected work.` with tight spacing (`stageToDashPx: 72px`) and zero divider line (`6f4d9c7`).
- **Verification**:
  - `npx tsc --noEmit`: `0` errors; `npx vite build`: `✓ built in 2.44s` (`480` modules; `dist/assets/index--6BMWKHH.css` `64.99 kB`, `dist/assets/index-BoM54Jjo.js` `517.39 kB`).
  - Headless Chrome/Playwright verified all 4 live YouTube cards + `MoreEditsCard` (`PearlSpume` dual-depth back/front compositing with non-rotating inner `More edits loading...` pill occluded at rest and cleanly revealed by the wider hover lens aperture, `0` console/page errors, `0` horizontal overflow across `1440×900`, `768×1024`, and `390×844`).
- **Remaining Work**:
  - Wire Cosmic AE YouTube channel URL (`VITE_COSMIC_AE_CHANNEL_URL`), add real `#contact` links, optionally wire Cloudflare Stream / R2 / separate Admin Control Worker (`VITE_VIDEO_CATALOG_URL`), and confirm owner approval before publishing.

### 2026-11-30 — Antigravity · White `Download Resume` Mohair CTA, Selected Work Play/Controls Polish, Floating Coding Astronaut & `MoodSpire` Thank You Footer

- **Decisions & Changes**:
  - **Hero right CTA (`src/components/shared/Icons.tsx`, `src/components/hero/MohairButton.tsx`, `src/components/hero/Hero.tsx`)**:
    - Added `DownloadIcon` to `Icons.tsx` and extended `MohairButton` with `icon?: 'play' | 'download'` and `variant?: 'primary' | 'secondary'` (rendering the Download vector icon cleanly in both `bakeLabelTexture` and the DOM sizer).
    - Replaced only the right-hand Hero `Contact` button with white `MohairButton` (`label="Download Resume"`, `icon="download"`, `variant="secondary"`, `furColor="#F4F7FF"`, `tipColor="#FFFFFF"`, `textColor="#0F1E42"`, `sheen={82}`, `tipLight={118}`, `shadow={18}`, `glow={28}`), preserving the rest of the Hero section untouched. Added `handleDownloadResume()` checking `VITE_RESUME_URL` / `/assets/resume/Prakash-A-Resume.pdf` via `HEAD` before downloading, with smooth fallback scroll to `#contact` until a resume PDF is added.
  - **Selected Work play button & controls cleanup (`src/components/projects/WorkVideoCard.tsx`, `src/styles/projects.css`)**:
    - Replaced the flat opaque play button with frosted glassmorphism (translucent gradient, `backdrop-filter: blur(14px) saturate(160%)`, inner highlight, white triangle), removed UA button padding and optically centered the play SVG (`translateX(1px)`).
    - Removed the irrelevant inline scrubber slider, redundant bottom play/pause button, and mute toggle from card thumbnails (YouTube embeds provide native playback/audio controls once activated), leaving a clean duration pill + fullscreen Theater expand button.
  - **Selected Work floating coding astronaut (`src/components/projects/SelectedWorkSection.tsx`, `src/styles/projects.css`)**:
    - Added `public/assets/astronaut/astronaut-coding.gif` (and `astronaut-coding-static.webp` under `prefers-reduced-motion`) inside `.projects-header-aside` cleanly beside `More on Cosmic AE` without disturbing headings, filters, or cards.
  - **Bottom `MoodSpire` Thank You footer stage (`src/components/footer/MoodSpire.tsx`, `src/components/about/About.tsx`, `src/styles/about.css`)**:
    - Installed `three` and `@types/three` and built `MoodSpire.tsx` adapted from the supplied Three.js + `motion/react` component (row layout spelling `thank`, `you` clear cobalt glass with visible cross stem, `<3` heart, and `:)` interactive glow toggle on `#070b1a` inside `.footer-thankyou-stage`; lowered `LEGEND_MAX` to `0.68` so `"thank"` sits cleanly inside the dished cap top without touching bevel rims).
- **Verification**:
  - `npx tsc --noEmit`: `0` errors; `npx vite build`: `✓ built in 3.69s` (`483` modules; `dist/index.html` `1.50 kB`, `dist/assets/index-D3nqunOq.css` `66.66 kB`, `dist/assets/index-vywogpOj.js` `1,100.23 kB`).
  - Headless Chrome Playwright across `1440×900`, `768×1024`, and `390×844` verified `overflow=False` (`scrollW === innerW` on all three), `ERRORS: NONE`, and visual confirmation of Hero white `Download Resume` Mohair button, Selected Work coding astronaut + glassmorphic centered play button without scrubber/sound controls, and footer `MoodSpire` `thank / you / ♥ / :)` 3D keycaps.
- **Remaining Work**:
  - Add final `Prakash-A-Resume.pdf` under `public/assets/resume/` (or set `VITE_RESUME_URL`), wire `VITE_COSMIC_AE_CHANNEL_URL`, real `#contact` links, upcoming before/after section, and obtain owner approval before publishing.


### 2026-11-30 — Antigravity · Astronaut Boot Purple `Download Resume` CTA, Solid White/Blue Optically Centered Play Button, `TextRepel` on Section Headings & Coding Astronaut Placement Polish

- **Decisions & Changes**:
  - **Hero `Download Resume` Mohair CTA (`src/components/hero/Hero.tsx`, `src/components/hero/MohairButton.tsx`, `src/components/shared/Icons.tsx`)**:
    - Sampled the Hero astronaut's boot purple palette directly from `public/assets/astronaut/astronaut-static.webp` (`#7154B6` base fur, `#E4D8FF` lavender tips, `#FFFFFF` ink) and updated `DownloadIcon` + `RESUME_DOWNLOAD_PATH` in `MohairButton` to a solid even-odd resume page with downward download arrow cutout so it stays crisp inside mohair fur strands.
  - **Kinetic `TextRepel` across major headings (`src/components/about/WhatIDoSection.tsx`, `src/components/projects/SelectedWorkSection.tsx`)**:
    - Applied `TextRepel` (matching `Making every frame count.`) to `What I Do?` (`highlightWord="Do"`) and `Selected work.` (`highlightWord="work"`).
  - **Coding astronaut sizing & placement (`src/styles/projects.css`)**:
    - Enlarged `.projects-astronaut-stage` (`clamp(146px, 15.5vw, 196px)` on desktop, `112px` on mobile) and lowered it slightly (`margin-bottom: -24px`, bottom-aligned in `.projects-header-aside`) while keeping `Selected work.` clearly dominant.
  - **Solid white + blue optically centered play button (`src/components/projects/WorkVideoCard.tsx`, `src/styles/projects.css`)**:
    - Removed translucent glassmorphism from `.work-play-btn`, restored a solid white `#ffffff` `54px` circle with bright `#1477f5` blue play triangle, and replaced the off-center transform with balanced optical path geometry (`M8.05 5.95 ... l9.15 5.26`, zero `translateX`).
- **Verification**:
  - `npx tsc --noEmit`: `0` errors; `npx vite build`: `✓ built in 3.58s` (`483` modules; `dist/assets/index-CnvQvTA9.css` `66.31 kB`, `dist/assets/index--VzXelyl.js` `1,099.03 kB`).
  - Headless Chrome Playwright across `1440×900`, `768×1024`, and `390×844` verified `overflow=False` (`scrollW === innerW`), `ERRORS: NONE`, boot-purple `Download Resume` button with solid resume-download icon, `TextRepel` headings on `What I Do?` and `Selected work.`, enlarged/lowered coding astronaut, and zoomed crop verification of the centered blue-on-white `.work-play-btn`.
- **Remaining Work**:
  - Add final `Prakash-A-Resume.pdf` under `public/assets/resume/` (or set `VITE_RESUME_URL`), wire `VITE_COSMIC_AE_CHANNEL_URL`, real `#contact` links, upcoming before/after section, and obtain owner approval before publishing.

### 2026-11-30 — Antigravity · Transparent White-Seamless `T h a n k Y O :)` Keycap Row, Brighter Lavender Mohair Left Side & Center-Axis Coding Astronaut Alignment

- **Decisions & Changes**:
  - **Seamless white `MoodSpire` Thank You row (`src/components/footer/MoodSpire.tsx`, `src/components/about/About.tsx`, `src/styles/about.css`)**:
    - Configured the 8-keycap reference layout (`T` pearl solid, `h` cobalt clear glass stem with white ink, `a` pearl solid, `n` `#8DB8E8` sky blue, `k` `#E36562` coral, `Y` pearl solid, `O` pearl solid, `:)` `#915AE8` purple interactive cap), restored `LEGEND_MAX = 0.86`, and removed dark container card/border/shadows/hint overlays from `.footer-thankyou-stage`.
    - Fixed Three.js transmission `getClearAlpha` clobbering (`renderer.autoClear = false` + explicit clear pass) and added `transparent` + `shadows={false}` support to `MoodSpire` (`COMPOSITE_FRAGMENT` un-premultiplies caps over `alpha = s.a`) so the 8 keycaps float directly on the white/light page with zero grey background box and zero cast shadows.
  - **Brighter purple `Download Resume` Mohair CTA (`src/components/hero/MohairButton.tsx`, `src/components/hero/Hero.tsx`)**:
    - Added optional `ambient` illumination floor uniform (`uGround.z`, defaulting to `0.4` so `View Work` remains identical) and tuned `Download Resume` to `#A480FA` / `#F5EEFF` with `ambient={0.78}`, brightening the left shaded side symmetrically without washing out fur depth.
  - **Center-axis coding astronaut alignment (`src/styles/projects.css`)**:
    - Updated `.projects-header-aside` to `align-items: center; transform: translateY(28px);` (and `translateY(8px)` on mobile), lowering the coding astronaut GIF and aligning its horizontal center axis directly with `More on Cosmic AE`.
- **Verification**:
  - `npx tsc --noEmit`: `0` errors; `npx vite build`: `✓ built in 3.45s` (`483` modules; `dist/assets/index-Dfyv3XkK.css` `65.71 kB`, `dist/assets/index-B7XDyDeP.js` `1,099.98 kB`).
  - Headless Chrome Playwright across `1440×900`, `768×1024`, and `390×844` verified `overflow=False`, `ERRORS: NONE`, seamless white background under `T h a n k Y O :)`, evenly lit purple `Download Resume` CTA, and collinear center-axis alignment between `astronaut-coding.gif` and `More on Cosmic AE`.
- **Remaining Work**:
  - Add final `Prakash-A-Resume.pdf` under `public/assets/resume/` (or set `VITE_RESUME_URL`), wire `VITE_COSMIC_AE_CHANNEL_URL`, real `#contact` links, upcoming before/after section, and obtain owner approval before publishing.

### 2026-11-30 — Antigravity · Cosmic Cutz 2K Nano Banana HD Dashboard, Staggered 3D Left-Tilt Parallax Pills, Uniform What I Do Tiles, GitHub Launch CTA & Seamless Right Tree Fade

- **Decisions & Changes**:
  - **2K UI upscale (`public/assets/cosmic-cutz/cosmic-dashboard.webp`)**: Upscaled the clean cropped `Cosmic Cutz 2.0` screenshot (`994×493`) via Nano Banana (`image-generator`) to crisp `1376×768` (`119.9 KB` WebP), removed the synthetic window header chrome and blurry low-res card raster crops.
  - **3D left-tilted stage & staggered floating parallax pills (`src/components/cosmic-cutz/CosmicCutzSection.tsx`, `src/styles/cosmic-cutz.css`)**:
    - Framed the real UI in a base left-leaning 3D perspective (`rotateY(-10deg) rotateX(3.5deg) rotateZ(-1.4deg)` + mouse spring tilt & scroll depth separation) surrounded by three crisp vector frosted floating pills at staggered non-collinear coordinates (`Auto-Clip` upper-left, `Edit Clip` mid-right, `Export` bottom-left).
  - **Uniform `What I Do`-styled capability tiles & GitHub `Explore project` CTA (`CosmicCutzSection.tsx`, `.env.example`, `src/vite-env.d.ts`)**:
    - Switched `.cc-whatido-grid` to uniform-height (`grid-auto-rows: 1fr`) `.what-i-do-card` styling with matching pastel corner accents and gradient badge icons, removing hover-triggered widget swaps.
    - Removed `Local Engine · On-Device AI` label and replaced the play/double-arrow button with a crisp frosted `Explore project` `<a href={VITE_COSMIC_CUTZ_GITHUB_URL || 'https://github.com/prakashcodez'}>` GitHub link featuring animated diagonal arrow launch on hover.
  - **Right-side autumn tree fade & contrast (`src/styles/cosmic-cutz.css`)**:
    - Brought `.cc-tree-backdrop` cleanly inside section vertical padding (`top: 18px; bottom: 18px`) with compound multi-edge mask + `.cc-tree-edge-seal` vignette matching `#f6f8fc`, eliminating abrupt top clipping while tuning `opacity: 0.54; filter: contrast(1.18) saturate(1.1);` so tree silhouettes blend delicately with clear contrast.
- **Verification**:
  - `npx tsc --noEmit`: `0` errors; `npx vite build`: `✓ built in 3.97s` (`485` modules; `dist/index.html` `1.50 kB`, `dist/assets/index-BqG3H9oe.css` `74.09 kB`, `dist/assets/index-CYQbtbj5.js` `1,110.73 kB`).
  - Headless Chrome Playwright across `1440×900`, `768×1024`, and `390×844` verified `overflow=False`, `card_heights: [74, 74, 74, 74]`, `explore_href: https://github.com/prakashcodez`, `ERRORS: NONE`, and clean desktop/mobile visual polish.
- **Remaining Work**:
  - Confirm exact Cosmic Cutz repository path for `VITE_COSMIC_CUTZ_GITHUB_URL`, add `Prakash-A-Resume.pdf` (`VITE_RESUME_URL`), wire `VITE_COSMIC_AE_CHANNEL_URL`, real `#contact` links, and obtain owner approval before publishing.

### 2026-11-30 — Antigravity · My Creative Toolkit 3D Wheel, Cosmic Cutz 4-Pill Framing & Explore CTA, More Loading Sphere Fix, Coding Astronaut Cloud Nest, MoodSpire Palette & Surgical Hero Tweaks

- **Decisions & Changes**:
  - **My Creative Toolkit WebGL 3D Paddle Wheel (`src/components/tools/AppIconPaddleWheel.tsx`, `src/components/about/About.tsx`, `src/styles/about.css`)**:
    - Replaced the static `Tools` index section after `#cosmic-cutz` with `<section id="toolkit">` featuring a `My Creative Toolkit.` `<TextRepel>` header, balanced 3+3 software pipeline pills, and the interactive WebGL 3D `AppIconPaddleWheel` carousel (`count: 8`, `size: 162`, `ringRadius: 100`, `cornerRadius: 19`, `speed: 100`, `hover: 100`, responsive stage scaling across mobile to desktop without fixed `1200px` overflow, and studio-drawn `Ae`, `Pr`, `Resolve`, `Blender`, `Ps`, `Au`, `Motion`, and `Cosmic Cutz` fallback tiles ready for custom `images` uploads).
  - **Hero surgical refinements (`src/components/hero/Hero.tsx`, `src/styles/hero.css`)**:
    - Removed only the floating right-hand film-strip badge (`.layer-film`) and unused `FilmStripInner` import, and increased mouse-move pointer parallax `depthX`/`depthY` amplitudes (~1.5× within overscan bounds, spring `{ stiffness: 105, damping: 22, mass: 0.65 }`) without changing any other Hero layout, typography, astronaut, or CTAs.
  - **Selected Work clouds & `More loading...` sphere (`src/components/projects/SelectedWorkSection.tsx`, `src/components/projects/MoreEditsCard.tsx`, `src/styles/projects.css`)**:
    - Replaced the centered `.projects-cloud-layer--front` veil with widening rear cloud cushion (`.projects-cloud-layer--back`, `z-index: 1`) plus flanking outer-lower clouds (`.projects-cloud-layer--front-left` & `.projects-cloud-layer--front-right`, `z-index: 3`) so `astronaut-coding.gif` remains opaque, sharp, and centered inside the parallax cloud nest.
    - Updated `MoreEditsCard` label from `"More edits loading..."` to `"More loading..."`, shrank the capsule to `114.1px × 25.8px` inside the `PearlSpume` sphere (`scale={88}`), removed the side sparkle icon, and removed click/scroll navigation (`pointer-events: none`, `role="status"`).
  - **Cosmic Cutz refinements (`src/components/cosmic-cutz/CosmicCutzSection.tsx`, `src/styles/cosmic-cutz.css`, `src/components/hero/MohairButton.tsx`, `src/components/shared/Icons.tsx`)**:
    - Docked four staggered left-tilted parallax floating pills (`Auto-Clip`, `Captions`, `Edit Clip`, `Export`) closely around the tilted dashboard frame corners, removed the obscured right-side tree backdrop cleanly, added `icon="github"` + anchor `href` support to `MohairButton`, and switched `Explore Project` to `<MohairButton>` matching `View Work`'s tactile pill silhouette with no trailing `↗` arrow.
  - **MoodSpire website palette (`src/components/about/About.tsx`)**:
    - Harmonized `T h a n k Y O :)` keycaps strictly to the site palette (`#F1F5FC` porcelain keys with `#141C33` ink; `#3B78F2` Hero cobalt, `#57B9F8` sky cerulean, `#757BF4` periwinkle, and `#A480FA` boot lavender with `#FAFCFF` off-white legends so `MoodSpire`'s `ownColor` check renders bright crisp ink with zero dark glass rim artifacts).
- **Verification**:
  - `npx tsc --noEmit`: `0` errors; `npx vite build`: `✓ built in 3.73s` (`486` modules; `dist/index.html` `1.50 kB`, `dist/assets/index-DJLtqdoo.css` `71.40 kB`, `dist/assets/index-BTiAJrZK.js` `1,128.09 kB`).
  - Headless Chrome Playwright (`1440×900`, `768×1024`, `390×844` with WebGL SwiftShader): verified `overflow_desktop: False`, `overflow_tablet: False`, `overflow_mobile: False`, `film_count: 0`, Hero pointer parallax transform (`matrix(1, 0, 0, 1, -11.5426, -7.22669)`), `more_click_scroll_delta: 0`, `pill_box` (`114.1px × 25.8px`) centered cleanly inside `.work-more-stage`, `cc_pills_count: 4`, `explore_href: https://github.com/prakashcodez`, zero console/page/network errors, and inspected all rendered screenshots visually.
- **Remaining Work**:
  - Upload/wire custom software icons for `AppIconPaddleWheel` (`#toolkit`), confirm exact Cosmic Cutz repo path for `VITE_COSMIC_CUTZ_GITHUB_URL`, sign into GitHub CLI (`gh auth login`) and set `origin` before pushing with owner approval, add `Prakash-A-Resume.pdf` (`VITE_RESUME_URL`), and wire `VITE_COSMIC_AE_CHANNEL_URL` and real `#contact` links.

### 2026-11-30 — Antigravity · GitHub Sync (`prakashcodez/prakash-portfolio`), Selected Work 3-Plane Cloud Parallax & Inspiration `My Creative Toolkit` Diorama with Uploaded Icons + Glow

- **Decisions & Changes**:
  - **GitHub repository setup & continuous pushes (`prakashcodez/prakash-portfolio`)**:
    - Verified authenticated `gh` account (`prakashcodez`), created `https://github.com/prakashcodez/prakash-portfolio.git`, pushed prior checkpoint (`4042c36`) to `origin/master`, and wired `CosmicCutzSection.tsx` fallback `COSMIC_CUTZ_GITHUB_URL` to the verified `https://github.com/prakashcodez/COSMIC-CUTZ` repository.
  - **Selected Work 3-layer parallax cloud nest (`src/components/projects/SelectedWorkSection.tsx`, `src/styles/projects.css`)**:
    - Built 3 separate depth planes around `astronaut-coding.gif`: plush back cumulus bank (`cloud-03.webp` + `cloud-06.webp`, `z-index: 1`, slower parallax), sharp unfaded coding island middle layer (`z-index: 2`), and 3 independent foreground parallax clouds (`cloud-02.webp`, `cloud-01.webp`, `bank-b.webp`, `z-index: 3`) with asymmetric pointer + scroll velocities (`26px`, `32px`, `38px`).
  - **Optimized Toolkit assets (`public/assets/tools/*`)**:
    - Processed all 8 uploaded software icons into uniform `512×512` WebP assets (`ae.webp`, `pr.webp`, `capcut.webp`, `ai.webp`, `figma.webp`, `canva.webp`, `topaz.webp`, `blender.webp`), converted the uploaded floating grassy island to `toolkit-island.webp` (`1024×524` WebP, `81.5 KB`), copied `Astronaut’s Magical Island Greeting.gif` (`313×313`, `16` frames) to `astronaut-toolkit.gif` + `astronaut-toolkit-static.webp`, and generated + alpha-matted a Nano Banana orbital vortex asset (`toolkit-halo.webp`, `768×768` WebP).
  - **`My Creative Toolkit` diorama + card showcase (`src/components/tools/CreativeToolkitSection.tsx`, `src/components/tools/AppIconPaddleWheel.tsx`, `src/styles/toolkit.css`, `src/main.tsx`, `src/components/about/About.tsx`, `src/styles/about.css`)**:
    - Added WebGL `uGlow` bevel luminance + sapphire/lavender ambient aura (`glow`, `drop-shadow`, `.toolkit-wheel-aura`) and curved orbital tilt (`tilt: 14`, `eyeLevel: 2`) to `AppIconPaddleWheel`, populated cleanly with all 8 uploaded software icons (`size={108}`, `ringRadius={84}`, `cornerRadius={21}`).
    - Replaced the single-column toolkit strip with a two-column layout pairing the left parallax cloud + floating island + Nano Banana halo + revolving `AppIconPaddleWheel` + `astronaut-toolkit.gif` stage (with zero extra arrows, dots, or astronaut touching overlays) alongside the right editorial heading and `4×2` (`2×4` on tablet/mobile) software card grid (zero horizontal auto-scrolling nav strip).
- **Verification**:
  - `npx tsc --noEmit`: `0` errors; `npx vite build`: `✓ built in 3.48s` (`488` modules; `dist/index.html` `1.50 kB`, `dist/assets/index-CRDgP8LT.css` `77.40 kB`, `dist/assets/index-BZyp8b5u.js` `1,133.28 kB`).
  - Headless Chrome Playwright (`1440×900`, `768×1024`, `390×844` with WebGL SwiftShader): verified `overflow_desktop: False`, `overflow_tablet: False`, `overflow_mobile: False`, `explore_href: https://github.com/prakashcodez/COSMIC-CUTZ`, `film_count: 0`, `more_click_scroll_delta: 0`, zero console/page/request errors, and visually inspected `selected_work_top.png`, `cosmic_cutz_desktop.png`, `toolkit_desktop.png`, `toolkit_tablet.png`, and `toolkit_mobile.png`.
- **Remaining Work**:
  - Add final `Prakash-A-Resume.pdf` under `public/assets/resume/` (or set `VITE_RESUME_URL`), wire `VITE_COSMIC_AE_CHANNEL_URL`, real `#contact` links, and deploy/enable GitHub Pages or Vercel when ready.

### 2026-11-30 — Antigravity · Toolkit What-I-Do Card Match, Enlarged Astronaut + Multi-Cloud Diorama, Compact Glowing App Wheel, Two-Cloud Selected Work Fix & GitHub Push

- **Decisions & Changes**:
  - **My Creative Toolkit refinements (`src/components/tools/CreativeToolkitSection.tsx`, `src/components/tools/AppIconPaddleWheel.tsx`, `src/styles/toolkit.css`)**:
    - Removed the conflicting background `toolkit-island.webp` overlay so `astronaut-toolkit.gif` (`clamp(252px, 26.5vw, 312px)`) stands cleanly on its own island without secondary rock bleed-through.
    - Enlarged the astronaut GIF and added six multi-depth parallax clouds (`cloud-03.webp`, `cloud-06.webp`, `bank-a.webp` behind/mid; `cloud-02.webp`, `cloud-01.webp`, `bank-b.webp` front/floor) around him and the `toolkit-halo.webp` vortex.
    - Scaled down the orbiting `AppIconPaddleWheel` icons (`size={76}`, `ringRadius={82}`, `cornerRadius={19}`) and boosted `uGlow` (`glow={85}`) + sapphire/lavender canvas glow aura so the floating app badges radiate clearly around the top arc.
    - Converted the 8 right-column software tiles to match the exact single-row `.what-i-do-card` pattern (`what-i-do-card-badge` icon + `what-i-do-card-divider` + `what-i-do-card-title` + curved pastel corner splash) in a `2×4` desktop (`1fr` mobile) grid, adding `--amber` and `--peach` badge modifiers.
  - **Selected Work two-front-cloud fix (`src/components/projects/SelectedWorkSection.tsx`, `src/styles/projects.css`)**:
    - Removed the translucent middle floor cloud (`.projects-cloud-layer--front-floor`) and secondary back mist (`.projects-cloud-layer--back-mist`) so only 1 crisp back cloud (`cloud-03.webp`) and 2 opaque front clouds (`cloud-02.webp`, `cloud-01.webp`) frame and tuck the lower rock/waterfall tip cleanly without translucent GIF bleed-through.
- **Verification**:
  - `npx tsc --noEmit`: `0` errors; `npx vite build`: `✓ built in 3.67s` (`488` modules; `dist/assets/index-B9lRjrwZ.css` `75.48 kB`, `dist/assets/index-BVgDesmk.js` `1,132.74 kB`).
  - Headless Chrome Playwright (`1440×900`, `768×1024`, `390×844`): verified `overflow_desktop: False`, `overflow_tablet: False`, `overflow_mobile: False`, `explore_href: https://github.com/prakashcodez/COSMIC-CUTZ`, zero console/page/request errors, and visually inspected zoomed `selected_work_astro_zoom.png`, `selected_work_top.png`, `toolkit_desktop.png`, `toolkit_tablet.png`, and `toolkit_mobile.png`.
- **Remaining Work**:
  - Add final `Prakash-A-Resume.pdf` under `public/assets/resume/` (or set `VITE_RESUME_URL`), wire `VITE_COSMIC_AE_CHANNEL_URL`, real `#contact` links, and deploy to GitHub Pages / Vercel when ready.

### 2026-11-30 — Antigravity · Toolkit Compact Opaque-Top Front Clouds, Unclipped Subtle Wheel Glow, Bare App Logos & Interactive Summary Dialog

- **Decisions & Changes**:
  - **Opaque-top / bottom-faded compact front clouds (`src/components/tools/CreativeToolkitSection.tsx`, `src/styles/toolkit.css`)**:
    - Removed `.toolkit-cloud--front-floor`, reduced the two foreground clouds (`.toolkit-cloud--front-left`, `.toolkit-cloud--front-right`) to `width: 44%` at `bottom: -14%/-12%` with bottom-only soft alpha masking so their crests stay solid and never obscure the astronaut's boots, flowers, rock island, or adjacent tool tiles.
  - **Unclipped subtle glow halo (`src/components/tools/AppIconPaddleWheel.tsx`, `src/styles/toolkit.css`)**:
    - Switched `AppIconPaddleWheel` root container from `overflow: hidden` to `overflow: visible`, tuned `glow={34}` with softer bevel rim luminance and gentle canvas shadow, added radial perimeter masking to `.toolkit-halo-wrap`, and softened `.toolkit-wheel-aura` so zero rectangular top cutoffs appear.
  - **Bare app logos & click-to-open summary window (`src/components/tools/CreativeToolkitSection.tsx`, `src/styles/toolkit.css`)**:
    - Removed the outer colored square box wrapper around software logos and enlarged each bare rounded icon directly (`44×44px`).
    - Made every software tile interactive (`<button>` with `>` chevron cue) opening an accessible frosted-glass summary dialog (`role="dialog"`, backdrop click & `Escape` dismissal) displaying the app icon, role badge, tailored pipeline summary, and specialty tags for all 8 tools.
- **Verification**:
  - `npx tsc --noEmit`: `0` errors; `npx vite build`: `✓ built in 3.76s` (`488` modules; `dist/assets/index-BgKNSiyv.css` `78.99 kB`, `dist/assets/index-CyomV4eY.js` `1,136.28 kB`).
  - Headless Chrome Playwright (`1440×900`, `768×1024`, `390×844`): verified `summary_open: True`, `summary_closed: True`, `overflow_desktop: False`, `overflow_tablet: False`, `overflow_mobile: False`, zero console/page/request errors, and visually inspected `toolkit_desktop.png`, `toolkit_diorama_zoom.png`, `toolkit_summary_modal.png`, `toolkit_tablet.png`, and `toolkit_mobile.png`.
- **Remaining Work**:
  - Add final `Prakash-A-Resume.pdf` under `public/assets/resume/` (or set `VITE_RESUME_URL`), wire `VITE_COSMIC_AE_CHANNEL_URL`, real `#contact` links, and deploy to GitHub Pages / Vercel when ready.

### Below-Rock Foreground Parallax Clouds (`#toolkit`)
- **Changes**:
  - Converted and tight-cropped (`alpha > 6`) the two low-height transparent cloud PNGs to optimized RGBA WebPs under `public/assets/tools/`: `cloud-ribbon.webp` (`720x261`, `53,990` bytes) and `cloud-cumulus.webp` (`720x315`, `70,666` bytes).
  - Updated `src/components/tools/CreativeToolkitSection.tsx` and `src/styles/toolkit.css` to layer `.toolkit-cloud--below-cumulus` and `.toolkit-cloud--below-ribbon` at `z-index: 5` in front of `.toolkit-cloud--front-left` / `.toolkit-cloud--front-right` (`z-index: 4`) and across the lower rock tip, with directional horizontal pointer parallax (`[-40, 40]` and `[-48, 48]`), vertical pointer+scroll parallax (`[-19, 19]` + `[34, -34]`), crisp opaque tops, and soft bottom edge fade.
- **Verification**:
  - `npx tsc --noEmit`: 0 errors.
  - `npx vite build`: `✓ built in 3.75s` (`488` modules; `dist/assets/index-GInI0PS7.css` `79.45 kB`, `dist/assets/index-C_XrRB5c.js` `1,136.92 kB`).
  - Playwright `verify_site.py`: `overflow_desktop: False`, `overflow_tablet: False`, `overflow_mobile: False`, `summary_open: True`, `summary_closed: True`, `console_errs: []`, `page_errs: []`, `req_fails: []`; visual inspection confirmed clean layering on desktop (`toolkit_desktop.png`, `toolkit_diorama_zoom.png`), tablet (`toolkit_tablet.png`), and mobile (`toolkit_mobile.png`).
- **Remaining Work**:
  - Add final `Prakash-A-Resume.pdf` under `public/assets/resume/` (or set `VITE_RESUME_URL`), wire `VITE_COSMIC_AE_CHANNEL_URL`, real `#contact` links, and deploy to GitHub Pages / Vercel when ready.

### Denser Multi-Plane Clouds & Scroll Depth in `#toolkit`
- **Changes**:
  - Added three additional cloud depth layers in `src/components/tools/CreativeToolkitSection.tsx` and `src/styles/toolkit.css`: `.toolkit-cloud--back-base` (`clouds/bank-a.webp`, `z-index: 1`), `.toolkit-cloud--mid-right` (`clouds/cloud-05.webp`, `z-index: 1`), and `.toolkit-cloud--below-bank` (`clouds/bank-b.webp`, `z-index: 4`), and tightened flanking/below-rock positioning (`bottom: -4%` to `-14%`, wider mobile scales) so the lower cliff rock tip rests in a full dense cloud sea while keeping boots and grass clear.
  - Increased scroll parallax displacement and added opposing horizontal `scrollYProgress` cross-drift across back, mid, flanking, and below-rock planes so scrolling on touchscreens moves depth layers visibly without accelerometer permissions.
- **Verification**:
  - `npx tsc --noEmit`: 0 errors.
  - `npx vite build`: `✓ built in 3.50s` (`488` modules; `dist/index.html` `1.50 kB`, `dist/assets/index-DXeTD6ZS.css` `80.64 kB`, `dist/assets/index-Co6pwRFh.js` `1,138.21 kB`).
  - Playwright `verify_site.py`: `overflow_desktop: False`, `overflow_tablet: False`, `overflow_mobile: False`, `summary_open: True`, `summary_closed: True`, `console_errs: []`, `page_errs: []`, `req_fails: []`; visually inspected updated `toolkit_desktop.png`, `toolkit_diorama_zoom.png`, `toolkit_tablet.png`, and `toolkit_mobile.png`.
- **Remaining Work**:
  - Optionally enable scroll-driven depth cross-drift and touch-pan support on `#home`, `#projects`, and `#cosmic-cutz` for mobile parity; add final `Prakash-A-Resume.pdf`, `VITE_COSMIC_AE_CHANNEL_URL`, and real `#contact` links.

### 2026-12-01 — Antigravity · Resume PDF, Cosmic AE YouTube Link, Selected Work Cloud Stack, Merged Holo Lanyard Badge & Let's Connect Footer
- **Changes**:
  - **Organized Assets & Resume (`public/assets/*`)**:
    - Installed uploaded resume PDF at `public/assets/resume/Prakash-A-Resume.pdf` (`958,059` bytes) and wired direct `download="Prakash-A-Resume.pdf"` anchors in both `Hero.tsx` (`MohairButton`) and `ContactSection.tsx` (zero async preflight delay on mobile).
    - Installed animated waving astronaut GIF (`astronaut-wave.gif`, `316x314`, `16` frames) + `astronaut-wave-static.webp` into `public/assets/astronaut/`, moved toolkit astronaut GIF/static and below-rock clouds (`cloud-cumulus.webp`, `cloud-ribbon.webp`) into `public/assets/astronaut/` and `public/assets/clouds/`, and removed 7 obsolete unused public files (`ORPHANS: []`, `49` live files).
  - **Selected Work Cloud Stacks & YouTube Channel (`src/components/projects/SelectedWorkSection.tsx`, `src/styles/projects.css`, `src/data/selectedWork.ts`, `src/lib/videoCatalog.ts`)**:
    - Wired `"More on Cosmic AE"` directly to `https://youtube.com/@cosmic-ae?si=PkzXZJF1S3MSuxAd` via `DEFAULT_COSMIC_AE_CHANNEL_URL`.
    - Kept one solid lower-left cloud (`.projects-cloud-layer--front-left`) and layered two stacked right clouds (larger `cloud-01.webp` behind smaller `cloud-ribbon.webp` foreground stack).
  - **Let's Connect Contact Section, Merged Physics Holo-Lanyard ID Card & Colophon Capstone (`src/components/contact/ContactSection.tsx`, `src/components/contact/CosmicLanyardBadge.tsx`, `src/styles/contact.css`, `src/components/about/About.tsx`, `src/components/shared/Icons.tsx`, `src/styles/about.css`, `src/main.tsx`)**:
    - Built `"Let's connect."` section with one-click copyable email (`prakashcodez@gmail.com`), LinkedIn (`linkedin.com/in/prakash-cz`), YouTube (`@cosmic-ae`), and primary Cobalt `Download Resume` CTA — zero phone number exposed anywhere in UI or code.
    - Merged `SwingingLanyardBadge` Verlet rope/crimp/split-ring physics and frosted holder sleeve with `HoloFlipBadge` holographic flip design: front displays `PRAKASH A`, 5 stars, animated aurora + waving astronaut GIF window, `EDITOR · DEVELOPER`, and `LEARNING 100` / `BORED 47` / `CREATIVE 91` animated stat bars; back replaces placeholder text with the full-portrait `CREATOR PASS` card view.
    - Placed the `Prakash A | Video editing · Motion graphics | Back to top ↑` colophon bar strictly below `Let's connect.` and above the `ThankYO :)` 3D `MoodSpire` footer capstone.
- **Verification**:
  - `npx tsc --noEmit`: 0 errors; `npx vite build`: `✓ built in 3.87s` (`491` modules; `dist/index.html` `1.50 kB`, `dist/assets/index-DGgbmq1T.css` `91.47 kB`, `dist/assets/index-CSmaYcyf.js` `1,164.60 kB`).
  - Audit & Playwright `verify_site.py`: `PUBLIC COUNT: 49 ORPHANS: []`, `PHONE LEAKS IN CODE: []`, `phone_leak_count: 0`, `pdf_ok: {'ok': True, 'status': 200, 'ct': 'application/pdf', 'size': 958059}`, `cosmic_ae_href: 'https://youtube.com/@cosmic-ae?si=PkzXZJF1S3MSuxAd'`, `copied_label: 'Copied'`, `order_ok: {'contact_above_back': True, 'back_above_thankyou': True}`, `overflow_desktop: False`, `overflow_tablet: False`, `overflow_mobile: False`, `broken_imgs: []`, empty `console_errs`/`page_errs`/`req_fails`, plus visual inspection across desktop, zoomed, tablet, and mobile captures.
- **Remaining Work**:
  - Deploy updated `dist/` build to Cloudflare Pages with owner approval; optionally add scroll-driven X/Y parallax cross-drift across upper sections (`#home`, `#projects`, `#cosmic-cutz`) for mobile parity.

### 2026-12-01 — Antigravity · `cloud-05.webp` Replacement, Longer Hanging Lanyard Strap Physics & Dev Server
- **Changes**:
  - Converted and tight-cropped the newly supplied pastel cumulus cloud PNG into `public/assets/clouds/cloud-05.webp` (`995x525` RGBA WebP, `84,982` bytes), automatically updating all 3 live placements (`src/data/whatIDo.ts`, `src/components/tools/CreativeToolkitSection.tsx`, `src/components/contact/ContactSection.tsx`).
  - Lengthened the hanging lanyard strap and expanded free vertical physics travel in `src/components/contact/CosmicLanyardBadge.tsx` and `src/styles/contact.css`: updated `computeGeom()` (`hW` max `224` / `H * 0.44`, `jy = Math.max(84, Math.round(H * 0.24))`, `spread = 68 * s`), increased `.lanyard-badge-stage` height (`clamp(465px, 49vw, 535px)` desktop, `clamp(410px, 104vw, 465px)` mobile), and adjusted `stepPhysics`/`keepIn` (`g = 11.5 * H`, `reach = 1.28`, `padBottom = 6`) so the card hangs on a visibly longer strap and drops/bounces cleanly without hitting the lower physics boundary prematurely.
  - Started local Vite dev server (`npx vite --port 5173`, `http://localhost:5173/`).
- **Verification**:
  - `npx tsc --noEmit`: 0 errors; `npx vite build`: `✓ built in 5.07s` (`491` modules; `dist/index.html` `1.50 kB`, `dist/assets/index-56p4r3iU.css` `91.47 kB`, `dist/assets/index-BnZZflqZ.js` `1,164.61 kB`).
  - Playwright `verify_site.py`: `overflow_desktop: False`, `overflow_tablet: False`, `overflow_mobile: False`, `broken_imgs: []`, `phone_leak_count: 0`, empty `console_errs`/`page_errs`/`req_fails`; visually inspected `what_i_do_desktop.png`, `toolkit_desktop.png`, `contact_desktop_front.png`, `contact_desktop_back.png`, and `contact_mobile.png`.
- **Remaining Work**:
  - Deploy updated `dist/` build to Cloudflare Pages with owner approval; optionally add scroll-driven X/Y parallax cross-drift across upper sections (`#home`, `#projects`, `#cosmic-cutz`) for mobile parity.

### 2026-12-01 — Antigravity · Connected Lanyard Split-Ring Clasp & Contact Mohair Download Resume Button
- **Changes**:
  - **Physical hook-to-slot connection (`src/components/contact/CosmicLanyardBadge.tsx`, `src/styles/contact.css`)**:
    - Unified `slotY` geometry (`18 * (hW / 260)`) directly with `.lanyard-sleeve-holes` (`top: px(14)`, height `px(8)`) so physics pivot `P` sits dead-center inside the recessed oval `.lanyard-slot`.
    - Removed the detached `.lanyard-clip-tab` overlay and added a synchronized foreground `<canvas className="lanyard-front-canvas">` (`z-index: 6`) that renders the crimp cap, jump ring, and bright front split-ring arc + drop shadow passing over the card top rim directly into the slot while `lanyard-rope-canvas` (`z-index: 1`) renders the rear shaded loop behind the card.
  - **Fur/Mohair `Download Resume` CTA (`src/components/contact/ContactSection.tsx`, `src/styles/contact.css`)**:
    - Replaced the flat `.contact-resume-pill` link in `#contact` with `<MohairButton>` (`.contact-resume-mohair`, Cobalt `#3B78F2` fur + `#DCEBFF` tips, `icon="download"`, `download="Prakash-A-Resume.pdf"`) matching Hero and Cosmic Cutz, with `14px 16px` action-row spacing.
- **Verification**:
  - `npx tsc --noEmit`: 0 errors; `npx vite build`: `✓ built in 4.32s` (`491` modules; `dist/index.html` `1.50 kB`, `dist/assets/index-DPZ51cw1.css` `90.61 kB`, `dist/assets/index-Dy3q-BjS.js` `1,165.19 kB`).
  - Playwright `verify_site.py`: `hero_resume_dl: 'Prakash-A-Resume.pdf'`, `pdf_ok` (`200`, `application/pdf`, `958059` bytes), `contact_links.resume_dl: 'Prakash-A-Resume.pdf'`, `overflow_desktop: False`, `overflow_tablet: False`, `overflow_mobile: False`, `broken_imgs: []`, `phone_leak_count: 0`, empty `console_errs`/`page_errs`/`req_fails`; visually inspected `contact_hook_zoom.png`, `contact_cta_zoom.png`, `contact_desktop_front.png`, `contact_desktop_back.png`, and `contact_mobile.png`.
- **Remaining Work**:
  - Deploy updated `dist/` build to Cloudflare Pages with owner approval; optionally add scroll-driven X/Y parallax cross-drift across upper sections (`#home`, `#projects`, `#cosmic-cutz`) for mobile parity.

### 2026-12-04 — Antigravity · Motion Graphics (`MUSE AI`) Addition, What I Do Cloud Edge Feathering & Local Server Restart
- **Changes**:
  - **Motion graphics filter & `MUSE AI` Short (`src/data/selectedWork.ts`, `public/assets/projects/muse-ai-poster.webp`)**:
    - Added `{ id: 'motion-graphics', label: 'Motion graphics' }` to `WORK_FILTERS` (`All`, `Motion graphics`, `Reels`, `Talking-head`).
    - Added `MUSE AI` (`id: 'muse-ai'`, `durationSeconds: 32`, `aspectRatio: '9:16'`, `category: 'motion-graphics'`, `youtubeUrl: 'https://youtube.com/shorts/wVisawUVUYo'`) backed by custom clean `16:9` poster `public/assets/projects/muse-ai-poster.webp` (`960x540`, `22,464` bytes).
  - **Upcoming card 1-column copy fit (`src/components/projects/MoreEditsCard.tsx`)**:
    - Adjusted `layoutVariant === 'span1'` subcopy in the 6-slot `All` grid so the compact footer displays `Upcoming cuts` / `Hover · drag` without ellipsis truncation.
  - **What I Do cloud stage 4-edge alpha feathering (`src/components/about/WhatIDoSection.tsx`, `src/styles/about.css`)**:
    - Removed `.wid-edge-seal` and stale `.contact-section` CSS rule, and applied 4-edge + radial alpha composited masking (`mask-composite: intersect`) directly to `.what-i-do-cloud-stage` and `.wid-sky-layer` / `.wid-sky-haze-img` (`opacity: 0.34`) so the cloud backdrop melts seamlessly into `#f8fafc` with zero straight border cutoffs or semicircular halo rim.
  - **Dev server restart**: Restarted Vite local dev server (`npx vite --port 5173`, serving `http://localhost:5173/`).
- **Decisions**:
  - Clarified Cloudflare deployment state for the owner: edits live locally and on GitHub `origin/master` until Cloudflare rebuilds/publishes the updated commit or `dist/` bundle.
- **Verification**:
  - `npx tsc --noEmit`: 0 errors; `npx vite build`: `✓ built in 3.69s` (`491` modules; `dist/index.html` `1.50 kB`, `dist/assets/index-dII2psGo.css` `90.91 kB`, `dist/assets/index-BmX-fvpY.js` `1,165.88 kB`).
  - Privacy scan across `src/` & `index.html`: `phone_leaks_src: []`.
  - Playwright `verify_site.py`: `all_cards_count: 5`, `motion_cards_count: 1`, `overflow_desktop: False`, `overflow_tablet: False`, `overflow_mobile: False`, `hero_resume_dl: 'Prakash-A-Resume.pdf'`, `pdf_ok` (`200`, `application/pdf`, `958059` bytes), `cosmic_ae_href: 'https://youtube.com/@cosmic-ae?si=PkzXZJF1S3MSuxAd'`, `explore_href: 'https://github.com/prakashcodez/COSMIC-CUTZ'`, `summary_open: True`, `summary_closed: True`, `copied_label: 'Copied'`, `order_ok: {'contact_above_back': True, 'back_above_thankyou': True}`, `phone_leak_count: 0`, `broken_imgs: []`, empty `console_errs`/`page_errs`/`req_fails`; visually inspected `what_i_do_stage_zoom.png`, `what_i_do_desktop.png`, `selected_work_top.png`, `selected_work_grid.png`, and `selected_work_astro_zoom.png`.
- **Remaining Work**:
  - Publish/redeploy the new `master` commit (`dist/`) to Cloudflare (via owner-triggered deploy or Git integration); optionally add scroll-driven X/Y parallax cross-drift on mobile or interactive `DeviceOrientationEvent` tilt permission prompt if desired.

### 2026-12-04 — Antigravity · Portaled Toolkit Summary Modal Scroll-Lock & Mobile Scroll + Gyro Parallax
- **Changes**:
  - **Fixed Toolkit Summary Modal scroll stacking bleed (`src/components/tools/CreativeToolkitSection.tsx`, `src/styles/toolkit.css`)**:
    - Portaled `.toolkit-summary-backdrop` and `.toolkit-summary-window` to `document.body` via `createPortal` (escaped `#toolkit`'s `z-index: 2` stacking context) and set `.toolkit-summary-backdrop` `z-index: 120` (matching `.work-modal-backdrop`, safely above `--z-nav` and `#contact`).
    - Added background scroll lock (`overflow = 'hidden'` on `html` & `body` with scrollbar-width compensation) while a tool dialog is open plus a defensive `scroll` auto-dismiss (>24px delta) and clean style restoration on close/Escape.
  - **Modular Mobile Scroll + Gyroscope Parallax (`src/lib/useMobileParallax.ts`, `Hero.tsx`, `About.tsx`, `WhatIDoSection.tsx`, `SelectedWorkSection.tsx`, `CosmicCutzSection.tsx`, `CreativeToolkitSection.tsx`)**:
    - Added isolated `useIsFinePointer()` and `useMobileParallax()` utilities driving smooth multi-depth scroll progress (`hero` neutral-at-top + `viewport` entry-to-exit X/Y drift) paired with calibrated passive `DeviceOrientationEvent` tilt (`beta`/`gamma` baseline tracking + gentle drift recentering, paused offscreen via `IntersectionObserver`, zero iOS permission errors).
    - Wired cleanly across `#home` (13+ Hero layers + `SpaceParticles`), `#about` (5-layer studio diorama), `#what-i-do` (5-layer cloud cross-drift), `#projects` (coding astronaut clouds), `#cosmic-cutz` (tilted 3D dashboard + pills), and `#toolkit` (diorama).
- **Decisions**:
  - Attached passive `deviceorientation` listeners directly on secure contexts rather than gating on `requestPermission` absence (since Chromium exposes `requestPermission()` natively while already permitting events), and avoided popping disruptive iOS permission modals automatically—iOS falls back gracefully to full scroll parallax across all sections.
- **Verification**:
  - `npx tsc --noEmit`: 0 errors; `npx vite build`: `✓ built in 4.17s` (`492` modules; `dist/index.html` `1.50 kB`, `dist/assets/index-CPKeInnr.css` `90.91 kB`, `dist/assets/index-C_SBqD65.js` `1,168.77 kB`).
  - Targeted Playwright verification (`verify_fixes.py`):
    - Desktop modal: `parentTag: 'BODY'`, `zIndex: '120'`, `topNavBlockedByBackdrop: True`, wheel scroll locked at `scrollY: 3278`, cleanly unlocked (`''`) on Escape, zero desktop errors.
    - Mobile touch emulation (`has_touch=True, is_mobile=True`, `is_fine_pointer: False`): `hero_at_0: 'none'` -> scroll `hero_at_260: matrix(..., 6.8772, -6.12968)` -> synthetic gyro `hero_after_gyro: matrix(..., 21.9733, 5.53404)`; non-zero scroll deltas verified across About, What I Do, and Cosmic Cutz; `mob_overflow: False`, zero mobile errors.
  - Full `verify_site.py`: `overflow_desktop: False`, `overflow_tablet: False`, `overflow_mobile: False`, `astro_moved: 'matrix(1, 0, 0, 1, -8.89404, -5.56844)'`, `summary_open: True`, `summary_closed: True`, `all_cards_count: 5`, `motion_cards_count: 1`, `phone_leak_count: 0`, `broken_imgs: []`, empty `console_errs`/`page_errs`/`req_fails`.
- **Remaining Work**:
  - Publish/redeploy the updated `master` commit (`dist/`) to Cloudflare with owner approval (or click Retry/Deploy in Cloudflare Dashboard if auto-connected to GitHub `master`).
