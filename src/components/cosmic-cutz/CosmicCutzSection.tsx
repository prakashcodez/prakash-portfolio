import React, { useRef } from 'react'
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react'
import { TextRepel } from '../about/TextRepel'
import { useIsFinePointer, useMobileParallax } from '../../lib/useMobileParallax'
import { MohairButton } from '../hero/MohairButton'

const CC_ASSETS = `${import.meta.env.BASE_URL}assets/cosmic-cutz/`
const COSMIC_CUTZ_GITHUB_URL =
  import.meta.env.VITE_COSMIC_CUTZ_GITHUB_URL?.trim() || 'https://github.com/prakashcodez/COSMIC-CUTZ'

interface CosmicFeature {
  id: 'captions' | 'auto-clip' | 'monitor' | 'export'
  title: string
  accent: 'blue' | 'violet' | 'cyan' | 'indigo'
}

const COSMIC_FEATURES: CosmicFeature[] = [
  { id: 'captions', title: 'Smart Captions', accent: 'blue' },
  { id: 'auto-clip', title: 'Auto Clip', accent: 'violet' },
  { id: 'monitor', title: 'Live Monitor', accent: 'cyan' },
  { id: 'export', title: 'Export Workflow', accent: 'indigo' },
]

function FeatureBadgeIcon({ id }: { id: CosmicFeature['id'] }) {
  switch (id) {
    case 'captions':
      return (
        <svg viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <rect x="3.5" y="6.5" width="21" height="15" rx="3.4" fill="url(#cc-cap-blue)" />
          <path
            d="M12.2 11.7a2.6 2.6 0 0 0-3.7 2.3 2.6 2.6 0 0 0 3.7 2.3M19.5 11.7a2.6 2.6 0 0 0-3.7 2.3 2.6 2.6 0 0 0 3.7 2.3"
            stroke="#fff"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          <defs>
            <linearGradient id="cc-cap-blue" x1="3.5" y1="6.5" x2="24.5" y2="21.5" gradientUnits="userSpaceOnUse">
              <stop stopColor="#60A5FA" />
              <stop offset="1" stopColor="#1D4ED8" />
            </linearGradient>
          </defs>
        </svg>
      )

    case 'auto-clip':
      return (
        <svg viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <rect x="4" y="4" width="20" height="20" rx="5.5" fill="url(#cc-clip-violet)" />
          <circle cx="9.8" cy="10.2" r="2.1" stroke="#fff" strokeWidth="1.7" />
          <circle cx="9.8" cy="17.8" r="2.1" stroke="#fff" strokeWidth="1.7" />
          <path d="m19.5 9.6-8.1 6.7M11.6 11.6 19.5 18.4" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" />
          <defs>
            <linearGradient id="cc-clip-violet" x1="4" y1="4" x2="24" y2="24" gradientUnits="userSpaceOnUse">
              <stop stopColor="#A78BFA" />
              <stop offset="1" stopColor="#6D28D9" />
            </linearGradient>
          </defs>
        </svg>
      )

    case 'monitor':
      return (
        <svg viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <rect x="3.5" y="5.5" width="21" height="14" rx="3" fill="url(#cc-mon-cyan)" />
          <path d="M12.2 10.2 17 12.5l-4.8 2.3v-4.6Z" fill="#fff" />
          <path d="M9.5 22.5h9M14 19.5v3" stroke="#0284C7" strokeWidth="2" strokeLinecap="round" />
          <defs>
            <linearGradient id="cc-mon-cyan" x1="3.5" y1="5.5" x2="24.5" y2="19.5" gradientUnits="userSpaceOnUse">
              <stop stopColor="#38BDF8" />
              <stop offset="1" stopColor="#0284C7" />
            </linearGradient>
          </defs>
        </svg>
      )

    case 'export':
      return (
        <svg viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <rect x="4" y="4" width="20" height="20" rx="5.5" fill="url(#cc-exp-indigo)" />
          <path
            d="M14 16.5V8.6M10.4 11.8 14 8.2l3.6 3.6M8.5 16.8v1.7a1.5 1.5 0 0 0 1.5 1.5h8a1.5 1.5 0 0 0 1.5-1.5v-1.7"
            stroke="#fff"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <defs>
            <linearGradient id="cc-exp-indigo" x1="4" y1="4" x2="24" y2="24" gradientUnits="userSpaceOnUse">
              <stop stopColor="#818CF8" />
              <stop offset="1" stopColor="#4F46E5" />
            </linearGradient>
          </defs>
        </svg>
      )
  }
}

export function CosmicCutzSection() {
  const prefersReducedMotion = Boolean(useReducedMotion())
  const isFinePointer = useIsFinePointer()
  const sectionRef = useRef<HTMLElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)

  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const springX = useSpring(rawX, { stiffness: 100, damping: 22, mass: 0.6 })
  const springY = useSpring(rawY, { stiffness: 100, damping: 22, mass: 0.6 })

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start end', 'end start'],
  })

  useMobileParallax({
    targetRef: stageRef,
    rawX,
    rawY,
    enabled: !isFinePointer && !prefersReducedMotion,
    scrollRangeX: [-0.42, 0.42],
    scrollRangeY: [0, 0],
    gyroWeight: 0.65,
  })

  // Layer 1 (Dashboard frame): tilted naturally toward the left with pointer + scroll 3D parallax
  const dashX = useTransform(springX, [-1, 1], [-16, 16])
  const dashPtrY = useTransform(springY, [-1, 1], [-10, 10])
  const dashScrollY = useTransform(scrollYProgress, [0, 1], [22, -22])
  const dashY = useTransform([dashPtrY, dashScrollY], ([p, s]: number[]) =>
    prefersReducedMotion ? 0 : p + s,
  )
  const dashRotateY = useTransform(springX, [-1, 1], [-13, -7])
  const dashRotateX = useTransform(springY, [-1, 1], [5.5, 1.5])

  // Layer 2 (4 staggered floating pills hugging the dashboard corners): asymmetric foreground velocities
  const pillAutoX = useTransform(springX, [-1, 1], [-22, 22])
  const pillAutoPtrY = useTransform(springY, [-1, 1], [-15, 15])
  const pillAutoScrollY = useTransform(scrollYProgress, [0, 1], [26, -26])
  const pillAutoY = useTransform([pillAutoPtrY, pillAutoScrollY], ([p, s]: number[]) =>
    prefersReducedMotion ? 0 : p + s,
  )

  const pillCaptionsX = useTransform(springX, [-1, 1], [-28, 28])
  const pillCaptionsPtrY = useTransform(springY, [-1, 1], [-18, 18])
  const pillCaptionsScrollY = useTransform(scrollYProgress, [0, 1], [32, -32])
  const pillCaptionsY = useTransform(
    [pillCaptionsPtrY, pillCaptionsScrollY],
    ([p, s]: number[]) => (prefersReducedMotion ? 0 : p + s),
  )

  const pillEditX = useTransform(springX, [-1, 1], [-32, 32])
  const pillEditPtrY = useTransform(springY, [-1, 1], [-19, 19])
  const pillEditScrollY = useTransform(scrollYProgress, [0, 1], [36, -36])
  const pillEditY = useTransform([pillEditPtrY, pillEditScrollY], ([p, s]: number[]) =>
    prefersReducedMotion ? 0 : p + s,
  )

  const pillExportX = useTransform(springX, [-1, 1], [-38, 38])
  const pillExportPtrY = useTransform(springY, [-1, 1], [-22, 22])
  const pillExportScrollY = useTransform(scrollYProgress, [0, 1], [40, -40])
  const pillExportY = useTransform([pillExportPtrY, pillExportScrollY], ([p, s]: number[]) =>
    prefersReducedMotion ? 0 : p + s,
  )

  function handlePointerMove(e: React.PointerEvent<HTMLElement>) {
    if (prefersReducedMotion || e.pointerType !== 'mouse') return
    const rect = sectionRef.current?.getBoundingClientRect()
    if (!rect || !rect.width || !rect.height) return
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1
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
        transition: { duration: 0.52, ease: [0.22, 1, 0.36, 1] as const },
      }

  return (
    <section
      ref={sectionRef}
      id="cosmic-cutz"
      className="cosmic-cutz-section"
      aria-labelledby="cosmic-cutz-heading"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div className="section-container cc-layout">
        {/* Left Column: Intro, What I Do-styled equal tiles, and GitHub Explore link */}
        <motion.div className="cc-copy-col" {...revealProps}>
          <div className="cc-badge-pill">
            <span className="cc-badge-icon" aria-hidden="true">
              <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2.5" y="4.5" width="10.5" height="11" rx="2.2" />
                <path d="m13 8.5 4.5-2.5v8L13 11.5v-3Z" />
              </svg>
            </span>
            <span>Creative technology project</span>
          </div>

          <TextRepel
            id="cosmic-cutz-heading"
            className="cc-headline"
            text="Cosmic Cutz."
            highlightWord="Cutz"
            stiffness={260}
            damping={22}
            mass={0.45}
            strength={15}
            demo={false}
          />

          <p className="cc-lead">
            A local-first AI video editing studio for creators with smart clipping, offline
            captions, and a streamlined create-clip-edit-share workflow.
          </p>

          <ul className="cc-whatido-grid" aria-label="Cosmic Cutz capabilities">
            {COSMIC_FEATURES.map((feat) => (
              <li key={feat.id} className={`what-i-do-card what-i-do-card--${feat.accent}`}>
                <span className="what-i-do-card-badge" aria-hidden="true">
                  <FeatureBadgeIcon id={feat.id} />
                </span>
                <span className="what-i-do-card-divider" aria-hidden="true" />
                <span className="what-i-do-card-title">{feat.title}</span>
              </li>
            ))}
          </ul>

          <div className="cc-actions-row">
            <MohairButton
              label="Explore Project"
              icon="github"
              variant="primary"
              href={COSMIC_CUTZ_GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="cc-explore-mohair"
              furColor="#3B78F2"
              tipColor="#DCEBFF"
              shadow={22}
              glow={14}
              ambient={0.48}
            />
          </div>
        </motion.div>

        {/* Right Stage: Left-tilted 3D dashboard + staggered random floating UI buttons */}
        <motion.div ref={stageRef} className="cc-stage" {...revealProps}>
          <motion.div
            className="cc-dashboard-tilt"
            style={
              prefersReducedMotion
                ? { transform: 'rotateY(-10deg) rotateX(3.5deg) rotateZ(-1.4deg)' }
                : {
                    x: dashX,
                    y: dashY,
                    rotateY: dashRotateY,
                    rotateX: dashRotateX,
                    rotateZ: -1.4,
                  }
            }
          >
            <div className="cc-dashboard-frame">
              <img
                src={`${CC_ASSETS}cosmic-dashboard.webp`}
                alt="Cosmic Cutz 2.0 AI video editing studio dashboard"
                className="cc-dashboard-img"
                width={1376}
                height={768}
                loading="lazy"
                decoding="async"
              />
            </div>
          </motion.div>

          {/* Staggered Floating Pill 1: Upper-Left tilted Auto-Clip hugging dashboard */}
          <motion.div
            className="cc-float-pill cc-float-pill--autoclip"
            aria-hidden="true"
            style={prefersReducedMotion ? undefined : { x: pillAutoX, y: pillAutoY }}
          >
            <div className="cc-float-pill-inner">
              <span className="cc-float-badge cc-float-badge--violet">
                <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="6" cy="6.2" r="2.1" />
                  <circle cx="6" cy="13.8" r="2.1" />
                  <path d="m16 5.5-8.4 6.6M8 8.3 16 14.5" />
                </svg>
              </span>
              <span className="cc-float-label">Auto-Clip</span>
            </div>
          </motion.div>

          {/* Staggered Floating Pill 2: Upper-Right tilted Captions hugging monitor */}
          <motion.div
            className="cc-float-pill cc-float-pill--captions"
            aria-hidden="true"
            style={prefersReducedMotion ? undefined : { x: pillCaptionsX, y: pillCaptionsY }}
          >
            <div className="cc-float-pill-inner">
              <span className="cc-float-badge cc-float-badge--cobalt">
                <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2.8" y="4.2" width="14.4" height="11.6" rx="2.6" />
                  <path d="M6.2 9.4h4.4M12.2 9.4h1.8M6.2 12.6h2.4M10.2 12.6h3.8" />
                </svg>
              </span>
              <span className="cc-float-label">Captions</span>
            </div>
          </motion.div>

          {/* Staggered Floating Pill 3: Lower-Right tilted Edit Clip hugging frame */}
          <motion.div
            className="cc-float-pill cc-float-pill--editclip"
            aria-hidden="true"
            style={prefersReducedMotion ? undefined : { x: pillEditX, y: pillEditY }}
          >
            <div className="cc-float-pill-inner">
              <span className="cc-float-badge cc-float-badge--emerald">
                <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4.5" width="14" height="11" rx="2.4" />
                  <path d="M7.5 4.5v11M12.5 4.5v11M3 10h14" />
                </svg>
              </span>
              <span className="cc-float-label">Edit Clip</span>
            </div>
          </motion.div>

          {/* Staggered Floating Pill 4: Bottom-Left tilted Export hugging timeline */}
          <motion.div
            className="cc-float-pill cc-float-pill--export"
            aria-hidden="true"
            style={prefersReducedMotion ? undefined : { x: pillExportX, y: pillExportY }}
          >
            <div className="cc-float-pill-inner">
              <span className="cc-float-badge cc-float-badge--amber">
                <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M10 13V4.5M6.8 7.5 10 4.3l3.2 3.2" />
                  <path d="M4.2 13v1.8a1.4 1.4 0 0 0 1.4 1.4h8.8a1.4 1.4 0 0 0 1.4-1.4V13" />
                </svg>
              </span>
              <span className="cc-float-label">Export</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
