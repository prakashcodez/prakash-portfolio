export type WhatIDoIconKind =
  | 'video-edit'
  | 'motion'
  | 'content'
  | 'talking-head'
  | 'visual-design'
  | 'ai-workflows'

export interface WhatIDoItem {
  id: WhatIDoIconKind
  title: string
  accent: 'blue' | 'violet' | 'cyan' | 'rose' | 'indigo' | 'periwinkle'
  /** Optional drop-in optimized icon path under `public/assets/what-i-do/icons/` */
  iconSrc?: string
}

const ASSETS = `${import.meta.env.BASE_URL}assets/`

/**
 * Right-column cloud parallax assets for What I Do.
 * Replace `floatingGif` / `skyLayer` seamlessly when custom uploads are attached.
 */
export const WHAT_I_DO_SCENE = {
  skyHaze: `${ASSETS}lighting/atmospheric-haze.webp`,
  cloudBackFar: `${ASSETS}clouds/cloud-01.webp`,
  cloudBackUpper: `${ASSETS}clouds/cloud-03.webp`,
  cloudMidBank: `${ASSETS}clouds/bank-a.webp`,
  cloudMidSoft: `${ASSETS}clouds/cloud-02.webp`,
  floatingGif: `${ASSETS}astronaut/astronaut-celebration.gif`,
  floatingStatic: `${ASSETS}astronaut/astronaut-celebration-static.webp`,
  floatingAlt: 'Astronaut floating playfully inside sunlit parallax clouds',
  cloudFrontLeft: `${ASSETS}clouds/cloud-05.webp`,
  cloudFrontRight: `${ASSETS}clouds/cloud-06.webp`,
  cloudFrontBank: `${ASSETS}clouds/bank-b.webp`,
} as const

export const WHAT_I_DO_ITEMS: readonly WhatIDoItem[] = [
  {
    id: 'video-edit',
    title: 'Video Editing & Post-Production',
    accent: 'blue',
  },
  {
    id: 'motion',
    title: 'Motion Graphics & Visual Storytelling',
    accent: 'violet',
  },
  {
    id: 'content',
    title: 'Digital Content Creation',
    accent: 'cyan',
  },
  {
    id: 'talking-head',
    title: 'Talking-Head & Short-Form Editing',
    accent: 'rose',
  },
  {
    id: 'visual-design',
    title: 'Visual Design & Creative Technology',
    accent: 'periwinkle',
  },
  {
    id: 'ai-workflows',
    title: 'AI-Assisted Creative Workflows',
    accent: 'indigo',
  },
] as const
