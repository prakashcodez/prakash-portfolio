# Cosmic Creative Portfolio

## Current state

Light-theme portfolio flow, WebGL2 `MohairButton` hero CTA, 3D extruded hero role tiles, and deeply redesigned `#about` experience are built and verified in headless Chrome across desktop (`1672×941`, `1440×900`), tablet (`768×1024`), and mobile (`390×844`). Features include:
- Compact sticky glassmorphism navigation capsule (`Home`, `About`, `Projects`, `Contact`) with scroll-spy highlighting and automatic sky-glass to light-quartz transition (`.is-light-surface`), using calm cobalt active highlights (`--studio-cobalt-deep`) on light surfaces.
- `heroref.png`-harmonized hero palette and tactile 3D props:
  - Interactive WebGL2 `MohairButton` (`src/components/hero/MohairButton.tsx`) replacing the `View Work` CTA with a plush royal-sky-blue (`#3B78F2` / `#B8E4FF`) mohair capsule (`PlayTriangle` + `View Work` baked into `uLabel`), singularity-free `layAt()` interior combing, IEEE float16 (`HALF_FLOAT`) lattice/gradient/brush physics, crisp `700` weight typography with tight `0.12` bevel shadow (`LETTER_FRAY = 0.34`), fuller visible fur fibers (`LOCK_LEN0 = 0.049`, `LOCK_LEN1 = 0.031`, `STRAND_W = 1.15`, `lockX = 0.035`, `flyReach = 0.056`), calm sway (`2.8`), `IntersectionObserver` + `document.hidden` + `prefers-reduced-motion` pause/static frame, exact layout sizing parity with `.cta-secondary`, and a refractive glass CTA fallback when WebGL2 is unavailable.
  - Colored thick extruded 3D prism role tiles (`.role-tile--editor` periwinkle-lavender, `.role-tile--creator` cerulean-aqua) with recessed squircle sockets, upper-right sunlight rim highlight, stacked down-left extrusion steps, and centered horizontal split row on `<=640px` mobile.
  - Non-glowing crisp `SpaceParticles` (`--p-rim` pearl/sky/gold/lavender flecks, `16` desktop / `9` mobile-visible) driven by stage-normalized dual springs (`stageFast` + `stageTrail`) with per-particle `useSpring` repulsion.
- Seamless scroll-linked bottom cloud fadeout transitioning into the light-theme editorial studio flow (`#f6f8fc` pure calm resting paper with zero visible icons/grids at rest + `180px` paper grain + sticky viewport-bounded hover aperture `[38, 162]` locked `mod 320` revealing `16` varied multi-colored thin-stroke icons on a `320×320` tile with zero star shapes that never disrupt reading text).
- Redesigned `#about`: left-side-only 4-layer pointer-driven parallax studio stage (`wall-and-lighting.webp` back `±8/±5px`, `editing-desk.webp` mid `±16/±9px`, enlarged 100%-unfaded full `astronaut-hi.gif` hero subject `±22/±12px` behind panoramic front foliage `foreground-leaves.webp` `±34/±16px`), seamless multi-edge `#f6f8fc` mist dissolve overlay (`.about-scene-dissolve`) plus dual-axis masked foreground leaves melting completely before stage bounds (zero top/bottom/right cut lines); bold `800`-weight `TextRepel` `#about-heading` (`Making every frame count.` with `#1477f5` cobalt `count.`), icon-badged `Highlights` (`Since 2020`, `After Effects`, `6+ Years`), natural highlighter-marker accents (`MarkerHighlight.tsx` on `Prakash A`, `2020`, `since 2020`), merged PC editing tools + After Effects editorial bio, 4 `Disciplines` (`01`–`04`), balanced 6-row `Tools` index, calm `#projects` (`Selected edits & motion work` + `astronaut-coding.gif`), and `#contact` + colophon (`Prakash A` · `Video Editor & Motion Designer`).
- Clean hierarchical organization of source masters under `source-assets/`, optimized runtime WebP/GIF assets under `public/assets/{sky,lighting,mountains,clouds,typography,astronaut,about-scene}/`, and modular components under `src/components/{nav,hero,about,shared}/`.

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
  - `src/components/about/About.tsx`, `src/components/about/TextRepel.tsx`, `src/components/about/MarkerHighlight.tsx`: Light-theme editorial studio flow (`#f6f8fc` zero-icon resting paper, `180px` paper grain, sticky viewport-bounded `studio-texture-aperture` `[38, 162]` locked `mod 320` revealing `16` varied multi-colored thin-stroke icons on a `320×320` tile with zero star shapes on hover), left-side 4-layer room parallax stage (`wall-and-lighting.webp`, `editing-desk.webp`, full unfaded enlarged `astronaut-hi.gif`, `foreground-leaves.webp` front foliage with seamless edge fade), bold `800` `TextRepel` `#about-heading` (`Making every frame count.`, `#1477f5` accent on `count.`), icon-badged `Highlights` (`Since 2020`, `After Effects`, `6+ Years`), translucent sky-blue `MarkerHighlight` accents (`Prakash A`, `2020`, `since 2020`), merged PC editing tools + After Effects copy, 4 `Disciplines` rows (`01`–`04`), 6-row editorial `Tools` index, `#projects`, `#contact`, and colophon.
  - `src/components/shared/Icons.tsx`: Unclipped vector artwork (`BrandP`, `ClapperboardIcon` with `180×180` viewBox in periwinkle-indigo, `FilmStripInner` in ice-azure/periwinkle, `OrbitTrail`, soft `SparkleBurst`, `CreatorSparkIcon`, UI icons).

## Layout and animation

- **Desktop (`1440px`, `1672px`)**: Full-bleed sky hero framing a `min(100%, 178svh)` composition stage, WebGL2 `MohairButton` primary CTA, seamless cloud mist dissolve into a clean `#f6f8fc` studio canvas with `[38, 162]` hover aperture, left-only 4-layer parallax studio room stage dissolving softly before `TextRepel` `Making every frame count.`, 3-badge `Highlights`, editorial bio with highlighter markers, 4 `Disciplines`, and 2-column `Tools`.
- **Tablet (`768px`, `1024px`)**: Stacked full-width `#about` parallax studio stage dissolving smoothly into light `#f6f8fc` above left-aligned copy, responsive scaling of hero islands/tiles, and collapsible menu drawer below `720px`.
- **Mobile (`390px`)**: Compact nav + drawer, enlarged hero astronaut overlapping `PRAKASH A`, centered horizontal role tiles below boots, `9` non-overlapping outer-sky micro-particles, stacked room/astronaut stage -> bold `Making every frame count.` copy -> wrapped highlight badges -> single-column `Tools` list.

## Technical architecture

- React 19.2.0, React DOM 19.2.0, Motion (`motion` / `motion/react` 14.14.0), TypeScript 5.9.3, Vite 7.2/7.3.8.
- Production build (`npx tsc --noEmit` then `npx vite build`) outputs `dist/assets/index-Do4B_rUb.css` (`36.80 kB` / `9.42 kB` gzip) and `dist/assets/index-CafcE9uN.js` (`447.37 kB` / `144.43 kB` gzip) with zero TypeScript errors.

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

### 2026-11-29 — Antigravity · 4-layer left studio parallax, highlighter markers, fuller mohair hairs & seamless panoramic foreground (`1039401` + polish)

- **Assets moved/created**:
  - Preserved `01_Background/wall_and_lighting.png`, `02_Midground/editing_desk.png`, `03_Foreground/blurred_leaves.png`, and panoramic `ae5889fa-64f2-431c-9f3b-777895df74de.png` (`foreground_leaves_panoramic.png`) under `source-assets/about-scene/` and exported compressed WebP plates under `public/assets/about-scene/` (`wall-and-lighting.webp` `45.1 KB`, `editing-desk.webp` `184.2 KB`, `foreground-leaves.webp` `253.2 KB`).
- **Files created/modified/removed**:
  - Removed `src/components/about/PencilMark.tsx` and unused `public/assets/about-scene/blurred-leaves.webp`.
  - Created `src/components/about/MarkerHighlight.tsx`: Translucent brushed sky-cyan highlighter-marker component (`.marker-highlight--sky` / `.marker-highlight--soft`, rotated `-0.45deg` behind inline text with zero line-overlap).
  - Updated `src/components/hero/MohairButton.tsx`: Enlarged mohair fibers and outer edge flyaways slightly (`LOCK_LEN0: 0.049`, `LOCK_LEN1: 0.031`, `STRAND_W: 1.15`, `lockX: 0.035`, `flyReach: 0.056`, `LETTER_FRAY: 0.34`) so fur hairs read clearly while preserving crisp white `"▶ View Work"` lettering.
  - Updated `src/components/about/TextRepel.tsx`: Replaced SVG pencil oval wrapper with `#1477f5` `.text-repel-accent` highlight on `count.` inside bold `800`-weight `Making every frame count.` while preserving per-letter repel.
  - Updated `src/components/about/About.tsx` & `src/styles/about.css`: Built isolated left-side 4-layer pointer parallax studio stage (`wall-and-lighting.webp`, `editing-desk.webp`, full enlarged unfaded `astronaut-hi.gif` `445×418px` as primary subject behind panoramic `foreground-leaves.webp`) with a cross-browser `.about-scene-dissolve` `#f6f8fc` mist veil + dual-single-axis masked leaves eliminating all top/bottom/right cut seams while keeping copy stationary (`story_still: true`); upgraded `About` editorial column with blue accent rules, icon-badged `Highlights` (`Since 2020`, `After Effects`, `6+ Years`), `MarkerHighlight` accents (`Prakash A`, `2020`, `since 2020`), and merged PC editing tools + After Effects copy; updated `[38, 162]` hover aperture (`opacity: 0` at rest -> `1` on hover, locked `mod 320`) with `16` varied thin-stroke multi-colored icons (`320×320` tile + `40px` whisper dot matrix, zero stars, text-safe legibility).
- **Verification**:
  - `npx tsc --noEmit`: 0 errors.
  - `npx vite build`: `✓ built in 2.35s` (`468` modules; `dist/index.html` `1.50 kB`, `dist/assets/index-Do4B_rUb.css` `36.80 kB`, `dist/assets/index-CafcE9uN.js` `447.37 kB`).
  - Headless Chrome (`1672×941`, `1440×900`, `768×1024`, `390×844`) verified `0` console/page/request errors, `0` `>=400` responses, `20/20` loaded `<img>`s, `0` horizontal overflow, visible fuller mohair hairs on crisp `View Work`, full enlarged unfaded astronaut behind seamlessly blended front leaves (`bg ±8/±5`, `mid ±16/±9`, `char ±22/±12`, `fg ±34/±16`, `story_still: true`), zero top/bottom/right cut lines, zero pencil SVGs, `#1477f5` `count.`, and denser multi-color hover icon cluster (`opacity: 0 -> 1`). Local checkpoint committed after QA.
