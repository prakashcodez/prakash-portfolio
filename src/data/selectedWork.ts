import type { EditingWorkItem, VideoCatalogPayload, WorkCategory } from '../types/video'

const ASSETS = `${import.meta.env.BASE_URL}assets/`

export interface WorkFilterOption {
  id: 'all' | WorkCategory
  label: string
}

export const WORK_FILTERS: readonly WorkFilterOption[] = [
  { id: 'all', label: 'All' },
  { id: 'motion-graphics', label: 'Motion graphics' },
  { id: 'personal-edits', label: 'Personal edits' },
  { id: 'talking-head', label: 'Talking-head' },
] as const

/**
 * Default client-side video catalog.
 *
 * When Cloudflare Stream UIDs, Cloudflare R2 object keys (`r2Key`), or a remote
 * Admin API endpoint (`VITE_VIDEO_CATALOG_URL`) are configured, cards switch
 * automatically from preview mode to live internet playback.
 */
export const DEFAULT_SELECTED_WORK: readonly EditingWorkItem[] = [
  {
    id: 'motion-graphics-showreel',
    slug: 'motion-graphics-showreel',
    title: 'Motion graphics showreel',
    category: 'motion-graphics',
    categoryLabel: 'Motion graphics',
    accent: 'violet',
    durationSeconds: 58,
    aspectRatio: '16:9',
    software: ['After Effects', 'Premiere Pro', 'Blender'],
    summary:
      'High-energy title sequences, kinetic typography, smooth speed-ramping, and layered 3D motion composites crafted for creator brands.',
    deliverables: ['Kinetic Typography', '3D Camera Tracking', 'Sound Design Sync'],
    featured: true,
    published: true,
    sortOrder: 1,
    updatedAt: '2026-11-29',
    media: {
      provider: 'pending',
      // Example once uploaded to Cloudflare Stream or R2:
      // provider: 'stream',
      // streamUid: 'your-32-char-stream-uid',
      // OR for Cloudflare R2:
      // provider: 'r2',
      // r2Key: 'reels/motion-graphics-showreel.mp4',
      posterUrl: `${ASSETS}projects/motion-showreel-poster.webp`,
    },
  },
  {
    id: 'personal-edits',
    slug: 'personal-edits',
    title: 'Personal edits',
    category: 'personal-edits',
    categoryLabel: 'Personal edits',
    accent: 'cyan',
    durationSeconds: 43,
    aspectRatio: '16:9',
    software: ['Premiere Pro', 'DaVinci Resolve', 'After Effects'],
    summary:
      'Atmospheric travel & cinematic passion cuts focused on pacing, stylized teal-and-amber color grading, and seamless match-cut transitions.',
    deliverables: ['Filmic Color Grade', 'Rhythmic Match Cuts', 'Atmospheric SFX'],
    featured: true,
    published: true,
    sortOrder: 2,
    updatedAt: '2026-11-29',
    media: {
      provider: 'pending',
      posterUrl: `${ASSETS}projects/personal-edits-poster.webp`,
    },
  },
  {
    id: 'talking-head-edits',
    slug: 'talking-head-edits',
    title: 'Talking-head edits',
    category: 'talking-head',
    categoryLabel: 'Talking-head',
    accent: 'lavender',
    durationSeconds: 37,
    aspectRatio: '16:9',
    software: ['Premiere Pro', 'After Effects', 'Audition'],
    summary:
      'Retention-focused YouTube and short-form talking-head storytelling featuring clean B-roll callouts, animated captions, and crisp voice cleanup.',
    deliverables: ['Retention Pacing', 'Animated Callouts', 'Dialogue Mastering'],
    featured: true,
    published: true,
    sortOrder: 3,
    updatedAt: '2026-11-29',
    media: {
      provider: 'pending',
      posterUrl: `${ASSETS}projects/talking-head-poster.webp`,
    },
  },
] as const

export const DEFAULT_VIDEO_CATALOG: VideoCatalogPayload = {
  version: 1,
  updatedAt: '2026-11-29',
  channelLabel: 'More on Cosmic AE',
  channelUrl: import.meta.env.VITE_COSMIC_AE_CHANNEL_URL || undefined,
  items: [...DEFAULT_SELECTED_WORK],
}
