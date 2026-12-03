import type { EditingWorkItem, VideoCatalogPayload, WorkCategory } from '../types/video'

const ASSETS = `${import.meta.env.BASE_URL}assets/`

export interface WorkFilterOption {
  id: 'all' | WorkCategory
  label: string
}

export const WORK_FILTERS: readonly WorkFilterOption[] = [
  { id: 'all', label: 'All' },
  { id: 'motion-graphics', label: 'Motion graphics' },
  { id: 'reels', label: 'Reels' },
  { id: 'talking-head', label: 'Talking-head' },
] as const

/**
 * Curated editing showcase wired to live YouTube & Shorts streams.
 * Supports swapping in Cloudflare Stream UIDs, Cloudflare R2 objects, or a
 * remote Admin API (`VITE_VIDEO_CATALOG_URL`) without changing UI components.
 */
export const DEFAULT_SELECTED_WORK: readonly EditingWorkItem[] = [
  {
    id: 'kaaval-ai-2',
    slug: 'kaaval-ai-2',
    title: 'KAAVAL AI 2',
    category: 'reels',
    categoryLabel: 'Reels',
    accent: 'violet',
    durationSeconds: 33,
    aspectRatio: '9:16',
    software: ['After Effects', 'Premiere Pro'],
    summary:
      'Promotional event reel for KAAVAL AI (AI-powered traffic violation detection launch in Kanyakumari District), featuring dynamic vertical pacing, motion callouts, and crisp event visuals.',
    deliverables: ['Event Promo Reel', 'Motion Graphics', '9:16 Vertical Cut'],
    featured: true,
    published: true,
    sortOrder: 1,
    updatedAt: '2026-11-29',
    media: {
      provider: 'youtube',
      youtubeUrl: 'https://www.youtube.com/shorts/jk1oHy8n3Ck',
      orientation: 'portrait',
      posterUrl: `${ASSETS}projects/kaaval-ai-2-poster.webp`,
    },
  },
  {
    id: 'kaaval-ai-tn',
    slug: 'kaaval-ai-tn',
    title: 'KAAVAL AI TN',
    category: 'talking-head',
    categoryLabel: 'Talking-head',
    accent: 'lavender',
    durationSeconds: 95,
    aspectRatio: '9:16',
    software: ['Premiere Pro', 'After Effects', 'Audition'],
    summary:
      'Presenter-led talking-head explainer for KAAVAL AI featuring clean dialogue pacing, bold animated keyword callouts, and 3D emblem overlays tailored for mobile retention.',
    deliverables: ['Talking-Head Cut', 'Animated Captions', '9:16 Vertical Cut'],
    featured: true,
    published: true,
    sortOrder: 2,
    updatedAt: '2026-11-29',
    media: {
      provider: 'youtube',
      youtubeUrl: 'https://www.youtube.com/shorts/bI-XIAkHpGE',
      orientation: 'portrait',
      posterUrl: `${ASSETS}projects/kaaval-ai-tn-poster.webp`,
    },
  },
  {
    id: 'cosmic-cutz-teaser',
    slug: 'cosmic-cutz-teaser',
    title: 'Cosmic Cutz Teaser',
    category: 'reels',
    categoryLabel: 'Reels',
    accent: 'cyan',
    durationSeconds: 10,
    aspectRatio: '16:9',
    software: ['After Effects', 'Blender', 'Premiere Pro'],
    summary:
      'Atmospheric 16:9 Cosmic Cutz brand teaser combining custom orbital film-strip motion visuals, tight sound-synced pacing, and high-impact title reveal.',
    deliverables: ['Brand Teaser', '3D Motion Visuals', '16:9 Landscape'],
    featured: true,
    published: true,
    sortOrder: 3,
    updatedAt: '2026-11-29',
    media: {
      provider: 'youtube',
      youtubeUrl: 'https://youtu.be/Zc7Yvy4KN6o',
      orientation: 'landscape',
      posterUrl: `${ASSETS}projects/cosmic-cutz-teaser-poster.webp`,
    },
  },
  {
    id: 'needless',
    slug: 'needless',
    title: 'Needless',
    category: 'reels',
    categoryLabel: 'Reels',
    accent: 'violet',
    durationSeconds: 39,
    aspectRatio: '16:9',
    software: ['After Effects', 'Premiere Pro'],
    summary:
      'Stylized rhythmic Spider-Verse edit ("Needless") focused on beat-locked flow, crisp speed-ramping, and seamless action transitions in widescreen 16:9.',
    deliverables: ['Beat-Synced Flow', 'Speed Ramps', '16:9 Landscape'],
    featured: true,
    published: true,
    sortOrder: 4,
    updatedAt: '2026-11-29',
    media: {
      provider: 'youtube',
      youtubeUrl: 'https://youtu.be/xwLSudoPwKc',
      orientation: 'landscape',
      posterUrl: `${ASSETS}projects/needless-poster.webp`,
    },
  },
  {
    id: 'muse-ai',
    slug: 'muse-ai',
    title: 'MUSE AI',
    category: 'motion-graphics',
    categoryLabel: 'Motion graphics',
    accent: 'cyan',
    durationSeconds: 32,
    aspectRatio: '9:16',
    software: ['After Effects', 'Illustrator'],
    summary:
      'Clean UI-driven motion graphics Short for MUSE AI highlighting dynamic kinetic typography, 3D productivity icon animation, and crisp modern transitions.',
    deliverables: ['UI Motion Graphics', 'Kinetic Typography', '9:16 Vertical Cut'],
    featured: true,
    published: true,
    sortOrder: 5,
    updatedAt: '2026-12-04',
    media: {
      provider: 'youtube',
      youtubeUrl: 'https://youtube.com/shorts/wVisawUVUYo',
      orientation: 'portrait',
      posterUrl: `${ASSETS}projects/muse-ai-poster.webp`,
    },
  },
] as const

export const DEFAULT_COSMIC_AE_CHANNEL_URL =
  'https://youtube.com/@cosmic-ae?si=PkzXZJF1S3MSuxAd'

export const DEFAULT_VIDEO_CATALOG: VideoCatalogPayload = {
  version: 1,
  updatedAt: '2026-11-29',
  channelLabel: 'More on Cosmic AE',
  channelUrl: import.meta.env.VITE_COSMIC_AE_CHANNEL_URL?.trim() || DEFAULT_COSMIC_AE_CHANNEL_URL,
  items: [...DEFAULT_SELECTED_WORK],
}
