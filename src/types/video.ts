export type WorkCategory = 'motion-graphics' | 'personal-edits' | 'talking-head'

export type CloudflareProvider = 'stream' | 'r2' | 'external' | 'pending'

export type WorkCardAccent = 'violet' | 'cyan' | 'lavender'

export interface CloudflareMediaSource {
  /** Playback backend managed locally or via the future Admin Control */
  provider: CloudflareProvider
  /** Cloudflare Stream video UID (32-char hex ID) */
  streamUid?: string
  /** Optional override for Cloudflare Stream customer subdomain (e.g. customer-xyz.cloudflarestream.com) */
  customerSubdomain?: string
  /** Object path inside a Cloudflare R2 bucket (e.g. videos/motion-showreel.mp4) */
  r2Key?: string
  /** Direct HTTPS MP4/WebM/HLS URL when already resolved by Admin API or CDN */
  directUrl?: string
  /** Local optimized WebP poster or remote Cloudflare thumbnail URL */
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
  aspectRatio: '16:9'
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
