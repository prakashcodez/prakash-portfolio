# Cosmic Creative Portfolio

## Current state

Light-theme portfolio flow is built, reorganized hierarchically, and verified in headless Chromium across desktop (`1672×941`, `1440×900`), tablet (`768×1024`), and mobile (`390×844`). Features include:
- Compact (`48px` height) sticky glassmorphism navigation capsule (`Home`, `About`, `Projects`, `Contact`) with scroll-spy highlighting and automatic sky-glass to light-quartz glass transition (`is-light-surface`) when scrolling into the textured page below.
- Restored unclipped 3D hero icons (`ClapperboardIcon` expanded to `180×180` viewBox + generous drop-shadow filter bounds + `overflow: visible`), emerald-teal `FilmStripInner` glass tile, multi-color studio craft pills (`Video Editor` in ruby-crimson + `Content Creator` in amber-gold), refractive ruby-coral & frosted quartz hero CTAs, and 13 parallax-linked interactive 3D colored particles (`SpaceParticles`) around the astronaut (`astroutgif.gif`).
- Smooth scroll-linked bottom cloud fadeout transitioning seamlessly into the **light-theme textured About section** (`#f6f8fc` archival paper grain + hairline grid web), featuring the supplied `astronaut-celebration.gif` in a refractive frosted glass showcase stage, narrative craft overview, 4 multi-color Core Craft cards, Creative Pipeline, Software Stack, and `#projects` / `#contact` milestone anchors.
- Clean hierarchical organization of source masters under `source-assets/`, optimized runtime WebP/GIF assets under `public/assets/{sky,lighting,mountains,clouds,typography,astronaut}/`, and modular components under `src/components/{nav,hero,about,shared}/`.

## Identity and professional information

PRAKASH A presents video editing, motion graphics, visual design, and creative technology. Hero badges highlight "Video Editor" and "Content Creator." Real project reels, client credits, résumé timeline, and direct contact handles remain to be supplied by the owner; no fabricated metrics or client numbers are used anywhere in the UI.

## Visual direction and references

- `source-assets/references/heroref.png` (1672 × 941) governs hero hierarchy, sky palette, depth, lighting, typography, glass UI, astronaut, and prop placement.
- `source-assets/sky/sky.png` (1672 × 941) and `source-assets/references/Full_Floating_Island_Landscape.png` serve as offline visual references.
- **Overall palette & light theme rule**: Blue sky remains dominant in the hero with upper-right golden sunlight bloom and soft pastel clouds; lower portfolio sections strictly use a crisp **light editorial studio palette** (`#f6f8fc` porcelain-white textured surface, subtle architectural hairline grid, archival paper grain, dark midnight-slate `#141c33` typography, and frosted quartz glass cards) unified with intentional multi-color craft accents (Ruby Crimson `#e11d48` / `#ff4d6d`, Sunlit Amber `#d97706` / `#ffb703`, Emerald Teal `#0d9488`, Cobalt Indigo `#3b5bdb`).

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

- **Tokens (`src/styles/tokens.css`)**: Sky, sun haze, studio discipline accents (`--studio-ruby`, `--studio-amber`, `--studio-teal`, `--studio-indigo`), light-theme textured studio surface tokens (`--canvas-light-bg`, `--ink-studio`, `--glass-nav-light-*`), refractive ruby-coral prism & quartz frosted button gradients, blur radii, and z-index hierarchy (`--z-sky` through `--z-nav`).
- **Typography**: `Plus Jakarta Sans` (500–800, async preloaded with `system-ui` fallback); hero semantic `<h1>` paired with split 3D lettering (`title-prakash.webp` + `title-a.webp`).
- **Components**:
  - `src/components/nav/Navbar.tsx`: Compact sticky glassmorphism capsule (`Home`, `About`, `Projects`, `Contact`), active scroll spy, mobile drawer, and dynamic contrast shift (`.is-light-surface`) including dark-slate `BrandP` monogram transition over light surfaces.
  - `src/components/hero/Hero.tsx`: 13+ layer back-to-front parallax stage with pointer springs, scroll-driven foreground cloud lift/fadeout into `#f6f8fc`, multi-color studio capsules (`Video Editor`, `Content Creator`), glassmorphism CTAs, and `IntersectionObserver` offscreen pause.
  - `src/components/hero/SpaceParticles.tsx`: 13 colored 3D glossy orbs, beveled diamonds, and 4-point sparkles orbiting around the astronaut with per-frame `useTransform` magnetic pointer repulsion, depth parallax, and spring hover reaction.
  - `src/components/hero/ParallaxLayer.tsx`: GPU-accelerated parallax & zero-G float layer.
  - `src/components/about/About.tsx`: Light-theme textured section (`textured-web-canvas` + `textured-paper-grain`), celebration GIF showcase card, 4 Core Craft cards, Creative Pipeline, Toolset chips, plus `#projects` & `#contact` milestone bridge sections.
  - `src/components/shared/Icons.tsx`: Unclipped vector artwork (`BrandP`, `ClapperboardIcon` with `180×180` viewBox, `FilmStripInner`, `OrbitTrail`, `SparkleBurst`, `CreatorSparkIcon`, `FilmCutIcon`, `MotionKeyframeIcon`, `CompositingLayerIcon`, `CreativeTechIcon`, UI icons).

## Layout and animation

- **Desktop (`1440px`, `1672px`)**: Full-bleed sky hero framing a `min(100%, 178svh)` composition stage, seamless cloud mist dissolve into a `1140px`-centered light textured About studio grid, asymmetric 2-column intro + celebration card split, 2×2 Core Craft grid, and 2-column Pipeline/Stack grid.
- **Tablet (`768px`, `1024px`)**: Responsive scaling of islands, craft pills, and bento grids; collapsible frosted menu drawer below `720px`.
- **Mobile (`390px`)**: Compact nav + drawer, centered astronaut, tidily stacked `Video Editor` + `Content Creator` pills below astronaut, subset of non-overlapping orbital particles (`is-mobile-visible`), stacked Celebration card -> About intro, and single-column craft/toolkit layout with generous `scroll-margin-top` clearance.

## Technical architecture

- React 19.2.0, React DOM 19.2.0, Motion (`motion` / `motion/react` 14.14.0), TypeScript 5.9.3, Vite 7.2/7.3.8.
- Production build (`tsc --noEmit && vite build`) outputs `dist/assets/index-*.css` (`32.13 kB` / `8.03 kB` gzip) and `dist/assets/index-*.js` (`411.22 kB` / `131.83 kB` gzip) with zero TypeScript errors.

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
- **Performance & verification metrics (observed in headless Chrome)**:
  - Initial transfer size across hero + celebration GIF: `2,349.8 KB` (< 3 MB budget).
  - Zero console errors, zero page errors, zero failed requests, zero broken images, zero horizontal overflow across `1672×941`, `1440×900`, `768×1024`, and `390×844`.
  - Verified Clapperboard `141×141` unclipped rendering, active scroll-spy (`Home` -> `About`), `.is-light-surface` navbar switch (`lightNav: true`), `scroll-margin-top` clearance (`scrollY: 909`), and pointer parallax + particle repulsion transforms (`scale: 1.16`).
- **Known future work**:
  - Replace `#projects` placeholder teaser and `#contact` status pill once Prakash A provides final showreel videos, project case studies (`Cosmic Cutz`), résumé milestones, and email/social contact links.

## Current task and next steps

- Owner review of the live light-theme Hero + About experience at `http://localhost:5173/`.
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
