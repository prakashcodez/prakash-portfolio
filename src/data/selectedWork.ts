import type { EditingWorkItem, VideoCatalogPayload, WorkCategory } from '../types/video'

const ASSETS = `${import.meta.env.BASE_URL}assets/`

export interface WorkFilterOption {
  id: 'all' | WorkCategory
  label: string
}

export const WORK_FILTERS: readonly WorkFilterOption[] = [
  { id: 'all', label: 'All' },
  { id: 'reels', label: 'Reels' },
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
    id: 'dynamic-transition-reel',
    slug: 'dynamic-transition-reel',
    title: 'Dynamic Transition Reel',
    category: 'reels',
    categoryLabel: 'Reels',
    accent: 'violet',
    durationSeconds: 58,
    aspectRatio: '9:16',
    software: ['After Effects', 'Premiere Pro', 'Blender'],
    summary:
      'High-energy vertical & widescreen reel cut built around beat-synced pacing, kinetic callouts, and layered depth transitions.',
    deliverables: ['Beat-Synced Pacing', 'Speed Ramps', 'Sound Design Sync'],
    featured: true,
    published: true,
    sortOrder: 1,
    updatedAt: '2026-11-29',
    media: {
      provider: 'pending',
      orientation: 'portrait',
      // YouTube Shorts / Portrait example once links are provided:
      // provider: 'youtube',
      // youtubeUrl: 'https://www.youtube.com/shorts/YOUR_VIDEO_ID',
      // OR Cloudflare Stream / R2:
      // provider: 'stream', streamUid: 'your-32-char-stream-uid',
      posterUrl: `${ASSETS}projects/motion-showreel-poster.webp`,
    },
  },
  {
    id: 'alpine-horizon-cut',
    slug: 'alpine-horizon-cut',
    title: 'Alpine Horizon Cut',
    category: 'reels',
    categoryLabel: 'Reels',
    accent: 'cyan',
    durationSeconds: 43,
    aspectRatio: '16:9',
    software: ['Premiere Pro', 'DaVinci Resolve', 'After Effects'],
    summary:
      'Atmospheric travel reel cut focused on visual flow, stylized teal-and-amber color grading, and seamless match-cut transitions.',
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
    id: 'studio-creator-edit',
    slug: 'studio-creator-edit',
    title: 'Studio Creator Edit',
    category: 'talking-head',
    categoryLabel: 'Talking-head',
    accent: 'lavender',
    durationSeconds: 37,
    aspectRatio: '9:16',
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
      orientation: 'portrait',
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
