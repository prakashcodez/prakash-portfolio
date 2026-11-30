import React from 'react'

/** Custom 3D-inspired pearlescent "P" monogram matching heroref.png */
export function BrandP({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 48 52"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="brand-p-bow" x1="8" y1="6" x2="38" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="55%" stopColor="#f4f8ff" />
          <stop offset="100%" stopColor="#dce3ff" />
        </linearGradient>
        <linearGradient id="brand-p-stem" x1="8" y1="28" x2="22" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#48d8ff" />
          <stop offset="52%" stopColor="#6faeff" />
          <stop offset="100%" stopColor="#948dff" />
        </linearGradient>
        <linearGradient id="brand-p-dot" x1="8" y1="18" x2="20" y2="25" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ff6b8b" />
          <stop offset="100%" stopColor="#ffa4ba" />
        </linearGradient>
        <filter id="brand-p-glow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="2" stdDeviation="2.2" floodColor="#23549e" floodOpacity="0.28" />
        </filter>
      </defs>
      <g transform="translate(2, 2)" filter="url(#brand-p-glow)">
        <path
          d="M11.5 26.5C15.1 26.5 18 29.4 18 33V39.5C18 42.5 15.6 44.8 12.6 44.8C9.6 44.8 7.2 42.5 7.2 39.5V30.8C7.2 28.4 9.1 26.5 11.5 26.5Z"
          fill="url(#brand-p-stem)"
        />
        <rect x="7.2" y="16.2" width="11.2" height="7.4" rx="3.7" fill="url(#brand-p-dot)" />
        <path
          className="brand-p-bow-path"
          d="M11.5 5.2H22.8C31.2 5.2 37.6 10.7 37.6 18.8C37.6 26.9 31.2 32.4 22.8 32.4H13.5C10.2 32.4 7.5 30.2 7.2 27.2C10.4 26.2 13.8 26.2 16.5 26.2H22.4C26.9 26.2 29.8 23.3 29.8 18.8C29.8 14.3 26.9 11.5 22.4 11.5H11.5C9.4 11.5 7.7 9.9 7.7 8.3C7.7 6.6 9.4 5.2 11.5 5.2Z"
          fill="url(#brand-p-bow)"
        />
      </g>
    </svg>
  )
}

export const PLAY_TRIANGLE_PATH =
  'M7.6 4.8C6.3 4.05 4.7 4.98 4.7 6.48V17.52C4.7 19.02 6.3 19.95 7.6 19.2L17.4 13.68C18.72 12.93 18.72 11.07 17.4 10.32L7.6 4.8Z'

/** Smooth rounded play triangle */
export function PlayTriangle({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d={PLAY_TRIANGLE_PATH} />
    </svg>
  )
}

export const RESUME_DOWNLOAD_PATH =
  'M6.4 2.6h7.4l4.8 4.8v12.2a2 2 0 0 1-2 2H6.4a2 2 0 0 1-2-2V4.6a2 2 0 0 1 2-2Zm4.1 6.7a.8.8 0 0 0-.8.8v3.7H7.8a.6.6 0 0 0-.45 1l3.65 4.05a.7.7 0 0 0 1 0l3.65-4.05a.6.6 0 0 0-.45-1h-1.9v-3.7a.8.8 0 0 0-.8-.8h-2Z'

/** Crisp solid resume document with downward arrow cutout for Mohair CTA */
export function DownloadIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path fillRule="evenodd" clipRule="evenodd" d={RESUME_DOWNLOAD_PATH} />
    </svg>
  )
}

export const GITHUB_MARK_PATH =
  'M12 2C6.48 2 2 6.48 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2Z'

/** GitHub Octocat mark */
export function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d={GITHUB_MARK_PATH} />
    </svg>
  )
}

/** Clean outline envelope icon */
export function MailOutline({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="1.5" y="1.5" width="21" height="17" rx="3.4" />
      <path d="M2.5 3.6L10.7 10.2C11.45 10.8 12.55 10.8 13.3 10.2L21.5 3.6" />
    </svg>
  )
}

/** Subtle four-point star icon for Content Creator tag */
export function CreatorSparkIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2.5C12.5 7.8 16.2 11.5 21.5 12C16.2 12.5 12.5 16.2 12 21.5C11.5 16.2 7.8 12.5 2.5 12C7.8 11.5 11.5 7.8 12 2.5Z" />
    </svg>
  )
}

/** Soft pearlescent kinetic burst dashes beside Video Editor tag */
export function SparkleBurst({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 36 46" fill="none" aria-hidden="true">
      <line
        x1="6"
        y1="15"
        x2="21"
        y2="5"
        stroke="#ffffff"
        strokeOpacity="0.82"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <line
        x1="8"
        y1="23.5"
        x2="29"
        y2="23.5"
        stroke="#c6c2ff"
        strokeOpacity="0.82"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <line
        x1="6"
        y1="32"
        x2="21"
        y2="42"
        stroke="#9ddcff"
        strokeOpacity="0.82"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
    </svg>
  )
}

/**
 * 3D beveled Periwinkle-Indigo & Slate Clapperboard matching heroref.png.
 * Expanded viewBox (180x180) and generous filter region ensure zero edge/shadow clipping.
 */
export function ClapperboardIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 180 180" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="clap-body" x1="16" y1="42" x2="108" y2="108" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#8a90ff" />
          <stop offset="50%" stopColor="#696fe6" />
          <stop offset="100%" stopColor="#5256c8" />
        </linearGradient>
        <linearGradient id="clap-top-rim" x1="16" y1="42" x2="108" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#eef0ff" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.35" />
        </linearGradient>
        <linearGradient id="clap-hinge" x1="10" y1="34" x2="36" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#252a5c" />
          <stop offset="100%" stopColor="#1d214a" />
        </linearGradient>
        <clipPath id="clap-stick-top">
          <rect x="14" y="19" width="88" height="17" rx="5.5" />
        </clipPath>
        <clipPath id="clap-stick-bottom">
          <rect x="18" y="38" width="88" height="15" rx="4" />
        </clipPath>
        <filter id="clap-shadow" x="-45%" y="-45%" width="190%" height="190%">
          <feDropShadow dx="0" dy="8" stdDeviation="6.5" floodColor="#363ea0" floodOpacity="0.28" />
        </filter>
      </defs>

      <g transform="translate(28, 38)" filter="url(#clap-shadow)">
        <g transform="rotate(-14 62 76)">
          <rect x="16" y="40" width="90" height="63" rx="14" fill="url(#clap-body)" />
          <rect
            x="17.5"
            y="41.5"
            width="87"
            height="60"
            rx="12.5"
            stroke="url(#clap-top-rim)"
            strokeWidth="2.4"
          />
          <g clipPath="url(#clap-stick-bottom)">
            <rect x="16" y="36" width="94" height="18" fill="#ffffff" />
            <path d="M18 54L30 36H42L30 54H18Z" fill="#2a3166" />
            <path d="M42 54L54 36H66L54 54H42Z" fill="#2a3166" />
            <path d="M66 54L78 36H90L78 54H66Z" fill="#2a3166" />
            <path d="M90 54L102 36H114L102 54H90Z" fill="#2a3166" />
          </g>
          <path
            d="M52.5 64.5C50.6 63.4 48.2 64.8 48.2 67V85.5C48.2 87.7 50.6 89.1 52.5 88L68.8 78.7C70.7 77.6 70.7 74.9 68.8 73.8L52.5 64.5Z"
            fill="#ffffff"
          />
        </g>

        <g transform="rotate(-26 22 42)">
          <g clipPath="url(#clap-stick-top)">
            <rect x="12" y="18" width="92" height="20" fill="#ffffff" />
            <path d="M18 38L30 18H42L30 38H18Z" fill="#2a3166" />
            <path d="M42 38L54 18H66L54 38H42Z" fill="#2a3166" />
            <path d="M66 38L78 18H90L78 38H66Z" fill="#2a3166" />
            <path d="M90 38L102 18H114L102 38H90Z" fill="#2a3166" />
          </g>
          <rect x="14.5" y="19.5" width="87" height="16" rx="5" stroke="#ffffff" strokeOpacity="0.6" strokeWidth="1.4" />
        </g>

        <g transform="rotate(-14 62 76)">
          <path
            d="M15 41.5C15 39.2 16.9 37.3 19.2 37.3H32L37 53H19.2C16.9 53 15 51.1 15 48.8V41.5Z"
            fill="url(#clap-hinge)"
          />
          <circle cx="21.5" cy="42.4" r="2.2" fill="#ffffff" />
          <circle cx="29" cy="43.5" r="2.1" fill="#ffffff" />
          <circle cx="22.8" cy="48.8" r="2.1" fill="#ffffff" />
        </g>
      </g>
    </svg>
  )
}

/** Ice-azure & periwinkle inner film strip inside the translucent glass tile */
export function FilmStripInner({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 84 84" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="film-frame-grad" x1="10" y1="10" x2="72" y2="72" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#72b6ff" />
          <stop offset="52%" stopColor="#8a82ff" />
          <stop offset="100%" stopColor="#639bff" />
        </linearGradient>
        <linearGradient id="film-center-grad" x1="22" y1="22" x2="58" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#9ed0ff" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#b4b0ff" stopOpacity="0.58" />
        </linearGradient>
      </defs>
      <g transform="translate(2, 2)">
        <rect x="6" y="6" width="68" height="68" rx="12" fill="url(#film-frame-grad)" />
        <rect x="20" y="17" width="40" height="46" rx="5.5" fill="url(#film-center-grad)" />
        <circle cx="13" cy="12.5" r="2.1" fill="#ffffff" fillOpacity="0.95" />
        <circle cx="67" cy="12.5" r="2.1" fill="#ffffff" fillOpacity="0.95" />
        <circle cx="13" cy="67.5" r="2.1" fill="#ffffff" fillOpacity="0.95" />
        <circle cx="67" cy="67.5" r="2.1" fill="#ffffff" fillOpacity="0.95" />
        <rect x="10.2" y="21" width="5.6" height="6.8" rx="1.6" fill="#eef5ff" />
        <rect x="10.2" y="31.5" width="5.6" height="6.8" rx="1.6" fill="#eef5ff" />
        <rect x="10.2" y="42" width="5.6" height="6.8" rx="1.6" fill="#eef5ff" />
        <rect x="10.2" y="52.5" width="5.6" height="6.8" rx="1.6" fill="#eef5ff" />
        <rect x="64.2" y="21" width="5.6" height="6.8" rx="1.6" fill="#eef5ff" />
        <rect x="64.2" y="31.5" width="5.6" height="6.8" rx="1.6" fill="#eef5ff" />
        <rect x="64.2" y="42" width="5.6" height="6.8" rx="1.6" fill="#eef5ff" />
        <rect x="64.2" y="52.5" width="5.6" height="6.8" rx="1.6" fill="#eef5ff" />
        <path
          d="M35.2 29.8C33.4 28.7 31 30 31 32.1V47.9C31 50 33.4 51.3 35.2 50.2L49.4 42.3C51.3 41.2 51.3 38.8 49.4 37.7L35.2 29.8Z"
          fill="#ffffff"
        />
      </g>
    </svg>
  )
}

/** Luminous pink-peach orbital ellipse behind the astronaut matching heroref.png */
export function OrbitTrail({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 1100 380" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="orbit-stroke" x1="60" y1="220" x2="1040" y2="140" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffc9f4" stopOpacity="0.92" />
          <stop offset="28%" stopColor="#fff3fc" stopOpacity="1" />
          <stop offset="68%" stopColor="#ffcaf2" stopOpacity="0.82" />
          <stop offset="92%" stopColor="#ffdbf7" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#ffdbf7" stopOpacity="0" />
        </linearGradient>
        <filter id="orbit-bloom" x="-12%" y="-25%" width="124%" height="150%">
          <feGaussianBlur stdDeviation="5.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <radialGradient id="orbit-flare" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
          <stop offset="35%" stopColor="#ffd4f4" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#ff9ce6" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g transform="rotate(-5.5 550 190)">
        <ellipse
          cx="550"
          cy="190"
          rx="472"
          ry="118"
          stroke="#fface9"
          strokeWidth="10"
          strokeOpacity="0.34"
          filter="url(#orbit-bloom)"
        />
        <ellipse
          cx="550"
          cy="190"
          rx="472"
          ry="118"
          stroke="url(#orbit-stroke)"
          strokeWidth="2.6"
        />
        <circle cx="145" cy="260" r="24" fill="url(#orbit-flare)" />
        <circle cx="842" cy="96" r="22" fill="url(#orbit-flare)" opacity="0.78" />
      </g>
    </svg>
  )
}

export function MenuIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
      <line x1="4" y1="7" x2="20" y2="7" />
      <line x1="4" y1="12" x2="20" y2="12" />
      <line x1="4" y1="17" x2="20" y2="17" />
    </svg>
  )
}

export function CloseIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
      <line x1="6" y1="6" x2="18" y2="18" />
      <line x1="18" y1="6" x2="6" y2="18" />
    </svg>
  )
}

export function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="4.5" fill="#0A66C2" />
      <path
        d="M7.6 10.2v6.6M7.6 7.3a1.05 1.05 0 1 0 0 .01M11.4 16.8v-6.6m0 2.1c.5-1.35 1.7-2.25 3.15-2.25 1.85 0 2.85 1.25 2.85 3.45v3.3"
        stroke="#fff"
        strokeWidth="2.05"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function YouTubeIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 18" fill="none" aria-hidden="true">
      <rect width="24" height="17" y="0.5" rx="4.5" fill="#FF0033" />
      <path d="M9.6 5.4 16 9l-6.4 3.6V5.4Z" fill="#fff" />
    </svg>
  )
}

export function CopyIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="9" y="9" width="11" height="11" rx="2.2" />
      <path d="M5 15H4.8A1.8 1.8 0 0 1 3 13.2V4.8A1.8 1.8 0 0 1 4.8 3h8.4A1.8 1.8 0 0 1 15 4.8V5" />
    </svg>
  )
}

export function CheckIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="5 12.5 9.5 17 19 7.5" />
    </svg>
  )
}

export function ArrowUpIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M10 15V5" />
      <path d="M5.5 9.5 10 5l4.5 4.5" />
    </svg>
  )
}
