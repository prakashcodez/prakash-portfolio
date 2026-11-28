# Cosmic Creative Portfolio

## Current state

Approved-reference hero rework complete and verified across desktop (`1672×941`, `1440×900`, `1920×1080`), tablet (`1024×768`, `768×1024`), and mobile (`430×932`, `390×844`, `360×800`). The scene uses the supplied `astroutgif.gif` centerpiece (with static high-res `astronaut-static.webp` fallback for `prefers-reduced-motion`), cleanly separated 3D glossy `PRAKASH A` typography (`title-prakash.webp` + `title-a.webp`), isolated left/right floating waterfall islands (`island-left.webp`, `island-right.webp`, `mountain-right.webp`), layered pastel clouds, custom 3D SVG icons (`BrandP`, `ClapperboardIcon`, `FilmStripInner`, `OrbitTrail`, `SparkleBurst`), frosted glassmorphism UI, and spring-interpolated pointer parallax + ambient zero-gravity drift via `motion` (`motion/react`). Later portfolio sections await hero sign-off and supplied project/resume content.

## Identity and professional information

PRAKASH A presents video editing, motion graphics, visual design, and creative technology. The hero uses the supplied role label “Video Editor.” Project credits, client information, résumé, contact details, and developer portfolio URL have yet to be supplied.

## Visual direction and references

- `heroref.png` (1672 × 941) governs hierarchy, palette, depth, lighting, typography, glass UI, astronaut, and prop placement. It is an offline comparison image.
- `sky.png` (1672 × 941) is an alternate opaque sky. `06_References/Full_Floating_Island_Landscape.png` is a complete landscape reference.
- Favor luminous cerulean sky blue, upper-right golden sunlight bloom, soft lavender-peach cloud highlights, pearly dimensional lettering, custom `P` glass monogram, and a slender pink orbital trail behind the astronaut.

## Asset inventory

| Paths | Inspection and use |
| --- | --- |
| `01_Sky/Sky_{Bright,Cinematic}_Original.png`, `01_Sky/Sky_{Cloudscape,Minimal}_Sunlight.png` | Opaque RGB, 1672 × 941. |
| `01_Sky/Sky_Cinematic_{4K,8K}_upscaled.png`, `01_Sky/Sky_Minimal_4K_upscaled.png` | Opaque masters, 3840 × 2160 or 7680 × 4320. The cinematic 8K is 11.24 MB. |
| `02_Lighting/Sunrise_Glow_RGBA.png`, `03_Mountains/Floating_Islands_and_Mountains_RGBA.png`, `04_Clouds/Atmospheric_Haze_RGBA.png`, `04_Clouds/Cloud_Bank_{A,B}_RGBA.png` | Transparent corners, 1774 × 887. Source terrain combines center mountains and islands; isolated island/peak WebPs (`island-left.webp`, `island-right.webp`, `mountain-right.webp`) were extracted cleanly into `public/assets/` to remove central mountain clutter behind the astronaut. |
| `03_Mountains/Mountain_Panorama_With_Sky.png` | Alternate panorama, 1931 × 814, partially transparent corner. |
| `05_Web_Optimized/` | Existing cinematic and minimal sky WebPs at desktop/mobile sizes plus terrain, banks A/B, haze and sunrise WebPs. Production copies serve from `public/assets/`. |
| `Cloud_Parallax_PNG_Assets/cloud_01.png` through `cloud_06.png` | Six individual RGBA clouds with transparent corners, 0.56–1.64 MB. Optimized WebP copies (`cloud_01`, `02`, `03`, `05`, `06`) reside in `public/assets/`. |
| `astronaut1.png` | Approved RGBA pose, 1254 × 1254, transparent corner, 1,087,005 bytes. Preserved as `public/assets/astronaut.png` and resized to `public/assets/astronaut-static.webp` (90.2 KB) for reduced-motion fallback. |
| `astroutgif.gif` | 313 × 627, 8 frames at 180 ms, 302,510 bytes (295.4 KB). Copied to `public/assets/astroutgif.gif` and active as the hero animated centerpiece per owner request. |
| `Astronaut’s Cloudside Idea Celebration (1).gif` | 384 × 256, 16 frames at 100 ms, 403,902 bytes. Preserved at root for upcoming sections (About / Projects / Cosmic Cutz). |
| `d68ec358-d8ae-48f4-ab1d-c82c8c111067.png` | Original 3D glossy RGBA `PRAKASHA` artwork (1672 × 941). Split cleanly along the zero-alpha diagonal gap between `H` and `A` into `public/assets/title-prakash.webp` (79.4 KB) and `public/assets/title-a.webp` (14.5 KB) with proper word spacing. |
| `REFERENCE/`, `README.txt` | No files found in REFERENCE. README describes layer order and source exports. |

No source MP4, MOV or WebM was found.

## Design system and components

- **Tokens (`src/styles/tokens.css`)**: Reusable CSS custom properties for sky/sun/ink/orbit colors, glassmorphism navbar gradients, pearlescent button/pill surfaces, blur radii, and 14 back-to-front `z-index` layers.
- **Typography**: `Plus Jakarta Sans` (500–800, async preloaded with `system-ui` fallback) for crisp rounded UI navigation and CTAs; semantic `<h1>` containing `.sr-only` `PRAKASH A` paired with the separated 3D bubble artwork (`title-prakash.webp` + `title-a.webp`).
- **Components**:
  - `src/components/Hero.tsx`: 13-layer back-to-front stage with pointer tracking (`useMotionValue` + `useSpring`), `IntersectionObserver` offscreen pause, touch/coarse-pointer fallback, configurable `heroOptions.bottomContent` (`'buttons' | 'tagline'`), glass nav bar with expandable mobile menu, and keyboard-dismissible preview `<dialog>`.
  - `src/components/ParallaxLayer.tsx`: GPU-accelerated transform layer (`x`, `y`, gentle zero-G float) using `motion/react` with `useReducedMotion` support.
  - `src/components/Icons.tsx`: Custom precision SVG artwork (`BrandP` monogram, `ClapperboardIcon`, `FilmStripInner`, `OrbitTrail`, `SparkleBurst`, `PlayTriangle`, `MailOutline`, `MenuIcon`, `CloseIcon`).

## Layout and animation

- **Desktop (`1440px`, `1672px`, `1920px`)**: Centered composition stage (`min(100%, 178svh)`) preserving `heroref.png` proportions while keeping full-bleed sky & clouds across ultra-wide viewports. Spring-smoothed pointer parallax (`stiffness: 75, damping: 20`) drives graduated displacement from `2.5px` (sky) to `30px` (foreground clouds), smoothly resetting on `pointerleave`.
- **Tablet (`768px`, `1024px`)**: Scales character and title cleanly, preserves floating islands and clouds, and switches to compact collapsible frosted nav drawer at `<= 720px`.
- **Mobile (`360px`, `390px`, `430px`)**: Portrait-tuned framing with compact frosted glass nav, accessible menu drawer, centered astronaut (`astroutgif.gif`), centered `Video Editor` capsule positioned below the astronaut (`top: 63.5%`) to avoid overlap, simplified corner icons, and dual full-width balanced CTAs above mobile safe-area inset. Touch devices disable pointer parallax and run lightweight ambient float (`IntersectionObserver`-paused when offscreen).

## Technical architecture

- React 19.2.0, React DOM 19.2.0, Motion (`motion` / `motion/react`), TypeScript 5.9.3, Vite 7.3.8.
- Modular source structure: `src/main.tsx`, `src/components/Hero.tsx`, `src/components/ParallaxLayer.tsx`, `src/components/Icons.tsx`, `src/styles/tokens.css`, `src/styles/hero.css`.
- Production bundle builds cleanly (`tsc --noEmit && vite build`) with zero TypeScript errors (`dist/assets/*.css` ~14.45 kB, `*.js` ~386.96 kB / 123.88 kB gzip).

## Installed dependencies and their purposes

- `react`, `react-dom`: Component rendering and DOM mount.
- `motion`: Spring-interpolated pointer parallax, `useTransform` GPU transforms, ambient zero-G motion, and `useReducedMotion` hook.
- `@types/react`, `@types/react-dom`, `typescript`, `vite`: Type checking, local dev server, and production bundling.

## Asset prompts and exports

No external AI image generation was required because existing `d68ec358-d8ae-48f4-ab1d-c82c8c111067.png` provided the genuine 3D glossy `PRAKASH A` lettering, `Floating_Islands_and_Mountains_RGBA.png` provided the matching waterfall islands/peak, and custom multi-gradient SVGs reproduced the 3D clapperboard, frosted film strip tile, `P` monogram, and orbital trail cleanly at infinite resolution.

## Decisions, budgets and known issues

- **Superseded Codex decision**: Replaced flat CSS `Arial Black` text, flat CSS rectangles for icons, and full uncut `Floating_Islands_and_Mountains_RGBA.webp` (which put an unwanted dark mountain behind the astronaut) with the isolated 3D artwork (`title-prakash.webp` + `title-a.webp`), isolated waterfall islands, custom 3D SVGs, pastel cerulean sky grade lift, and `astroutgif.gif` centerpiece.
- **Asset & performance metrics (observed in Chromium)**:
  - Desktop initial `/assets/` transfer: ~1,955.4 KB (< 3 MB budget).
  - Mobile initial `/assets/` transfer: ~1,887.7 KB (< 3 MB budget).
  - Measured LCP: `588 ms` (`1672×941`), `196 ms` (`1440×900`), `188 ms` (`1920×1080`), `164 ms` (`1024×768`), `172 ms` (`768×1024`), `164 ms` (`430×932`), `148 ms` (`390×844`), `152 ms` (`360×800`) — all well under 2.5s target.
  - Zero console errors, zero page errors, zero broken images, zero horizontal overflow across all 8 tested viewports.
- **Known limitation / future enhancement**: `astroutgif.gif` is `313×627` with 1-bit GIF transparency; it renders crisply at current hero sizes, and if the original high-resolution astronaut video becomes available later, Stage 5 temporal matting (SAM 2 / MatAnyone) can upgrade it to a VP9/HEVC alpha loop.

## Current task and next steps

- Present updated desktop, tablet, and mobile hero screenshots and live `http://localhost:5173/` preview for owner approval.
- Next after hero approval: collect actual work reels, project breakdowns, Cosmic Cutz details, resume/bio, and contact info before building lower portfolio sections.

## Development history

### 2026-11-28 — Codex · Initial hero

Initialized local Git and added AGENTS.md and this context. Added package and TypeScript configuration, HTML entry, React hero, CSS scene and optimized production assets. Used independently rendered layers and a supplied pose to establish the composition. Local hero checkpoint: `7d2a0e3` / `8dcff32`.

### 2026-11-28 — Antigravity · Full hero visual rework, GIF centerpiece & Motion parallax

- **Files created/modified**:
  - Updated `index.html`, `package.json`, `package-lock.json`, `PROJECT_CONTEXT.md`.
  - Replaced monolithic `src/style.css` + `src/main.tsx` with `src/styles/tokens.css`, `src/styles/hero.css`, `src/components/Icons.tsx`, `src/components/ParallaxLayer.tsx`, `src/components/Hero.tsx`, and `src/main.tsx`.
  - Generated and copied optimized production assets into `public/assets/`: `title-prakash.webp`, `title-a.webp`, `island-left.webp`, `island-right.webp`, `mountain-right.webp`, `cloud_01.webp`, `cloud_02.webp`, `cloud_03.webp`, `cloud_05.webp`, `cloud_06.webp`, `Atmospheric_Haze_RGBA.webp`, `Sunrise_Glow_RGBA.webp`, `astroutgif.gif`, `astronaut-static.webp`.
- **Key changes & visual fixes**:
  - Switched hero astronaut centerpiece to `astroutgif.gif` (with `astronaut-static.webp` for `prefers-reduced-motion`).
  - Split `d68ec358-d8ae-48f4-ab1d-c82c8c111067.png` cleanly along its zero-alpha diagonal seam to restore the exact 3D pearlescent `PRAKASH A` lettering with proper word spacing.
  - Isolated left/right waterfall islands and far-right mountain peak from `Floating_Islands_and_Mountains_RGBA.png` to eliminate the unwanted center mountain clutter behind the astronaut.
  - Replaced CSS box props with detailed 3D SVG artwork (`BrandP`, `ClapperboardIcon`, `FilmStripInner`, `OrbitTrail`, `SparkleBurst`, `MailOutline`, `PlayTriangle`).
  - Added full-bleed pastel cerulean sky grade + radial upper-right sun bloom (fixing portrait viewport gradient seams) and layered foreground/midground clouds cleanly around the islands and `FilmTileIcon`.
  - Integrated `motion/react` spring pointer parallax (fine pointers only), independent zero-G ambient drift, offscreen `IntersectionObserver` pausing, and responsive layouts across desktop, tablet, and portrait mobile (`360px`–`1920px`).
- **Verification**:
  - `npm run build` (`tsc --noEmit && vite build`) passed in 1.94s.
  - Verified in headless Chrome across 8 viewports (`1672×941`, `1440×900`, `1920×1080`, `1024×768`, `768×1024`, `430×932`, `390×844`, `360×800`) with zero console/page errors, zero broken images, zero horizontal overflow, working Escape-dismissible dialog, working mobile menu drawer, confirmed pointer parallax matrix transforms, ~1.9 MB asset transfer, and LCP 148–588 ms.
  - Local hero rework checkpoint: `31ae572`.

