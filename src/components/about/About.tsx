import React, { useEffect, useRef, useState } from 'react'
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react'

const ASSETS = `${import.meta.env.BASE_URL}assets/`

const DISCIPLINES = [
  {
    number: '01',
    title: 'Video Editing',
    description:
      'Narrative assembly, pacing, and sound-synced cuts for short- and long-form work.',
  },
  {
    number: '02',
    title: 'Motion Graphics',
    description:
      'Title sequences, kinetic typography, and 2D/3D graphic systems.',
  },
  {
    number: '03',
    title: 'Visual Design & Compositing',
    description:
      'Multi-layer compositing, lighting integration, color grading, and key art.',
  },
  {
    number: '04',
    title: 'Creative Technology',
    description:
      'Interactive web layouts and real-time motion connecting 3D tools with code.',
  },
] as const

const TOOLS = [
  { name: 'Premiere Pro', role: 'Editing' },
  { name: 'After Effects', role: 'Motion & compositing' },
  { name: 'DaVinci Resolve', role: 'Color & finishing' },
  { name: 'Blender', role: '3D & lighting' },
  { name: 'Photoshop', role: 'Key art & stills' },
  { name: 'Figma', role: 'Layout & UI' },
] as const

export function About() {
  const flowRef = useRef<HTMLDivElement>(null)
  const apertureRef = useRef<HTMLDivElement>(null)
  const isInsideRef = useRef(false)
  const lastClientRef = useRef<{ x: number; y: number } | null>(null)

  const prefersReducedMotion = useReducedMotion()
  const [isFinePointer, setIsFinePointer] = useState(false)
  const pointerInteractive = isFinePointer && !prefersReducedMotion

  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const revealMix = useMotionValue(0)
  const tileLockY = useMotionValue(0)

  const smoothX = useSpring(rawX, { stiffness: 260, damping: 32, mass: 0.35 })
  const smoothY = useSpring(rawY, { stiffness: 260, damping: 32, mass: 0.35 })
  const smoothMix = useSpring(revealMix, { stiffness: 180, damping: 28, mass: 0.5 })
  const maskRadius = useTransform(smoothMix, [0, 1], [150, 340])

  const maskImage = useMotionTemplate`radial-gradient(${maskRadius}px circle at ${smoothX}px ${smoothY}px, rgba(0, 0, 0, 0.92) 0%, rgba(0, 0, 0, 0.52) 38%, rgba(0, 0, 0, 0.14) 68%, transparent 100%)`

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
      const mod = delta % 96
      tileLockY.set(mod > 0 ? mod - 96 : mod)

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
  }, [pointerInteractive, rawX, rawY, revealMix, tileLockY])

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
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

  function handlePointerLeave() {
    isInsideRef.current = false
    revealMix.set(0)
  }

  function scrollToId(e: React.MouseEvent<HTMLAnchorElement>, id: string) {
    e.preventDefault()
    window.dispatchEvent(new CustomEvent('portfolio:nav-target', { detail: id }))
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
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
      onPointerEnter={handlePointerMove}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      {/* Whisper-quiet vellum base grid, matte grain & sticky Optical Drafting Aperture */}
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

      {/* Soft mist dissolve bridge from Hero clouds */}
      <div className="about-cloud-bridge" aria-hidden="true" />

      {/* =======================================================
          ABOUT SECTION (#about)
         ======================================================= */}
      <section className="about-section" id="about" aria-labelledby="about-heading">
        <div className="section-container">
          <motion.div className="about-hero-split" {...revealProps}>
            <div className="about-story-col">
              <p className="studio-kicker">About</p>

              <h2 id="about-heading" className="about-headline">
                Editorial cuts, motion design, and interactive visual work
              </h2>

              <p className="about-lead">
                I’m Prakash A, a video editor, motion designer, and creative technologist. I cut
                short- and long-form video, build 2D and 3D motion graphics, composite scenes, and
                design interactive web layouts.
              </p>

              <p className="about-body">
                My work bridges the edit timeline, look development, and front-end code—taking
                projects from assembly cut and color pass through to finished visuals.
              </p>
            </div>

            <div className="about-visual-col">
              <div className="studio-visual-frame studio-visual-frame--celebration">
                <picture className="studio-visual-picture">
                  <source
                    media="(prefers-reduced-motion: reduce)"
                    srcSet={`${ASSETS}astronaut/astronaut-celebration-static.webp`}
                  />
                  <img
                    src={`${ASSETS}astronaut/astronaut-celebration.gif`}
                    alt="Astronaut working on a laptop atop a cloud with a bright idea lightbulb"
                    className="studio-visual-gif studio-visual-gif--celebration"
                    loading="lazy"
                  />
                </picture>
              </div>
            </div>
          </motion.div>

          {/* Hairline-ruled Disciplines Index */}
          <motion.div className="studio-index-block" {...revealProps}>
            <h3 className="studio-kicker studio-kicker--spaced">Disciplines</h3>
            <ol className="disciplines-index">
              {DISCIPLINES.map((item) => (
                <li key={item.number} className="discipline-row">
                  <span className="discipline-index-num">{item.number}</span>
                  <h4 className="discipline-index-title">{item.title}</h4>
                  <p className="discipline-index-desc">{item.description}</p>
                </li>
              ))}
            </ol>
          </motion.div>

          {/* 2-Column Typographic Tools Index */}
          <motion.div className="studio-tools-block" {...revealProps}>
            <h3 className="studio-kicker studio-kicker--spaced">Tools</h3>
            <ul className="tools-index">
              {TOOLS.map((tool) => (
                <li key={tool.name} className="tool-row">
                  <span className="tool-row-name">{tool.name}</span>
                  <span className="tool-row-role">{tool.role}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      {/* =======================================================
          PROJECTS SECTION (#projects)
         ======================================================= */}
      <section className="projects-section" id="projects" aria-labelledby="projects-heading">
        <div className="section-container">
          <motion.div className="projects-editorial-split" {...revealProps}>
            <div className="projects-copy-col">
              <p className="studio-kicker">Projects</p>
              <h2 id="projects-heading" className="studio-section-title">
                Selected edits and motion work
              </h2>
              <p className="studio-section-body">
                Showreel cuts, motion breakdowns, and case studies are being prepared and will be
                published here.
              </p>
              <a
                href="#contact"
                className="studio-inline-link"
                onClick={(e) => scrollToId(e, 'contact')}
              >
                <span>Availability &amp; contact</span>
                <span className="studio-link-arrow" aria-hidden="true">→</span>
              </a>
            </div>

            <div className="projects-visual-col">
              <div className="studio-visual-frame studio-visual-frame--coding">
                <picture className="studio-visual-picture">
                  <source
                    media="(prefers-reduced-motion: reduce)"
                    srcSet={`${ASSETS}astronaut/astronaut-coding-static.webp`}
                  />
                  <img
                    src={`${ASSETS}astronaut/astronaut-coding.gif`}
                    alt="Astronaut working on a laptop atop a floating waterfall island"
                    className="studio-visual-gif studio-visual-gif--coding"
                    loading="lazy"
                  />
                </picture>
              </div>
            </div>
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
                Available for select editing and motion work
              </h2>
              <p className="studio-section-body">
                Open for video editing, motion graphics, visual design, and creative front-end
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
        </div>
      </footer>
    </div>
  )
}
