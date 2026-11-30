import React, { useEffect, useRef, useState } from 'react'
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react'
import { MarkerHighlight } from './MarkerHighlight'
import { TextRepel } from './TextRepel'
import { WhatIDoSection } from './WhatIDoSection'
import { SelectedWorkSection } from '../projects/SelectedWorkSection'
import { CosmicCutzSection } from '../cosmic-cutz/CosmicCutzSection'
import { AppIconPaddleWheel } from '../tools/AppIconPaddleWheel'
import { MoodSpire } from '../footer/MoodSpire'

const ASSETS = `${import.meta.env.BASE_URL}assets/`

const TOOLS = [
  { name: 'After Effects', role: 'Motion & Compositing' },
  { name: 'Premiere Pro', role: 'Editorial & Pacing' },
  { name: 'DaVinci Resolve', role: 'Color Grading' },
  { name: 'Blender', role: '3D & Lighting' },
  { name: 'Photoshop', role: 'Key Art' },
  { name: 'Audition', role: 'Sound Design' },
] as const

function PenHighlightIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M13.5 3.5l3 3-9 9-4 1 1-4 9-9z" />
      <path d="M11.5 5.5l3 3" />
    </svg>
  )
}

function LayersHighlightIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M10 3l7 4-7 4-7-4 7-4z" />
      <path d="M3 10.5l7 4 7-4" />
      <path d="M3 14l7 4 7-4" />
    </svg>
  )
}

export function About() {
  const flowRef = useRef<HTMLDivElement>(null)
  const apertureRef = useRef<HTMLDivElement>(null)
  const sceneStageRef = useRef<HTMLDivElement>(null)
  const isInsideRef = useRef(false)
  const lastClientRef = useRef<{ x: number; y: number } | null>(null)

  const prefersReducedMotion = useReducedMotion()
  const [isFinePointer, setIsFinePointer] = useState(false)
  const pointerInteractive = isFinePointer && !prefersReducedMotion

  // Subtle hover drafting lens over the light editorial studio background
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const revealMix = useMotionValue(0)
  const tileLockY = useMotionValue(0)

  const smoothX = useSpring(rawX, { stiffness: 260, damping: 32, mass: 0.35 })
  const smoothY = useSpring(rawY, { stiffness: 260, damping: 32, mass: 0.35 })
  const smoothMix = useSpring(revealMix, { stiffness: 180, damping: 28, mass: 0.5 })
  const maskRadius = useTransform(smoothMix, [0, 1], [38, 162])
  const maskImage = useMotionTemplate`radial-gradient(${maskRadius}px circle at ${smoothX}px ${smoothY}px, #000 0%, #000 42%, rgba(0, 0, 0, 0.56) 72%, transparent 100%)`

  // Left-side-only 4-layer room parallax (isolated from right-hand About copy)
  const sceneRawX = useMotionValue(0)
  const sceneRawY = useMotionValue(0)
  const sceneX = useSpring(sceneRawX, { stiffness: 130, damping: 22, mass: 0.45 })
  const sceneY = useSpring(sceneRawY, { stiffness: 130, damping: 22, mass: 0.45 })

  const bgX = useTransform(sceneX, [-1, 1], [-7, 7])
  const bgY = useTransform(sceneY, [-1, 1], [-4, 4])
  const midX = useTransform(sceneX, [-1, 1], [-14, 14])
  const midY = useTransform(sceneY, [-1, 1], [-7, 7])
  const charX = useTransform(sceneX, [-1, 1], [-19, 19])
  const charY = useTransform(sceneY, [-1, 1], [-9, 9])
  const fgX = useTransform(sceneX, [-1, 1], [-26, 26])
  const fgY = useTransform(sceneY, [-1, 1], [-10, 10])
  const vineX = useTransform(sceneX, [-1, 1], [-32, 32])
  const vineY = useTransform(sceneY, [-1, 1], [-12, 12])

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine) and (hover: hover)')
    const syncPointerMode = () => setIsFinePointer(mq.matches)
    syncPointerMode()
    mq.addEventListener('change', syncPointerMode)
    return () => mq.removeEventListener('change', syncPointerMode)
  }, [])

  useEffect(() => {
    if (!pointerInteractive) {
      isInsideRef.current = false
      revealMix.set(0)
      sceneRawX.set(0)
      sceneRawY.set(0)
      return
    }

    let raf = 0
    const syncScroll = () => {
      raf = 0
      const flow = flowRef.current
      const aperture = apertureRef.current
      if (!flow || !aperture) return

      const fRect = flow.getBoundingClientRect()
      const aRect = aperture.getBoundingClientRect()
      const delta = fRect.top - aRect.top
      // 320px = exact LCM of 40px dot grid & 320px multi-color icon tile
      const mod = delta % 320
      tileLockY.set(mod > 0 ? mod - 320 : mod)

      if (isInsideRef.current && lastClientRef.current) {
        const { x, y } = lastClientRef.current
        const inside =
          x >= fRect.left && x <= fRect.right && y >= fRect.top && y <= fRect.bottom
        if (inside) {
          rawX.set(x - aRect.left)
          rawY.set(y - aRect.top)
        } else {
          isInsideRef.current = false
          revealMix.set(0)
        }
      }
    }

    const scheduleSync = () => {
      if (!raf) raf = window.requestAnimationFrame(syncScroll)
    }

    syncScroll()
    window.addEventListener('scroll', scheduleSync, { passive: true })
    window.addEventListener('resize', scheduleSync, { passive: true })
    return () => {
      if (raf) window.cancelAnimationFrame(raf)
      window.removeEventListener('scroll', scheduleSync)
      window.removeEventListener('resize', scheduleSync)
    }
  }, [pointerInteractive, rawX, rawY, revealMix, tileLockY, sceneRawX, sceneRawY])

  function handleFlowPointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (!pointerInteractive) return
    const aperture = apertureRef.current
    if (!aperture) return

    const aRect = aperture.getBoundingClientRect()
    const nextX = e.clientX - aRect.left
    const nextY = e.clientY - aRect.top
    lastClientRef.current = { x: e.clientX, y: e.clientY }

    if (!isInsideRef.current) {
      isInsideRef.current = true
      rawX.jump(nextX)
      rawY.jump(nextY)
      smoothX.jump(nextX)
      smoothY.jump(nextY)
    } else {
      rawX.set(nextX)
      rawY.set(nextY)
    }
    revealMix.set(1)
  }

  function handleFlowPointerLeave() {
    isInsideRef.current = false
    revealMix.set(0)
  }

  function handleScenePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (!pointerInteractive) return
    const stage = sceneStageRef.current
    if (!stage) return
    const rect = stage.getBoundingClientRect()
    if (!rect.width || !rect.height) return
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1
    sceneRawX.set(Math.max(-1, Math.min(1, nx)))
    sceneRawY.set(Math.max(-1, Math.min(1, ny)))
  }

  function handleScenePointerLeave() {
    sceneRawX.set(0)
    sceneRawY.set(0)
  }

  function navigateToId(id: string) {
    window.dispatchEvent(new CustomEvent('portfolio:nav-target', { detail: id }))
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  function scrollToId(e: React.MouseEvent<HTMLAnchorElement>, id: string) {
    e.preventDefault()
    navigateToId(id)
  }

  const revealProps = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.16 },
        transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
      }

  return (
    <div
      ref={flowRef}
      className="light-portfolio-flow"
      onPointerEnter={handleFlowPointerMove}
      onPointerMove={handleFlowPointerMove}
      onPointerLeave={handleFlowPointerLeave}
    >
      {/* Clean resting archival studio paper — zero icons visible at rest */}
      <div className="studio-texture-base" aria-hidden="true" />
      <div className="studio-texture-grain" aria-hidden="true" />

      {pointerInteractive && (
        <div className="studio-texture-aperture-wrap" aria-hidden="true">
          <motion.div
            ref={apertureRef}
            className="studio-texture-aperture"
            style={{
              opacity: smoothMix,
              WebkitMaskImage: maskImage,
              maskImage,
            }}
          >
            <motion.div
              className="studio-texture-blueprint"
              style={{ y: tileLockY }}
            />
          </motion.div>
        </div>
      )}

      {/* =======================================================
          ABOUT SECTION (#about)
         ======================================================= */}
      <section className="about-section" id="about" aria-labelledby="about-heading">
        <div className="about-hero-band">
          {/* Left-only 4-layer parallax studio scene: Wall (back), Editing Desk (mid), Unfaded Astronaut (mid-front), Panoramic Leaves (front) */}
          <div
            ref={sceneStageRef}
            className="about-parallax-stage"
            onPointerMove={handleScenePointerMove}
            onPointerLeave={handleScenePointerLeave}
          >
            {/* Room backdrop & desk + tight multi-edge #f6f8fc mist dissolve (behind astronaut) */}
            <div className="about-scene-backdrop" aria-hidden="true">
              <motion.img
                src={`${ASSETS}about-scene/wall-and-lighting.webp`}
                alt=""
                className="about-scene-layer about-scene-bg"
                style={pointerInteractive ? { x: bgX, y: bgY } : undefined}
                loading="eager"
                decoding="async"
              />
              <motion.img
                src={`${ASSETS}about-scene/editing-desk.webp`}
                alt=""
                className="about-scene-layer about-scene-mid"
                style={pointerInteractive ? { x: midX, y: midY } : undefined}
                loading="eager"
                decoding="async"
              />
              <div className="about-scene-dissolve" />
            </div>

            {/* Full, enlarged, unfaded astronaut GIF shifted subtly left so waving Hi! leads the stage */}
            <motion.div
              className="about-scene-character"
              style={pointerInteractive ? { x: charX, y: charY } : undefined}
            >
              <picture className="about-mascot-picture">
                <source
                  media="(prefers-reduced-motion: reduce)"
                  srcSet={`${ASSETS}astronaut/astronaut-hi-static.webp`}
                />
                <img
                  src={`${ASSETS}astronaut/astronaut-hi.gif`}
                  alt="Chibi astronaut mascot smiling and waving Hi inside an editing studio"
                  className="about-mascot-gif"
                  loading="eager"
                />
              </picture>
            </motion.div>

            {/* Stationary feathered portal keeps moving front leaves from ever cutting on borders */}
            <div className="about-scene-fg-portal" aria-hidden="true">
              <div className="about-scene-fg-bottom-mask">
                <motion.div
                  className="about-scene-fg-wrap"
                  style={pointerInteractive ? { x: fgX, y: fgY } : undefined}
                >
                  <img
                    src={`${ASSETS}about-scene/foreground-leaves.webp`}
                    alt=""
                    className="about-scene-fg-panoramic"
                    loading="eager"
                    decoding="async"
                  />
                </motion.div>
              </div>
            </div>

            <div className="about-scene-edge-seal" aria-hidden="true" />

            {/* Organic trailing vine border frames the bottom boundary naturally above the canvas */}
            <div className="about-scene-vine-portal" aria-hidden="true">
              <motion.div
                className="about-scene-vine-wrap"
                style={pointerInteractive ? { x: vineX, y: vineY } : undefined}
              >
                <img
                  src={`${ASSETS}about-scene/vine-border.webp`}
                  alt=""
                  className="about-scene-vine"
                  loading="eager"
                  decoding="async"
                />
              </motion.div>
            </div>
          </div>

          <motion.div className="about-story-col" {...revealProps}>
            <div className="studio-kicker-row">
              <p className="studio-kicker">About</p>
              <span className="studio-kicker-rule" aria-hidden="true" />
            </div>

            <TextRepel
              id="about-heading"
              className="about-headline"
              text="Making every frame count."
              highlightWord="count"
              stiffness={260}
              damping={22}
              mass={0.45}
              strength={15}
              demo={false}
            />

            <dl className="about-highlights" aria-label="Profile highlights">
              <div className="about-highlight-item">
                <span className="about-highlight-icon" aria-hidden="true">
                  <PenHighlightIcon />
                </span>
                <div className="about-highlight-text">
                  <dd className="about-highlight-value">
                    Since <MarkerHighlight>2020</MarkerHighlight>
                  </dd>
                  <dt className="about-highlight-label">Creative Journey</dt>
                </div>
              </div>

              <div className="about-highlight-item">
                <span className="about-highlight-icon about-highlight-icon--youtube" aria-hidden="true">
                  <img
                    src={`${ASSETS}icons/youtube-logo.webp`}
                    alt=""
                    className="about-highlight-yt-img"
                  />
                </span>
                <div className="about-highlight-text">
                  <dd className="about-highlight-value">
                    <MarkerHighlight>30K+</MarkerHighlight>
                  </dd>
                  <dt className="about-highlight-label">YouTube Subscribers</dt>
                </div>
              </div>

              <div className="about-highlight-item">
                <span className="about-highlight-icon" aria-hidden="true">
                  <LayersHighlightIcon />
                </span>
                <div className="about-highlight-text">
                  <dd className="about-highlight-value">Motion &amp; Visuals</dd>
                  <dt className="about-highlight-label">Creative Focus</dt>
                </div>
              </div>
            </dl>

            <p className="about-lead">
              Hi, I’m <MarkerHighlight>Prakash A</MarkerHighlight>, a video editor with a passion
              for motion graphics and visual storytelling. I’ve been editing{' '}
              <MarkerHighlight tone="soft">since 2020</MarkerHighlight>, exploring creative
              techniques to turn raw footage into engaging visuals.
            </p>

            <p className="about-body">
              With hands-on experience in PC editing tools and After Effects, I shape dynamic
              cuts, clean motion graphics, and intentional pacing—constantly refining my craft and
              pushing my creative boundaries.
            </p>

            <span className="about-story-rule" aria-hidden="true" />
          </motion.div>
        </div>

        <WhatIDoSection pointerInteractive={pointerInteractive} />
      </section>

      {/* =======================================================
          SELECTED EDITING WORK (#projects)
         ======================================================= */}
      <SelectedWorkSection onNavigateContact={() => navigateToId('contact')} />

      {/* =======================================================
          COSMIC CUTZ SOFTWARE PROJECT (#cosmic-cutz)
         ======================================================= */}
      <CosmicCutzSection />

      {/* =======================================================
          MY CREATIVE TOOLKIT (3D INTERACTIVE PADDLE WHEEL)
         ======================================================= */}
      <section className="studio-tools-section" id="toolkit" aria-labelledby="toolkit-heading">
        <div className="section-container">
          <motion.div className="studio-tools-block" {...revealProps}>
            <div className="toolkit-header-row">
              <div className="toolkit-copy">
                <p className="studio-kicker">Toolkit</p>
                <TextRepel
                  id="toolkit-heading"
                  className="studio-section-title toolkit-heading"
                  text="My Creative Toolkit."
                  highlightWord="Toolkit"
                  stiffness={260}
                  damping={22}
                  mass={0.45}
                  strength={15}
                  demo={false}
                />
                <p className="toolkit-subtitle">
                  Post-production, compositing, grading, and 3D software in my pipeline.
                </p>
              </div>
              <span className="toolkit-hint">Hover to lean · drag to spin</span>
            </div>

            <div className="toolkit-wheel-stage">
              <AppIconPaddleWheel
                background="transparent"
                speed={100}
                size={162}
                ringRadius={100}
                count={8}
                cornerRadius={19}
                hover={100}
                dragSensitivity={50}
                advanced={{
                  rimColor: '#A6B2C4',
                  highlight: 0,
                  plateColor: '#1C1F24',
                }}
              />
            </div>

            <ul className="toolkit-chip-list" aria-label="Primary software pipeline">
              {TOOLS.map((tool) => (
                <li key={tool.name} className="toolkit-chip">
                  <span className="toolkit-chip-name">{tool.name}</span>
                  <span className="toolkit-chip-sep" aria-hidden="true" />
                  <span className="toolkit-chip-role">{tool.role}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      {/* =======================================================
          CONTACT & COLOPHON (#contact)
         ======================================================= */}
      <footer className="contact-section" id="contact" aria-labelledby="contact-heading">
        <div className="section-container">
          <motion.div className="contact-editorial-row" {...revealProps}>
            <div className="contact-copy-col">
              <p className="studio-kicker">Contact</p>
              <h2 id="contact-heading" className="studio-section-title">
                Open for video editing &amp; motion projects
              </h2>
              <p className="studio-section-body">
                Available for video editing, motion graphics, and visual storytelling
                collaborations.
              </p>
            </div>

            <div className="contact-meta-col">
              <span className="contact-pending-note">Direct contact links to be added</span>
              <a
                href="#home"
                className="studio-back-link"
                onClick={(e) => scrollToId(e, 'home')}
              >
                Back to top
              </a>
            </div>
          </motion.div>

          <div className="site-colophon">
            <span>Prakash A</span>
            <span>Video Editor &amp; Motion Designer</span>
          </div>

          <div
            className="footer-thankyou-stage"
            aria-label="Interactive 3D Thank You keycaps"
          >
            <MoodSpire
              keys={[
                { legend: 'T', finish: 'solid' },
                { legend: 'h', finish: 'solid', color: '#3B78F2', ink: '#FAFCFF' },
                { legend: 'a', finish: 'solid' },
                { legend: 'n', finish: 'solid', color: '#57B9F8', ink: '#FAFCFF' },
                { legend: 'k', finish: 'solid', color: '#757BF4', ink: '#FAFCFF' },
                { legend: 'Y', finish: 'solid' },
                { legend: 'O', finish: 'solid' },
                { legend: ':)', finish: 'solid', color: '#A480FA', ink: '#FAFCFF' },
              ]}
              layout="row"
              background="#ffffff"
              transparent
              shadows={false}
              spacing={0.5}
              scale={106}
              glow={0.35}
              view={{ rotate: 1, tilt: 14, turn: -2 }}
              colors={{
                solid: '#F1F5FC',
                glass: '#3B78F2',
                ink: '#141C33',
                glassInk: '#FFFFFF',
              }}
              advanced={{
                scatter: 85,
                vignette: 0,
                grain: 0,
                bloom: 0,
                exposure: 105,
              }}
            />
          </div>
        </div>
      </footer>
    </div>
  )
}
