# Cosmic Creative Portfolio

## Current state

Initial hero for owner review. The scene uses separately composited supplied assets, the approved astronaut pose, and CSS typography and props. The project is local. Later portfolio sections, animated astronaut video, and parallax await their respective milestones.

## Identity and professional information

PRAKASH A presents video editing, motion graphics, visual design, and creative technology. The hero uses the supplied role label “Video Editor.” Project credits, client information, résumé, contact details, and developer portfolio URL have yet to be supplied.

## Visual direction and references

- `heroref.png` (1672 × 941) governs hierarchy, palette, depth, astronaut and navigation placement. It is an offline comparison image.
- `sky.png` (1672 × 941) is an alternate opaque sky. `06_References/Full_Floating_Island_Landscape.png` is a complete landscape reference.
- Favor vivid blue, upper-right sunlight, lavender highlights, soft white clouds, pearly dimensional lettering and a pink orbital trail.

## Asset inventory

| Paths | Inspection and use |
| --- | --- |
| `01_Sky/Sky_{Bright,Cinematic}_Original.png`, `01_Sky/Sky_{Cloudscape,Minimal}_Sunlight.png` | Opaque RGB, 1672 × 941. |
| `01_Sky/Sky_Cinematic_{4K,8K}_upscaled.png`, `01_Sky/Sky_Minimal_4K_upscaled.png` | Opaque masters, 3840 × 2160 or 7680 × 4320. The cinematic 8K is 11.24 MB. |
| `02_Lighting/Sunrise_Glow_RGBA.png`, `03_Mountains/Floating_Islands_and_Mountains_RGBA.png`, `04_Clouds/Atmospheric_Haze_RGBA.png`, `04_Clouds/Cloud_Bank_{A,B}_RGBA.png` | Transparent corners, 1774 × 887. Light and haze are optional. Terrain combines islands and mountains. |
| `03_Mountains/Mountain_Panorama_With_Sky.png` | Alternate panorama, 1931 × 814, partially transparent corner. |
| `05_Web_Optimized/` | Existing cinematic and minimal sky WebPs at desktop/mobile sizes plus terrain, banks A/B, haze and sunrise WebPs. Production copies serve from `public/assets/`. |
| `Cloud_Parallax_PNG_Assets/cloud_01.png` through `cloud_06.png` | Six individual RGBA clouds with transparent corners, 0.56–1.64 MB. |
| `astronaut1.png` | Approved RGBA pose, 1254 × 1254, transparent corner, 1,087,005 bytes. Copied as `public/assets/astronaut.png`. |
| `Astronaut’s Cloudside Idea Celebration (1).gif`, `astroutgif.gif` | 384 × 256, 16 frames at 100 ms, 403,902 bytes. 313 × 627, eight frames at 180 ms, 302,510 bytes, respectively. |
| `d68ec358-d8ae-48f4-ab1d-c82c8c111067.png` | Spare RGBA artwork, 1672 × 941 with transparent corner. |
| `REFERENCE/`, `README.txt` | No files found in REFERENCE. README describes layer order and source exports. |

No source MP4, MOV or WebM was found. The standalone 3D name and props are absent.

## Design system and components

System typography for controls, rounded bold fallback stack for the semantic H1, reusable pearl and ink tokens. A CSS gradient, soft stroke and individually positioned letters approximate the dimensional curve. Glass nav and role pill sit above the scenery. CSS clapperboard, film frame and split orbit provide independent layers. Bottom content supports reference buttons or a minimal tagline. The visible navigation and CTAs open keyboard-dismissible preview dialogs pending real destinations.

## Layout and animation

Desktop uses a wide composition with centered astronaut and flanking props. Tablet widens the nav and character. Phone uses a portrait crop, centered astronaut, role beneath it and an expandable menu. This milestone is static. Later motion should use spring-smoothed pointer movement on fine pointers, gentle 6–8 second ambient drift, overscan, offscreen pausing and reduced-motion support.

## Technical architecture

React and React DOM render the hero. TypeScript checks it and Vite serves and bundles it. React type packages supply JSX and DOM types. CSS composes layers, with a picture element selecting a smaller mobile sky. No animation or 3D runtime was installed.

## Asset prompts and exports

No generated assets were commissioned. For the later Blender task, render the curved PRAKASH A title with inflated rounded bevels, pearlescent white surfaces, lavender and peach bounce, and upper-right warm light. Export isolated RGBA with padding. For props, use the same light and materials, with a striped lavender clapperboard and a translucent violet-perforated film tile. Inspect compositing before acceptance.

## Decisions, budgets and known issues

Use the independent sky, terrain and cloud layers plus the supplied astronaut. Avoid flattening the reference, redesigning the character, white chroma key, or duplicating baked sunlight. The CSS lettering and props approximate the reference until production renders exist. Initial desktop images total about 1.90 MB before HTTP overhead. Target under 3 MB hero media, LCP under 2.5 seconds and smooth 60 FPS when motion is added.

## Current task and next steps

Review the initial browser composition, refine the lettering and layers, then verify tablet and phone layouts and add motion. Obtain the original video before testing temporal matting. Additional portfolio sections follow hero approval and receipt of actual content.

## Development history

### 2026-11-28 — Codex · Initial hero

Initialized local Git and added AGENTS.md and this context. Added package and TypeScript configuration, HTML entry, React hero, CSS scene and optimized production assets. Used independently rendered layers and a supplied pose to establish the composition. Verification and checkpoint details follow below.

TypeScript and Vite production build passed (Vite 7.3.8). The local preview returned HTTP 200. Captured and visually compared the 1672 × 941 Chrome screenshot, `hero-desktop.png`, with the approved reference. The sky tint, title spacing, and orbital continuity were refined after the first capture. The supplied terrain is more prominent in the center and the CSS letterforms remain more angular than the reference. Mobile-width, keyboard, console, cross-browser, and performance measurements are pending.
Local hero checkpoint: 7d2a0e3. The checkpoint includes the original source library, production copies, and desktop capture.
