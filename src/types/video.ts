export type WorkCategory = 'reels' | 'talking-head' | 'motion-graphics'

export type CloudflareProvider = 'youtube' | 'stream' | 'r2' | 'external' | 'pending'

export type VideoOrientation = 'landscape' | 'portrait'

export type WorkCardAccent = 'violet' | 'cyan' | 'lavender'

export interface CloudflareMediaSource {
  /** Playback backend managed locally, via YouTube links, or via future Admin Control */
  provider: CloudflareProvider
  /** Any YouTube link (watch?v=..., youtu.be/..., or youtube.com/shorts/...) */
  youtubeUrl?: string
  /** Optional explicit player orientation when embedded/expanded */
  orientation?: VideoOrientation
  /** Cloudflare Stream video UID (32-char hex ID) */
  streamUid?: string
  /** Optional override for Cloudflare Stream customer subdomain (e.g. customer-xyz.cloudflarestream.com) */
  customerSubdomain?: string
  /** Object path inside a Cloudflare R2 bucket (e.g. videos/motion-showreel.mp4) */
  r2Key?: string
  /** Direct HTTPS MP4/WebM/HLS URL when already resolved by Admin API or CDN */
  directUrl?: string
  /** Local optimized WebP poster (16:9 card thumbnail) or remote thumbnail URL */
  posterUrl: string
}

export interface EditingWorkItem {
  id: string
  slug: string
  title: string
  category: WorkCategory
  categoryLabel: string
  accent: WorkCardAccent
  durationSeconds: number
  /** Fullscreen/inline playback aspect ratio ('16:9' landscape or '9:16' portrait/Shorts) */
  aspectRatio: '16:9' | '9:16'
  software: string[]
  summary: string
  deliverables: string[]
  featured: boolean
  published: boolean
  sortOrder: number
  updatedAt: string
  media: CloudflareMediaSource
}

export interface VideoCatalogPayload {
  version: number
  updatedAt: string
  channelLabel: string
  channelUrl?: string
  items: EditingWorkItem[]
}
