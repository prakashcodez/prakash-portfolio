import React, { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react'
import { CloseIcon } from '../shared/Icons'
import { useIsFinePointer, useMobileParallax } from '../../lib/useMobileParallax'
import { TextRepel } from '../about/TextRepel'
import { AppIconPaddleWheel, type PaddleWheelImageInput } from './AppIconPaddleWheel'

const BASE_ASSETS = `${import.meta.env.BASE_URL}assets/`
const TOOLS_ASSETS = `${BASE_ASSETS}tools/`

interface ToolItem {
  id: string
  name: string
  role: string
  icon: string
  summary: string
  highlights: string[]
  accent:
    | 'indigo'
    | 'violet'
    | 'blue'
    | 'amber'
    | 'rose'
    | 'cyan'
    | 'periwinkle'
    | 'peach'
}

const TOOLKIT_ITEMS: ToolItem[] = [
  {
    id: 'ae',
    name: 'After Effects',
    role: 'Motion & VFX',
    icon: `${TOOLS_ASSETS}ae.webp`,
    summary:
      'Industry-standard compositing and motion design studio used for kinetic typography, 2.5D UI reveals, camera tracking, and high-retention visual hooks.',
    highlights: ['Keyframe Motion', 'Compositing & VFX', 'Kinetic Type'],
    accent: 'indigo',
  },
  {
    id: 'pr',
    name: 'Premiere Pro',
    role: 'Editorial & Pacing',
    icon: `${TOOLS_ASSETS}pr.webp`,
    summary:
      'Timeline backbone for narrative cutting, rhythm-driven pacing, multi-cam assembly, loudness balancing, and cohesive story arcs.',
    highlights: ['Narrative Cuts', 'Rhythm & Pacing', 'Color Finishing'],
    accent: 'violet',
  },
  {
    id: 'capcut',
    name: 'CapCut',
    role: 'Short-Form Velocity',
    icon: `${TOOLS_ASSETS}capcut.webp`,
    summary:
      'Rapid social-first editing environment for punchy reels, stylized captions, beat-synced transitions, and fast mobile turnaround.',
    highlights: ['Reels & Shorts', 'Beat-Sync Cuts', 'Fast Delivery'],
    accent: 'blue',
  },
  {
    id: 'ai',
    name: 'Illustrator',
    role: 'Vector Art & Marks',
    icon: `${TOOLS_ASSETS}ai.webp`,
    summary:
      'Precision vector crafting tool for clean shapes, layered icons, custom title graphics, and scalable vector assets prepared for animation.',
    highlights: ['Layered Vectors', 'Title Shapes', 'Icon Crafting'],
    accent: 'amber',
  },
  {
    id: 'figma',
    name: 'Figma',
    role: 'UI & Style Frames',
    icon: `${TOOLS_ASSETS}figma.webp`,
    summary:
      'Collaborative design system and frameboard workspace for prototyping HUD interfaces, motion layouts, and clean portfolio components.',
    highlights: ['Style Frames', 'UI Systems', 'Prototyping'],
    accent: 'rose',
  },
  {
    id: 'canva',
    name: 'Canva',
    role: 'Social & Thumbnails',
    icon: `${TOOLS_ASSETS}canva.webp`,
    summary:
      'Fast visual composition tool for cover thumbnails, clean social carousels, creator pitch decks, and day-to-day graphic assets.',
    highlights: ['Thumbnails', 'Pitch Decks', 'Social Layouts'],
    accent: 'cyan',
  },
  {
    id: 'topaz',
    name: 'Topaz Video AI',
    role: 'AI Upscale & Restore',
    icon: `${TOOLS_ASSETS}topaz.webp`,
    summary:
      'Neural video enhancement studio for crisp 4K upscaling, frame-rate interpolation, de-noising low-light clips, and restoring detail.',
    highlights: ['4K Upscaling', 'Frame Interpolation', 'De-Noise'],
    accent: 'periwinkle',
  },
  {
    id: 'blender',
    name: 'Blender',
    role: '3D Worlds & Renders',
    icon: `${TOOLS_ASSETS}blender.webp`,
    summary:
      'Open 3D creation suite used for camera flight paths, atmospheric lighting, stylized floating dioramas, and glossy shader passes.',
    highlights: ['3D Scenes', 'Lighting & Shaders', 'Camera Flythroughs'],
    accent: 'peach',
  },
]

const WHEEL_ICONS: PaddleWheelImageInput[] = TOOLKIT_ITEMS.map((t) => ({
  image: t.icon,
  offsetY: 0,
}))

export function CreativeToolkitSection() {
  const prefersReducedMotion = Boolean(useReducedMotion())
  const isFinePointer = useIsFinePointer()
  const sectionRef = useRef<HTMLElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const [selectedTool, setSelectedTool] = useState<ToolItem | null>(null)

  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const springX = useSpring(rawX, { stiffness: 105, damping: 22, mass: 0.55 })
  const springY = useSpring(rawY, { stiffness: 105, damping: 22, mass: 0.55 })

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start end', 'end start'],
  })

  useMobileParallax({
    targetRef: stageRef,
    rawX,
    rawY,
    enabled: !isFinePointer && !prefersReducedMotion,
    scrollRangeX: [-0.44, 0.44],
    scrollRangeY: [0, 0],
    gyroWeight: 0.68,
  })

  // Parallax Plane 0: Distant sky clouds behind everything (pointer + scroll depth & drift)
  const cloudBackPtrX = useTransform(springX, [-1, 1], [-8, 8])
  const cloudBackScrollX = useTransform(scrollYProgress, [0, 1], [6, -6])
  const cloudBackX = useTransform([cloudBackPtrX, cloudBackScrollX], ([p, s]: number[]) =>
    prefersReducedMotion ? 0 : p + s,
  )
  const cloudBackPtrY = useTransform(springY, [-1, 1], [-5, 5])
  const cloudBackScrollY = useTransform(scrollYProgress, [0, 1], [14, -14])
  const cloudBackY = useTransform([cloudBackPtrY, cloudBackScrollY], ([p, s]: number[]) =>
    prefersReducedMotion ? 0 : p + s,
  )

  // Parallax Plane 1: Mid-depth drifting clouds & orbital halo ring
  const cloudMidPtrX = useTransform(springX, [-1, 1], [-15, 15])
  const cloudMidScrollX = useTransform(scrollYProgress, [0, 1], [-8, 8])
  const cloudMidX = useTransform([cloudMidPtrX, cloudMidScrollX], ([p, s]: number[]) =>
    prefersReducedMotion ? 0 : p + s,
  )
  const cloudMidRightPtrX = useTransform(springX, [-1, 1], [-17, 17])
  const cloudMidRightScrollX = useTransform(scrollYProgress, [0, 1], [8, -8])
  const cloudMidRightX = useTransform(
    [cloudMidRightPtrX, cloudMidRightScrollX],
    ([p, s]: number[]) => (prefersReducedMotion ? 0 : p + s),
  )
  const cloudMidPtrY = useTransform(springY, [-1, 1], [-9, 9])
  const cloudMidScrollY = useTransform(scrollYProgress, [0, 1], [22, -22])
  const cloudMidY = useTransform([cloudMidPtrY, cloudMidScrollY], ([p, s]: number[]) =>
    prefersReducedMotion ? 0 : p + s,
  )

  // Parallax Plane 2: Enlarged animated Astronaut GIF (feet & floating rock fully clear)
  const astroX = useTransform(springX, [-1, 1], [-22, 22])
  const astroPtrY = useTransform(springY, [-1, 1], [-12, 12])
  const astroScrollY = useTransform(scrollYProgress, [0, 1], [26, -26])
  const astroY = useTransform([astroPtrY, astroScrollY], ([p, s]: number[]) =>
    prefersReducedMotion ? 0 : p + s,
  )

  // Parallax Plane 3 & 4: Dense opaque foreground flanking & below-rock parallax clouds
  const cloudFrontLeftPtrX = useTransform(springX, [-1, 1], [-28, 28])
  const cloudFrontLeftScrollX = useTransform(scrollYProgress, [0, 1], [-11, 11])
  const cloudFrontLeftX = useTransform(
    [cloudFrontLeftPtrX, cloudFrontLeftScrollX],
    ([p, s]: number[]) => (prefersReducedMotion ? 0 : p + s),
  )

  const cloudFrontRightPtrX = useTransform(springX, [-1, 1], [-32, 32])
  const cloudFrontRightScrollX = useTransform(scrollYProgress, [0, 1], [11, -11])
  const cloudFrontRightX = useTransform(
    [cloudFrontRightPtrX, cloudFrontRightScrollX],
    ([p, s]: number[]) => (prefersReducedMotion ? 0 : p + s),
  )

  const cloudBelowBankPtrX = useTransform(springX, [-1, 1], [-36, 36])
  const cloudBelowBankScrollX = useTransform(scrollYProgress, [0, 1], [-12, 12])
  const cloudBelowBankX = useTransform(
    [cloudBelowBankPtrX, cloudBelowBankScrollX],
    ([p, s]: number[]) => (prefersReducedMotion ? 0 : p + s),
  )

  const cloudBelowCumulusPtrX = useTransform(springX, [-1, 1], [-42, 42])
  const cloudBelowCumulusScrollX = useTransform(scrollYProgress, [0, 1], [14, -14])
  const cloudBelowCumulusX = useTransform(
    [cloudBelowCumulusPtrX, cloudBelowCumulusScrollX],
    ([p, s]: number[]) => (prefersReducedMotion ? 0 : p + s),
  )

  const cloudBelowRibbonPtrX = useTransform(springX, [-1, 1], [-50, 50])
  const cloudBelowRibbonScrollX = useTransform(scrollYProgress, [0, 1], [-15, 15])
  const cloudBelowRibbonX = useTransform(
    [cloudBelowRibbonPtrX, cloudBelowRibbonScrollX],
    ([p, s]: number[]) => (prefersReducedMotion ? 0 : p + s),
  )

  const cloudFrontPtrY = useTransform(springY, [-1, 1], [-15, 15])
  const cloudFrontScrollY = useTransform(scrollYProgress, [0, 1], [38, -38])
  const cloudFrontY = useTransform([cloudFrontPtrY, cloudFrontScrollY], ([p, s]: number[]) =>
    prefersReducedMotion ? 0 : p + s,
  )
  const cloudBelowPtrY = useTransform(springY, [-1, 1], [-20, 20])
  const cloudBelowScrollY = useTransform(scrollYProgress, [0, 1], [48, -48])
  const cloudBelowY = useTransform([cloudBelowPtrY, cloudBelowScrollY], ([p, s]: number[]) =>
    prefersReducedMotion ? 0 : p + s,
  )

  useEffect(() => {
    if (!selectedTool) return

    const htmlEl = document.documentElement
    const bodyEl = document.body
    const prevHtmlOverflow = htmlEl.style.overflow
    const prevBodyOverflow = bodyEl.style.overflow
    const prevBodyPaddingRight = bodyEl.style.paddingRight
    const scrollbarWidth = window.innerWidth - htmlEl.clientWidth
    const openedScrollY = window.scrollY

    htmlEl.style.overflow = 'hidden'
    bodyEl.style.overflow = 'hidden'
    if (scrollbarWidth > 0) {
      bodyEl.style.paddingRight = `${scrollbarWidth}px`
    }

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedTool(null)
    }
    const handleScroll = () => {
      if (Math.abs(window.scrollY - openedScrollY) > 24) {
        setSelectedTool(null)
      }
    }

    window.addEventListener('keydown', handleKey)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => {
      htmlEl.style.overflow = prevHtmlOverflow
      bodyEl.style.overflow = prevBodyOverflow
      bodyEl.style.paddingRight = prevBodyPaddingRight
      window.removeEventListener('keydown', handleKey)
      window.removeEventListener('scroll', handleScroll)
    }
  }, [selectedTool])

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
      id="toolkit"
      className="toolkit-section"
      aria-labelledby="toolkit-heading"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div className="section-container toolkit-container">
        <div className="toolkit-layout">
          {/* Left Column: Larger Astronaut GIF + Layered Parallax Clouds + Subtle Glowing Wheel */}
          <motion.div ref={stageRef} className="toolkit-diorama" {...revealProps}>
            {/* Plane 0: Distant cumulus clouds behind everything */}
            <motion.div
              className="toolkit-cloud toolkit-cloud--back-upper"
              aria-hidden="true"
              style={prefersReducedMotion ? undefined : { x: cloudBackX, y: cloudBackY }}
            >
              <img
                src={`${BASE_ASSETS}clouds/cloud-03.webp`}
                alt=""
                className="toolkit-cloud-img"
                loading="lazy"
                decoding="async"
              />
            </motion.div>

            <motion.div
              className="toolkit-cloud toolkit-cloud--back-horizon"
              aria-hidden="true"
              style={prefersReducedMotion ? undefined : { x: cloudBackX, y: cloudBackY }}
            >
              <img
                src={`${BASE_ASSETS}clouds/cloud-06.webp`}
                alt=""
                className="toolkit-cloud-img"
                loading="lazy"
                decoding="async"
              />
            </motion.div>

            <motion.div
              className="toolkit-cloud toolkit-cloud--back-base"
              aria-hidden="true"
              style={prefersReducedMotion ? undefined : { x: cloudBackX, y: cloudBackY }}
            >
              <img
                src={`${BASE_ASSETS}clouds/bank-a.webp`}
                alt=""
                className="toolkit-cloud-img"
                loading="lazy"
                decoding="async"
              />
            </motion.div>

            {/* Plane 1: Mid-depth drifting clouds & feathered Nano Banana orbital vortex */}
            <motion.div
              className="toolkit-cloud toolkit-cloud--mid-left"
              aria-hidden="true"
              style={prefersReducedMotion ? undefined : { x: cloudMidX, y: cloudMidY }}
            >
              <img
                src={`${BASE_ASSETS}clouds/bank-a.webp`}
                alt=""
                className="toolkit-cloud-img"
                loading="lazy"
                decoding="async"
              />
            </motion.div>

            <motion.div
              className="toolkit-cloud toolkit-cloud--mid-right"
              aria-hidden="true"
              style={prefersReducedMotion ? undefined : { x: cloudMidRightX, y: cloudMidY }}
            >
              <img
                src={`${BASE_ASSETS}clouds/cloud-05.webp`}
                alt=""
                className="toolkit-cloud-img"
                loading="lazy"
                decoding="async"
              />
            </motion.div>

            <motion.div
              className="toolkit-halo-wrap"
              aria-hidden="true"
              style={prefersReducedMotion ? undefined : { x: cloudMidX, y: cloudMidY }}
            >
              <img
                src={`${TOOLS_ASSETS}toolkit-halo.webp`}
                alt=""
                className="toolkit-halo-img"
                loading="lazy"
                decoding="async"
              />
            </motion.div>

            {/* Plane 2: Enlarged Animated Astronaut GIF — feet & floating crystal rock fully visible */}
            <motion.div
              className="toolkit-astro-wrap"
              aria-hidden="true"
              style={prefersReducedMotion ? undefined : { x: astroX, y: astroY }}
            >
              <img
                src={`${BASE_ASSETS}astronaut/${
                  prefersReducedMotion
                    ? 'astronaut-toolkit-static.webp'
                    : 'astronaut-toolkit.gif'
                }`}
                alt=""
                className="toolkit-astro-img"
                width={313}
                height={313}
                loading="lazy"
                decoding="async"
              />
            </motion.div>

            {/* Plane 3: Compact Revolving 3D AppIconPaddleWheel with subtle unclipped ambient glow */}
            <div className="toolkit-wheel-slot">
              <div className="toolkit-wheel-aura" aria-hidden="true" />
              <AppIconPaddleWheel
                images={WHEEL_ICONS}
                imageFit="cover"
                background="transparent"
                speed={95}
                size={76}
                ringRadius={82}
                count={8}
                cornerRadius={19}
                hover={100}
                dragSensitivity={50}
                glow={34}
                advanced={{
                  tilt: 14,
                  eyeLevel: 6,
                  rimColor: '#C4D8F8',
                  highlight: 16,
                  depthShade: 5,
                  fadeSpan: 18,
                  plateColor: '#1E2538',
                }}
              />
            </div>

            {/* Plane 4: Smaller opaque foreground clouds tucked strictly at bottom outer flanks */}
            <motion.div
              className="toolkit-cloud toolkit-cloud--front-left"
              aria-hidden="true"
              style={prefersReducedMotion ? undefined : { x: cloudFrontLeftX, y: cloudFrontY }}
            >
              <img
                src={`${BASE_ASSETS}clouds/cloud-02.webp`}
                alt=""
                className="toolkit-cloud-img"
                loading="lazy"
                decoding="async"
              />
            </motion.div>

            <motion.div
              className="toolkit-cloud toolkit-cloud--front-right"
              aria-hidden="true"
              style={prefersReducedMotion ? undefined : { x: cloudFrontRightX, y: cloudFrontY }}
            >
              <img
                src={`${BASE_ASSETS}clouds/cloud-01.webp`}
                alt=""
                className="toolkit-cloud-img"
                loading="lazy"
                decoding="async"
              />
            </motion.div>

            {/* Foreground floor bank filling the lower-left trough beneath the crystal rock */}
            <motion.div
              className="toolkit-cloud toolkit-cloud--below-bank"
              aria-hidden="true"
              style={prefersReducedMotion ? undefined : { x: cloudBelowBankX, y: cloudFrontY }}
            >
              <img
                src={`${BASE_ASSETS}clouds/bank-b.webp`}
                alt=""
                className="toolkit-cloud-img"
                loading="lazy"
                decoding="async"
              />
            </motion.div>

            {/* Foreground low-profile uploaded clouds gliding right before & below the rock base */}
            <motion.div
              className="toolkit-cloud toolkit-cloud--below-cumulus"
              aria-hidden="true"
              style={prefersReducedMotion ? undefined : { x: cloudBelowCumulusX, y: cloudBelowY }}
            >
              <img
                src={`${BASE_ASSETS}clouds/cloud-cumulus.webp`}
                alt=""
                className="toolkit-cloud-img"
                width={720}
                height={315}
                loading="lazy"
                decoding="async"
              />
            </motion.div>

            <motion.div
              className="toolkit-cloud toolkit-cloud--below-ribbon"
              aria-hidden="true"
              style={prefersReducedMotion ? undefined : { x: cloudBelowRibbonX, y: cloudBelowY }}
            >
              <img
                src={`${BASE_ASSETS}clouds/cloud-ribbon.webp`}
                alt=""
                className="toolkit-cloud-img"
                width={720}
                height={261}
                loading="lazy"
                decoding="async"
              />
            </motion.div>
          </motion.div>

          {/* Right Column: Header + Bare-Logo Clickable Software Tiles */}
          <motion.div className="toolkit-copy-col" {...revealProps}>
            <div className="toolkit-header-row">
              <div>
                <p className="studio-kicker">Toolkit</p>
                <TextRepel
                  id="toolkit-heading"
                  className="toolkit-headline"
                  text="My Creative Toolkit."
                  highlightWord="Toolkit"
                  stiffness={260}
                  damping={22}
                  mass={0.45}
                  strength={15}
                  demo={false}
                />
              </div>
              <span className="toolkit-drag-hint">Click any app for details</span>
            </div>

            <p className="toolkit-subtitle">
              The creative tools I use for editing, motion graphics, design, and visual
              creation — from idea to polished final output.
            </p>

            <ul className="toolkit-whatido-grid" aria-label="Creative software stack">
              {TOOLKIT_ITEMS.map((tool) => {
                const isSelected = selectedTool?.id === tool.id
                return (
                  <li key={tool.id}>
                    <button
                      type="button"
                      className={`what-i-do-card what-i-do-card--${tool.accent} toolkit-tile-btn${
                        isSelected ? ' is-active' : ''
                      }`}
                      onClick={() => setSelectedTool(tool)}
                      aria-expanded={isSelected}
                      aria-label={`${tool.name} — view software summary`}
                    >
                      <img
                        src={tool.icon}
                        alt=""
                        className="toolkit-bare-icon"
                        width={48}
                        height={48}
                        loading="lazy"
                        decoding="async"
                      />
                      <span className="what-i-do-card-divider" aria-hidden="true" />
                      <span className="what-i-do-card-title">{tool.name}</span>
                      <span className="toolkit-card-chevron" aria-hidden="true">
                        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M6 4.2 9.8 8 6 11.8" />
                        </svg>
                      </span>
                    </button>
                  </li>
                )
              })}
            </ul>
          </motion.div>
        </div>
      </div>

      {/* Software Summary Modal / Popover Window (portaled above nav & lower sections) */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {selectedTool && (
              <motion.div
                className="toolkit-summary-backdrop"
                role="presentation"
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
                transition={{ duration: 0.18 }}
                onClick={() => setSelectedTool(null)}
              >
                <motion.div
                  className={`toolkit-summary-window toolkit-summary-window--${selectedTool.accent}`}
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="toolkit-summary-title"
                  initial={
                    prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.94, y: 12 }
                  }
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: 8 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="toolkit-summary-head">
                    <div className="toolkit-summary-brand">
                      <img
                        src={selectedTool.icon}
                        alt=""
                        className="toolkit-summary-icon"
                        width={56}
                        height={56}
                      />
                      <div>
                        <span className="toolkit-summary-role">{selectedTool.role}</span>
                        <h3 id="toolkit-summary-title" className="toolkit-summary-title">
                          {selectedTool.name}
                        </h3>
                      </div>
                    </div>
                    <button
                      type="button"
                      className="toolkit-summary-close"
                      aria-label={`Close ${selectedTool.name} summary`}
                      onClick={() => setSelectedTool(null)}
                    >
                      <CloseIcon className="toolkit-summary-close-svg" />
                    </button>
                  </div>

                  <p className="toolkit-summary-body">{selectedTool.summary}</p>

                  <ul
                    className="toolkit-summary-tags"
                    aria-label={`${selectedTool.name} specialties`}
                  >
                    {selectedTool.highlights.map((tag) => (
                      <li key={tag} className="toolkit-summary-tag">
                        {tag}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </section>
  )
}
