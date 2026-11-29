import React, { useRef } from 'react'
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react'
import { WHAT_I_DO_ITEMS, WHAT_I_DO_SCENE, type WhatIDoItem } from '../../data/whatIDo'

interface WhatIDoSectionProps {
  pointerInteractive: boolean
}

function SkillBadgeIcon({ item }: { item: WhatIDoItem }) {
  if (item.iconSrc) {
    return <img src={item.iconSrc} alt="" className="what-i-do-custom-icon" loading="lazy" />
  }

  switch (item.id) {
    case 'video-edit':
      return (
        <svg viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <path
            d="M4.5 9.2L22.2 5.4c.8-.2 1.6.3 1.8 1.1l.6 2.8-19.5 4.2-.8-2.6c-.2-.8.3-1.5 1-1.7z"
            fill="url(#wid-blue-top)"
          />
          <path d="M9.4 8.2l2.1 3.7M15.1 7l2.1 3.6" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" opacity="0.85" />
          <rect x="4" y="12.2" width="20" height="11.2" rx="2.6" fill="url(#wid-blue-body)" />
          <path d="M12.2 15.2l5 2.7-5 2.7v-5.4z" fill="#fff" />
          <defs>
            <linearGradient id="wid-blue-top" x1="4" y1="5" x2="24" y2="12" gradientUnits="userSpaceOnUse">
              <stop stopColor="#60A5FA" />
              <stop offset="1" stopColor="#2563EB" />
            </linearGradient>
            <linearGradient id="wid-blue-body" x1="4" y1="12" x2="24" y2="24" gradientUnits="userSpaceOnUse">
              <stop stopColor="#3B82F6" />
              <stop offset="1" stopColor="#1D4ED8" />
            </linearGradient>
          </defs>
        </svg>
      )

    case 'motion':
      return (
        <svg viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <path
            d="M14 15.5l8.5-4.3a.8.8 0 0 1 0 1.4L14.6 16.6a1.4 1.4 0 0 1-1.2 0l-7.9-4a.8.8 0 0 1 0-1.4L14 15.5z"
            fill="#A78BFA"
            opacity="0.6"
            transform="translate(0 5.2)"
          />
          <path
            d="M14 13l8.5-4.3a.8.8 0 0 1 0 1.4l-7.9 4a1.4 1.4 0 0 1-1.2 0l-7.9-4a.8.8 0 0 1 0-1.4L14 13z"
            fill="#8B5CF6"
            opacity="0.85"
            transform="translate(0 3)"
          />
          <path
            d="M13.4 4.8a1.4 1.4 0 0 1 1.2 0l7.7 3.9a.8.8 0 0 1 0 1.4l-7.7 3.9a1.4 1.4 0 0 1-1.2 0l-7.7-3.9a.8.8 0 0 1 0-1.4l7.7-3.9z"
            fill="url(#wid-violet)"
          />
          <defs>
            <linearGradient id="wid-violet" x1="5" y1="4" x2="23" y2="15" gradientUnits="userSpaceOnUse">
              <stop stopColor="#A78BFA" />
              <stop offset="1" stopColor="#6D28D9" />
            </linearGradient>
          </defs>
        </svg>
      )

    case 'content':
      return (
        <svg viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <path
            d="M9.6 6.2h8.8c.7 0 1.3.4 1.6 1l.7 1.3h2.1A2.2 2.2 0 0 1 25 10.7v9.6a2.2 2.2 0 0 1-2.2 2.2H5.2A2.2 2.2 0 0 1 3 20.3v-9.6a2.2 2.2 0 0 1 2.2-2.2h2.1l.7-1.3c.3-.6.9-1 1.6-1z"
            fill="url(#wid-cyan)"
          />
          <circle cx="14" cy="15.2" r="4.1" fill="#fff" opacity="0.92" />
          <circle cx="14" cy="15.2" r="2.2" fill="#0EA5E9" />
          <circle cx="20.6" cy="11.4" r="1" fill="#fff" />
          <defs>
            <linearGradient id="wid-cyan" x1="3" y1="6" x2="25" y2="23" gradientUnits="userSpaceOnUse">
              <stop stopColor="#38BDF8" />
              <stop offset="1" stopColor="#0284C7" />
            </linearGradient>
          </defs>
        </svg>
      )

    case 'talking-head':
      return (
        <svg viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <rect x="3.5" y="7.5" width="14.5" height="13" rx="3" fill="url(#wid-rose)" />
          <path
            d="M18 11.7l5.3-3.1c.7-.4 1.7.1 1.7.9v9c0 .8-1 1.3-1.7.9L18 16.3v-4.6z"
            fill="#F43F5E"
          />
          <circle cx="8.2" cy="12" r="1.4" fill="#fff" opacity="0.88" />
          <defs>
            <linearGradient id="wid-rose" x1="3.5" y1="7.5" x2="18" y2="20.5" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FB7185" />
              <stop offset="1" stopColor="#E11D48" />
            </linearGradient>
          </defs>
        </svg>
      )

    case 'visual-design':
      return (
        <svg viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <path
            d="M5.2 14.5C5.2 9.4 9.1 5.6 14 5.6c4.9 0 8.8 3.8 8.8 8.9"
            stroke="#3B82F6"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <circle cx="5.2" cy="14.5" r="2" fill="#3B82F6" />
          <circle cx="22.8" cy="14.5" r="2" fill="#3B82F6" />
          <circle cx="14" cy="5.6" r="1.9" fill="#60A5FA" stroke="#2563EB" strokeWidth="1.2" />
          <path
            d="M14 9.8l4.4 9.2-2.6 2.8h-3.6L9.6 19 14 9.8z"
            fill="url(#wid-pen)"
          />
          <circle cx="14" cy="16.2" r="1.3" fill="#fff" />
          <defs>
            <linearGradient id="wid-pen" x1="10" y1="10" x2="18" y2="22" gradientUnits="userSpaceOnUse">
              <stop stopColor="#60A5FA" />
              <stop offset="1" stopColor="#1D4ED8" />
            </linearGradient>
          </defs>
        </svg>
      )

    case 'ai-workflows':
      return (
        <svg viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <path
            d="M10.5 3.5v2.3M14 3.5v2.3M17.5 3.5v2.3M10.5 22.2v2.3M14 22.2v2.3M17.5 22.2v2.3M3.5 10.5h2.3M3.5 14h2.3M3.5 17.5h2.3M22.2 10.5h2.3M22.2 14h2.3M22.2 17.5h2.3"
            stroke="#818CF8"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <rect x="6" y="6" width="16" height="16" rx="4" fill="url(#wid-ai)" />
          <rect x="8.2" y="8.2" width="11.6" height="11.6" rx="2.4" stroke="#fff" strokeOpacity="0.45" strokeWidth="1.1" />
          <text
            x="14"
            y="16.4"
            textAnchor="middle"
            fill="#fff"
            fontSize="7.8"
            fontWeight="800"
            fontFamily="Inter, system-ui, sans-serif"
          >
            AI
          </text>
          <defs>
            <linearGradient id="wid-ai" x1="6" y1="6" x2="22" y2="22" gradientUnits="userSpaceOnUse">
              <stop stopColor="#818CF8" />
              <stop offset="1" stopColor="#4F46E5" />
            </linearGradient>
          </defs>
        </svg>
      )
  }
}

export function WhatIDoSection({ pointerInteractive }: WhatIDoSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const prefersReducedMotion = useReducedMotion()

  // Pointer parallax normalized to section [-1, 1]
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const springX = useSpring(rawX, { stiffness: 105, damping: 20, mass: 0.5 })
  const springY = useSpring(rawY, { stiffness: 105, damping: 20, mass: 0.5 })

  // Scroll-driven vertical parallax across the cloud stage so depth reads even without hovering
  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start end', 'end start'],
  })

  // Prominent 5-layer depth travel
  const skyX = useTransform(springX, [-1, 1], [-12, 12])
  const skyPtrY = useTransform(springY, [-1, 1], [-8, 8])
  const skyScrollY = useTransform(scrollYProgress, [0, 1], [14, -14])
  const skyY = useTransform([skyPtrY, skyScrollY], ([p, s]: number[]) =>
    prefersReducedMotion ? 0 : p + s,
  )

  const backX = useTransform(springX, [-1, 1], [-24, 24])
  const backPtrY = useTransform(springY, [-1, 1], [-14, 14])
  const backScrollY = useTransform(scrollYProgress, [0, 1], [24, -24])
  const backY = useTransform([backPtrY, backScrollY], ([p, s]: number[]) =>
    prefersReducedMotion ? 0 : p + s,
  )

  const midX = useTransform(springX, [-1, 1], [-36, 36])
  const midPtrY = useTransform(springY, [-1, 1], [-20, 20])
  const midScrollY = useTransform(scrollYProgress, [0, 1], [34, -34])
  const midY = useTransform([midPtrY, midScrollY], ([p, s]: number[]) =>
    prefersReducedMotion ? 0 : p + s,
  )

  const charX = useTransform(springX, [-1, 1], [-48, 48])
  const charPtrY = useTransform(springY, [-1, 1], [-26, 26])
  const charScrollY = useTransform(scrollYProgress, [0, 1], [42, -42])
  const charY = useTransform([charPtrY, charScrollY], ([p, s]: number[]) =>
    prefersReducedMotion ? 0 : p + s,
  )

  const frontX = useTransform(springX, [-1, 1], [-64, 64])
  const frontPtrY = useTransform(springY, [-1, 1], [-32, 32])
  const frontScrollY = useTransform(scrollYProgress, [0, 1], [54, -54])
  const frontY = useTransform([frontPtrY, frontScrollY], ([p, s]: number[]) =>
    prefersReducedMotion ? 0 : p + s,
  )

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (!pointerInteractive) return
    const box = sectionRef.current?.getBoundingClientRect()
    if (!box || !box.width || !box.height) return
    const nx = ((e.clientX - box.left) / box.width) * 2 - 1
    const ny = ((e.clientY - box.top) / box.height) * 2 - 1
    rawX.set(Math.max(-1, Math.min(1, nx)))
    rawY.set(Math.max(-1, Math.min(1, ny)))
  }

  function handlePointerLeave() {
    rawX.set(0)
    rawY.set(0)
  }

  const revealProps = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.14 },
        transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
      }

  return (
    <div
      ref={sectionRef}
      id="what-i-do"
      className="what-i-do-band"
      aria-labelledby="what-i-do-heading"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div className="section-container what-i-do-layout">
        {/* Left column: Heading + 6 Skill Cards */}
        <motion.div className="what-i-do-copy-col" {...revealProps}>
          <div className="what-i-do-kicker-bars" aria-hidden="true">
            <span className="what-i-do-bar what-i-do-bar--primary" />
            <span className="what-i-do-bar what-i-do-bar--sky" />
          </div>

          <h2 id="what-i-do-heading" className="what-i-do-headline">
            What I{' '}
            <span className="what-i-do-accent-word">
              Do?
              <svg
                className="what-i-do-underline"
                viewBox="0 0 116 14"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M3 9.8C32 4.1 76 2.6 113 5.2"
                  stroke="url(#wid-underline-grad)"
                  strokeWidth="4.2"
                  strokeLinecap="round"
                />
                <defs>
                  <linearGradient id="wid-underline-grad" x1="3" y1="8" x2="113" y2="5" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#1477F5" />
                    <stop offset="1" stopColor="#22D3EE" />
                  </linearGradient>
                </defs>
              </svg>
            </span>
          </h2>

          <p className="what-i-do-subtitle">
            A mix of editing, design, and creative tech, to bring ideas to life through engaging
            visual content.
          </p>

          <ul className="what-i-do-grid">
            {WHAT_I_DO_ITEMS.map((item) => (
              <li key={item.id} className={`what-i-do-card what-i-do-card--${item.accent}`}>
                <span className="what-i-do-card-badge" aria-hidden="true">
                  <SkillBadgeIcon item={item} />
                </span>
                <span className="what-i-do-card-divider" aria-hidden="true" />
                <span className="what-i-do-card-title">{item.title}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Right column: 5-Layer Deep Cloud Parallax Stage */}
        <div
          ref={stageRef}
          className="what-i-do-cloud-stage"
          aria-label="Floating astronaut inside parallax clouds"
        >
          {/* Layer 1: Atmospheric sky veil (swappable when sky asset is added) */}
          <motion.div
            className="wid-layer wid-sky-layer"
            style={pointerInteractive || !prefersReducedMotion ? { x: skyX, y: skyY } : undefined}
            aria-hidden="true"
          >
            <div className="wid-sky-glow" />
            <img
              src={WHAT_I_DO_SCENE.skyHaze}
              alt=""
              className="wid-cloud-img wid-sky-haze-img"
              loading="lazy"
              decoding="async"
            />
          </motion.div>

          {/* Layer 2: Far upper clouds */}
          <motion.div
            className="wid-layer wid-cloud-back"
            style={pointerInteractive || !prefersReducedMotion ? { x: backX, y: backY } : undefined}
            aria-hidden="true"
          >
            <img
              src={WHAT_I_DO_SCENE.cloudBackFar}
              alt=""
              className="wid-cloud-img wid-cloud-back-a"
              loading="lazy"
              decoding="async"
            />
            <img
              src={WHAT_I_DO_SCENE.cloudBackUpper}
              alt=""
              className="wid-cloud-img wid-cloud-back-b"
              loading="lazy"
              decoding="async"
            />
          </motion.div>

          {/* Layer 3: Mid cloud nest cradling the character */}
          <motion.div
            className="wid-layer wid-cloud-mid"
            style={pointerInteractive || !prefersReducedMotion ? { x: midX, y: midY } : undefined}
            aria-hidden="true"
          >
            <img
              src={WHAT_I_DO_SCENE.cloudMidSoft}
              alt=""
              className="wid-cloud-img wid-cloud-mid-top"
              loading="lazy"
              decoding="async"
            />
            <img
              src={WHAT_I_DO_SCENE.cloudMidBank}
              alt=""
              className="wid-cloud-img wid-cloud-mid-bank"
              loading="lazy"
              decoding="async"
            />
          </motion.div>

          {/* Layer 4: Floating GIF character (slot ready for upcoming GIF upload) */}
          <motion.div
            className="wid-layer wid-character-layer"
            style={pointerInteractive || !prefersReducedMotion ? { x: charX, y: charY } : undefined}
          >
            <picture className="wid-character-picture">
              <source
                media="(prefers-reduced-motion: reduce)"
                srcSet={WHAT_I_DO_SCENE.floatingStatic}
              />
              <img
                src={WHAT_I_DO_SCENE.floatingGif}
                alt={WHAT_I_DO_SCENE.floatingAlt}
                className="wid-character-gif"
                loading="lazy"
              />
            </picture>
          </motion.div>

          {/* Layer 5: Foreground sweeping clouds */}
          <motion.div
            className="wid-layer wid-cloud-front"
            style={pointerInteractive || !prefersReducedMotion ? { x: frontX, y: frontY } : undefined}
            aria-hidden="true"
          >
            <img
              src={WHAT_I_DO_SCENE.cloudFrontLeft}
              alt=""
              className="wid-cloud-img wid-cloud-front-a"
              loading="lazy"
              decoding="async"
            />
            <img
              src={WHAT_I_DO_SCENE.cloudFrontRight}
              alt=""
              className="wid-cloud-img wid-cloud-front-b"
              loading="lazy"
              decoding="async"
            />
            <img
              src={WHAT_I_DO_SCENE.cloudFrontBank}
              alt=""
              className="wid-cloud-img wid-cloud-front-c"
              loading="lazy"
              decoding="async"
            />
          </motion.div>

          {/* Stationary perimeter seal so moving clouds dissolve 100% cleanly into #f6f8fc */}
          <div className="wid-edge-seal" aria-hidden="true" />
        </div>
      </div>
    </div>
  )
}
