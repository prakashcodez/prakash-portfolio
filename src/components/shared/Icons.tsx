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
          <stop offset="0%" stopColor="#ff4d6d" />
          <stop offset="100%" stopColor="#ff94aa" />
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

/** Smooth rounded play triangle */
export function PlayTriangle({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M7.6 4.8C6.3 4.05 4.7 4.98 4.7 6.48V17.52C4.7 19.02 6.3 19.95 7.6 19.2L17.4 13.68C18.72 12.93 18.72 11.07 17.4 10.32L7.6 4.8Z" />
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

/** Warm four-point star sparkle for Content Creator badge */
export function CreatorSparkIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2.5C12.5 7.8 16.2 11.5 21.5 12C16.2 12.5 12.5 16.2 12 21.5C11.5 16.2 7.8 12.5 2.5 12C7.8 11.5 11.5 7.8 12 2.5Z" />
    </svg>
  )
}

/** Multi-color kinetic burst dashes beside Video Editor capsule */
export function SparkleBurst({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 36 46" fill="none" aria-hidden="true">
      <line x1="6" y1="15" x2="21" y2="5" stroke="#ff5c77" strokeWidth="4.2" strokeLinecap="round" />
      <line x1="8" y1="23.5" x2="29" y2="23.5" stroke="#ffb703" strokeWidth="4.2" strokeLinecap="round" />
      <line x1="6" y1="32" x2="21" y2="42" stroke="#14b8a6" strokeWidth="4.2" strokeLinecap="round" />
    </svg>
  )
}

/**
 * 3D beveled Cinema Ruby & Slate Clapperboard.
 * Expanded viewBox (180x180) and generous filter region ensure zero edge/shadow clipping.
 */
export function ClapperboardIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 180 180" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="clap-body" x1="16" y1="42" x2="108" y2="108" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ff4d6d" />
          <stop offset="50%" stopColor="#f43f5e" />
          <stop offset="100%" stopColor="#c81e4a" />
        </linearGradient>
        <linearGradient id="clap-top-rim" x1="16" y1="42" x2="108" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffe5ec" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.35" />
        </linearGradient>
        <linearGradient id="clap-hinge" x1="10" y1="34" x2="36" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#353d63" />
          <stop offset="100%" stopColor="#1e2340" />
        </linearGradient>
        <clipPath id="clap-stick-top">
          <rect x="14" y="19" width="88" height="17" rx="5.5" />
        </clipPath>
        <clipPath id="clap-stick-bottom">
          <rect x="18" y="38" width="88" height="15" rx="4" />
        </clipPath>
        <filter id="clap-shadow" x="-45%" y="-45%" width="190%" height="190%">
          <feDropShadow dx="0" dy="8" stdDeviation="6.5" floodColor="#991b3a" floodOpacity="0.32" />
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
            <path d="M18 54L30 36H42L30 54H18Z" fill="#293052" />
            <path d="M42 54L54 36H66L54 54H42Z" fill="#ff4d6d" />
            <path d="M66 54L78 36H90L78 54H66Z" fill="#293052" />
            <path d="M90 54L102 36H114L102 54H90Z" fill="#ff4d6d" />
          </g>
          <path
            d="M52.5 64.5C50.6 63.4 48.2 64.8 48.2 67V85.5C48.2 87.7 50.6 89.1 52.5 88L68.8 78.7C70.7 77.6 70.7 74.9 68.8 73.8L52.5 64.5Z"
            fill="#ffffff"
          />
        </g>

        <g transform="rotate(-26 22 42)">
          <g clipPath="url(#clap-stick-top)">
            <rect x="12" y="18" width="92" height="20" fill="#ffffff" />
            <path d="M18 38L30 18H42L30 38H18Z" fill="#293052" />
            <path d="M42 38L54 18H66L54 38H42Z" fill="#ff4d6d" />
            <path d="M66 38L78 18H90L78 38H66Z" fill="#293052" />
            <path d="M90 38L102 18H114L102 38H90Z" fill="#ff6b85" />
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

/** Emerald-Teal inner film strip inside the translucent glass tile */
export function FilmStripInner({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 84 84" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="film-frame-grad" x1="10" y1="10" x2="72" y2="72" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#06b6d4" />
          <stop offset="52%" stopColor="#10b981" />
          <stop offset="100%" stopColor="#0ea5e9" />
        </linearGradient>
        <linearGradient id="film-center-grad" x1="22" y1="22" x2="58" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#34d399" stopOpacity="0.58" />
        </linearGradient>
      </defs>
      <g transform="translate(2, 2)">
        <rect x="6" y="6" width="68" height="68" rx="12" fill="url(#film-frame-grad)" />
        <rect x="20" y="17" width="40" height="46" rx="5.5" fill="url(#film-center-grad)" />
        <circle cx="13" cy="12.5" r="2.1" fill="#ffffff" fillOpacity="0.95" />
        <circle cx="67" cy="12.5" r="2.1" fill="#ffffff" fillOpacity="0.95" />
        <circle cx="13" cy="67.5" r="2.1" fill="#ffffff" fillOpacity="0.95" />
        <circle cx="67" cy="67.5" r="2.1" fill="#ffffff" fillOpacity="0.95" />
        <rect x="10.2" y="21" width="5.6" height="6.8" rx="1.6" fill="#ecfeff" />
        <rect x="10.2" y="31.5" width="5.6" height="6.8" rx="1.6" fill="#ecfeff" />
        <rect x="10.2" y="42" width="5.6" height="6.8" rx="1.6" fill="#ecfeff" />
        <rect x="10.2" y="52.5" width="5.6" height="6.8" rx="1.6" fill="#ecfeff" />
        <rect x="64.2" y="21" width="5.6" height="6.8" rx="1.6" fill="#ecfeff" />
        <rect x="64.2" y="31.5" width="5.6" height="6.8" rx="1.6" fill="#ecfeff" />
        <rect x="64.2" y="42" width="5.6" height="6.8" rx="1.6" fill="#ecfeff" />
        <rect x="64.2" y="52.5" width="5.6" height="6.8" rx="1.6" fill="#ecfeff" />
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

export function ArrowDownIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M10 4v11" />
      <path d="m5.5 10.5 4.5 4.5 4.5-4.5" />
    </svg>
  )
}

/* Crisp Studio Icons for About Disciplines */
export function FilmCutIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="4" width="18" height="16" rx="3" />
      <path d="M7 4v16M17 4v16M3 9h4M17 9h4M3 15h4M17 15h4" />
      <path d="M10.5 9.8l4 2.2-4 2.2V9.8z" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function MotionKeyframeIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3l6.5 9L12 21 5.5 12 12 3z" />
      <circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function CompositingLayerIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m12 3 9 4.5-9 4.5-9-4.5L12 3z" />
      <path d="m3 12 9 4.5 9-4.5" />
      <path d="m3 16.5 9 4.5 9-4.5" />
    </svg>
  )
}

export function CreativeTechIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M8 9 4 12l4 3" />
      <path d="m16 9 4 3-4 3" />
      <path d="m13.2 6.5-2.4 11" />
    </svg>
  )
}
