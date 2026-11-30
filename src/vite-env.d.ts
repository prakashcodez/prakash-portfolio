/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_CLOUDFLARE_STREAM_DOMAIN?: string
  readonly VITE_CLOUDFLARE_R2_PUBLIC_URL?: string
  readonly VITE_VIDEO_CATALOG_URL?: string
  readonly VITE_COSMIC_AE_CHANNEL_URL?: string
  readonly VITE_RESUME_URL?: string
  readonly VITE_COSMIC_CUTZ_GITHUB_URL?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
