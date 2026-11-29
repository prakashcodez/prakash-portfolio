# Selected Editing Work — Media & Cloudflare Setup

Preserved raw 16:9 poster masters live in this folder (`source-assets/projects/`), while optimized `960×540` WebP copies live in `public/assets/projects/`.

## Cloudflare Playback Options
This portfolio already supports both Cloudflare video hosting models via `src/lib/cloudflareMedia.ts`:

1. **Cloudflare R2 (lowest cost / zero egress fees)**:
   - Upload H.264 `.mp4` (or `.webm`) exports + poster `.webp` files to an R2 bucket connected to a custom domain (e.g. `https://media.yourdomain.com`).
   - Set `VITE_CLOUDFLARE_R2_PUBLIC_URL=https://media.yourdomain.com` in `.env.local`.
   - Set `provider: 'r2'` and `r2Key: 'reels/motion-showreel.mp4'` in `src/data/selectedWork.ts` (or return it from the Admin API).

2. **Cloudflare Stream (adaptive bitrate HLS + auto-thumbnails)**:
   - Upload reels to Cloudflare Stream and copy each `streamUid`.
   - Set `VITE_CLOUDFLARE_STREAM_DOMAIN=customer-<code>.cloudflarestream.com`.
   - Set `provider: 'stream'` and `streamUid: '<uid>'`.

## Future Separate Admin Control Integration
- Point `VITE_VIDEO_CATALOG_URL` to a Cloudflare Worker endpoint (backed by Cloudflare D1 or KV + R2/Stream).
- Because the portfolio loads `VideoCatalogPayload` dynamically in `src/lib/videoCatalog.ts`, adding, reordering, or hiding edits in your Admin app will update the portfolio live without rebuilding the site.
