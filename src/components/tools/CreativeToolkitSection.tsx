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
import { AppIconPaddleWheel, type PaddleWheelImageInput } from './AppIconPaddleWheel'

const BASE_ASSETS = `${import.meta.env.BASE_URL}assets/`
const TOOLS_ASSETS = `${BASE_ASSETS}tools/`

interface ToolItem {
  id: string
  name: string
  icon: string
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
  { id: 'ae', name: 'After Effects', icon: `${TOOLS_ASSETS}ae.webp`, accent: 'indigo' },
  { id: 'pr', name: 'Premiere Pro', icon: `${TOOLS_ASSETS}pr.webp`, accent: 'violet' },
  { id: 'capcut', name: 'CapCut', icon: `${TOOLS_ASSETS}capcut.webp`, accent: 'blue' },
  { id: 'ai', name: 'Illustrator', icon: `${TOOLS_ASSETS}ai.webp`, accent: 'amber' },
  { id: 'figma', name: 'Figma', icon: `${TOOLS_ASSETS}figma.webp`, accent: 'rose' },
  { id: 'canva', name: 'Canva', icon: `${TOOLS_ASSETS}canva.webp`, accent: 'cyan' },
  { id: 'topaz', name: 'Topaz Video AI', icon: `${TOOLS_ASSETS}topaz.webp`, accent: 'periwinkle' },
  { id: 'blender', name: 'Blender', icon: `${TOOLS_ASSETS}blender.webp`, accent: 'peach' },
]

const WHEEL_ICONS: PaddleWheelImageInput[] = TOOLKIT_ITEMS.map((t) => ({
  image: t.icon,
  offsetY: 0,
}))

export function CreativeToolkitSection() {
  const prefersReducedMotion = Boolean(useReducedMotion())
  const sectionRef = useRef<HTMLElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)

  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const springX = useSpring(rawX, { stiffness: 105, damping: 22, mass: 0.55 })
  const springY = useSpring(rawY, { stiffness: 105, damping: 22, mass: 0.55 })

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start end', 'end start'],
  })

  // Parallax Plane 0: Distant cumulus clouds behind everything
  const cloudBackX = useTransform(springX, [-1, 1], [-8, 8])
  const cloudBackPtrY = useTransform(springY, [-1, 1], [-5, 5])
  const cloudBackScrollY = useTransform(scrollYProgress, [0, 1], [10, -10])
  const cloudBackY = useTransform([cloudBackPtrY, cloudBackScrollY], ([p, s]: number[]) =>
    prefersReducedMotion ? 0 : p + s,
  )

  // Parallax Plane 1: Mid-depth drifting clouds & orbital halo ring
  const cloudMidX = useTransform(springX, [-1, 1], [-15, 15])
  const cloudMidPtrY = useTransform(springY, [-1, 1], [-9, 9])
  const cloudMidScrollY = useTransform(scrollYProgress, [0, 1], [16, -16])
  const cloudMidY = useTransform([cloudMidPtrY, cloudMidScrollY], ([p, s]: number[]) =>
    prefersReducedMotion ? 0 : p + s,
  )

  // Parallax Plane 2: Enlarged animated Astronaut GIF inside the clouds & vortex
  const astroX = useTransform(springX, [-1, 1], [-22, 22])
  const astroPtrY = useTransform(springY, [-1, 1], [-12, 12])
  const astroScrollY = useTransform(scrollYProgress, [0, 1], [22, -22])
  const astroY = useTransform([astroPtrY, astroScrollY], ([p, s]: number[]) =>
    prefersReducedMotion ? 0 : p + s,
  )

  // Parallax Plane 3: Plush multi-speed foreground clouds bracketing the scene
  const cloudFrontLeftX = useTransform(springX, [-1, 1], [-30, 30])
  const cloudFrontRightX = useTransform(springX, [-1, 1], [-36, 36])
  const cloudFrontFloorX = useTransform(springX, [-1, 1], [-42, 42])
  const cloudFrontPtrY = useTransform(springY, [-1, 1], [-16, 16])
  const cloudFrontScrollY = useTransform(scrollYProgress, [0, 1], [28, -28])
  const cloudFrontY = useTransform([cloudFrontPtrY, cloudFrontScrollY], ([p, s]: number[]) =>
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
      id="toolkit"
      className="toolkit-section"
      aria-labelledby="toolkit-heading"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div className="section-container toolkit-container">
        <div className="toolkit-layout">
          {/* Left Column: Larger Astronaut GIF + Layered Parallax Clouds + Halo + Glowing Smaller Wheel */}
          <motion.div ref={stageRef} className="toolkit-diorama" {...revealProps}>
            {/* Plane 0: Distant cumulus clouds behind left & upper-right */}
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

            {/* Plane 1: Mid-depth drifting cloud & Nano Banana glowing orbital vortex */}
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

            {/* Plane 2: Enlarged animated Magical Island Astronaut GIF (own island unobstructed) */}
            <motion.div
              className="toolkit-astro-wrap"
              aria-hidden="true"
              style={prefersReducedMotion ? undefined : { x: astroX, y: astroY }}
            >
              <img
                src={`${TOOLS_ASSETS}${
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

            {/* Plane 3: Smaller, Glowing Revolving 3D AppIconPaddleWheel arching above */}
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
                glow={85}
                advanced={{
                  tilt: 14,
                  eyeLevel: 4,
                  rimColor: '#C4D8F8',
                  highlight: 24,
                  depthShade: 5,
                  fadeSpan: 18,
                  plateColor: '#1E2538',
                }}
              />
            </div>

            {/* Plane 4: Rich foreground flanking & bottom parallax clouds (pointer-events: none) */}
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

            <motion.div
              className="toolkit-cloud toolkit-cloud--front-floor"
              aria-hidden="true"
              style={prefersReducedMotion ? undefined : { x: cloudFrontFloorX, y: cloudFrontY }}
            >
              <img
                src={`${BASE_ASSETS}clouds/bank-b.webp`}
                alt=""
                className="toolkit-cloud-img"
                loading="lazy"
                decoding="async"
              />
            </motion.div>
          </motion.div>

          {/* Right Column: Editorial Heading + What I Do / Cosmic Cutz Styled Software Tiles */}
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
              <span className="toolkit-drag-hint">Hover &amp; drag wheel</span>
            </div>

            <p className="toolkit-subtitle">
              The creative tools I use for editing, motion graphics, design, and visual
              creation — from idea to polished final output.
            </p>

            <ul className="toolkit-whatido-grid" aria-label="Creative software stack">
              {TOOLKIT_ITEMS.map((tool) => (
                <li
                  key={tool.id}
                  className={`what-i-do-card what-i-do-card--${tool.accent}`}
                >
                  <span className="what-i-do-card-badge" aria-hidden="true">
                    <img
                      src={tool.icon}
                      alt=""
                      className="toolkit-whatido-icon"
                      width={48}
                      height={48}
                      loading="lazy"
                      decoding="async"
                    />
                  </span>
                  <span className="what-i-do-card-divider" aria-hidden="true" />
                  <span className="what-i-do-card-title">{tool.name}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
