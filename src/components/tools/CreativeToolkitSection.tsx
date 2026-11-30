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
  description: string
  accent: 'ae' | 'pr' | 'capcut' | 'ai' | 'figma' | 'canva' | 'topaz' | 'blender'
}

const TOOLKIT_ITEMS: ToolItem[] = [
  {
    id: 'ae',
    name: 'After Effects',
    icon: `${TOOLS_ASSETS}ae.webp`,
    description: 'Motion graphics, VFX & compositing.',
    accent: 'ae',
  },
  {
    id: 'pr',
    name: 'Premiere Pro',
    icon: `${TOOLS_ASSETS}pr.webp`,
    description: 'Editorial cutting, pacing & finishing.',
    accent: 'pr',
  },
  {
    id: 'capcut',
    name: 'CapCut',
    icon: `${TOOLS_ASSETS}capcut.webp`,
    description: 'Fast short-form reels & social cuts.',
    accent: 'capcut',
  },
  {
    id: 'ai',
    name: 'Illustrator',
    icon: `${TOOLS_ASSETS}ai.webp`,
    description: 'Vector marks & scalable graphics.',
    accent: 'ai',
  },
  {
    id: 'figma',
    name: 'Figma',
    icon: `${TOOLS_ASSETS}figma.webp`,
    description: 'Interface systems & motion boards.',
    accent: 'figma',
  },
  {
    id: 'canva',
    name: 'Canva',
    icon: `${TOOLS_ASSETS}canva.webp`,
    description: 'Polished decks, thumbs & social art.',
    accent: 'canva',
  },
  {
    id: 'topaz',
    name: 'Topaz Video AI',
    icon: `${TOOLS_ASSETS}topaz.webp`,
    description: 'AI upscaling & clean restoration.',
    accent: 'topaz',
  },
  {
    id: 'blender',
    name: 'Blender',
    icon: `${TOOLS_ASSETS}blender.webp`,
    description: '3D worlds, lighting & camera moves.',
    accent: 'blender',
  },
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

  // Depth Layer 0: Back cumulus clouds
  const cloudBackX = useTransform(springX, [-1, 1], [-8, 8])
  const cloudBackPtrY = useTransform(springY, [-1, 1], [-5, 5])
  const cloudBackScrollY = useTransform(scrollYProgress, [0, 1], [10, -10])
  const cloudBackY = useTransform([cloudBackPtrY, cloudBackScrollY], ([p, s]: number[]) =>
    prefersReducedMotion ? 0 : p + s,
  )

  // Depth Layer 1: Nano Banana orbital energy halo
  const haloX = useTransform(springX, [-1, 1], [-12, 12])
  const haloPtrY = useTransform(springY, [-1, 1], [-8, 8])
  const haloScrollY = useTransform(scrollYProgress, [0, 1], [14, -14])
  const haloY = useTransform([haloPtrY, haloScrollY], ([p, s]: number[]) =>
    prefersReducedMotion ? 0 : p + s,
  )

  // Depth Layer 2: Floating grassy island platform behind/under astronaut
  const islandX = useTransform(springX, [-1, 1], [-18, 18])
  const islandPtrY = useTransform(springY, [-1, 1], [-10, 10])
  const islandScrollY = useTransform(scrollYProgress, [0, 1], [18, -18])
  const islandY = useTransform([islandPtrY, islandScrollY], ([p, s]: number[]) =>
    prefersReducedMotion ? 0 : p + s,
  )

  // Depth Layer 3: Animated Toolkit Astronaut GIF inside orbit
  const astroX = useTransform(springX, [-1, 1], [-22, 22])
  const astroPtrY = useTransform(springY, [-1, 1], [-12, 12])
  const astroScrollY = useTransform(scrollYProgress, [0, 1], [22, -22])
  const astroY = useTransform([astroPtrY, astroScrollY], ([p, s]: number[]) =>
    prefersReducedMotion ? 0 : p + s,
  )

  // Depth Layer 4: Foreground framing parallax cloud puffs
  const cloudFrontLeftX = useTransform(springX, [-1, 1], [-30, 30])
  const cloudFrontRightX = useTransform(springX, [-1, 1], [-36, 36])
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
          {/* Left Column: Revolving Glowing Software Wheel + Astronaut GIF + Island + Cloud Parallax */}
          <motion.div ref={stageRef} className="toolkit-diorama" {...revealProps}>
            {/* Layer 0: Soft back cloud bank */}
            <motion.div
              className="toolkit-cloud toolkit-cloud--back"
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

            {/* Layer 1: Nano Banana luminescent orbital ring mist */}
            <motion.div
              className="toolkit-halo-wrap"
              aria-hidden="true"
              style={prefersReducedMotion ? undefined : { x: haloX, y: haloY }}
            >
              <img
                src={`${TOOLS_ASSETS}toolkit-halo.webp`}
                alt=""
                className="toolkit-halo-img"
                loading="lazy"
                decoding="async"
              />
            </motion.div>

            {/* Layer 2: Floating grassy parallax island */}
            <motion.div
              className="toolkit-island-wrap"
              aria-hidden="true"
              style={prefersReducedMotion ? undefined : { x: islandX, y: islandY }}
            >
              <img
                src={`${TOOLS_ASSETS}toolkit-island.webp`}
                alt=""
                className="toolkit-island-img"
                width={1024}
                height={524}
                loading="lazy"
                decoding="async"
              />
            </motion.div>

            {/* Layer 3: Animated Toolkit Astronaut GIF */}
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

            {/* Layer 4: Interactive 3D Revolving AppIconPaddleWheel arching above with ambient glow */}
            <div className="toolkit-wheel-slot">
              <div className="toolkit-wheel-aura" aria-hidden="true" />
              <AppIconPaddleWheel
                images={WHEEL_ICONS}
                imageFit="cover"
                background="transparent"
                speed={95}
                size={108}
                ringRadius={84}
                count={8}
                cornerRadius={21}
                hover={100}
                dragSensitivity={50}
                glow={56}
                advanced={{
                  tilt: 14,
                  eyeLevel: 2,
                  rimColor: '#C4D4F0',
                  highlight: 22,
                  depthShade: 6,
                  fadeSpan: 18,
                  plateColor: '#1E2538',
                }}
              />
            </div>

            {/* Layer 5: Foreground flanking parallax clouds (pointer-events: none) */}
            <motion.div
              className="toolkit-cloud toolkit-cloud--front-left"
              aria-hidden="true"
              style={prefersReducedMotion ? undefined : { x: cloudFrontLeftX, y: cloudFrontY }}
            >
              <img
                src={`${BASE_ASSETS}clouds/cloud-02.webp`}
                alt=""
                className="toolkit-cloud-img toolkit-cloud-img--front"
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
                className="toolkit-cloud-img toolkit-cloud-img--front"
                loading="lazy"
                decoding="async"
              />
            </motion.div>
          </motion.div>

          {/* Right Column: Editorial Heading + 8-Tool Inspiration Card Grid */}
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

            <ul className="toolkit-cards-grid" aria-label="Creative software stack">
              {TOOLKIT_ITEMS.map((tool) => (
                <li
                  key={tool.id}
                  className={`toolkit-card toolkit-card--${tool.accent}`}
                >
                  <div className="toolkit-card-head">
                    <span className="toolkit-card-icon-wrap" aria-hidden="true">
                      <img
                        src={tool.icon}
                        alt=""
                        className="toolkit-card-icon"
                        width={64}
                        height={64}
                        loading="lazy"
                        decoding="async"
                      />
                    </span>
                    <span className="toolkit-card-name">{tool.name}</span>
                  </div>
                  <p className="toolkit-card-desc">{tool.description}</p>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
