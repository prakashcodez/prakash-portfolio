import React, { useEffect, useRef, useState } from 'react'
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react'
import { PencilHighlight } from './PencilMark'
import { TextRepel } from './TextRepel'

const ASSETS = `${import.meta.env.BASE_URL}assets/`

const HIGHLIGHTS = [
  { value: 'Since 2020', label: 'Editing & visuals' },
  { value: 'After Effects', label: 'Motion graphics' },
  { value: '18', label: 'Years old' },
] as const

const DISCIPLINES = [
  {
    number: '01',
    title: 'Video Editing',
    description:
      'Pacing, rhythmic cuts, and sound-timed edits turning raw footage into engaging visuals.',
  },
  {
    number: '02',
    title: 'Motion Graphics',
    description:
      'Kinetic typography, title treatments, and expressive motion design in After Effects.',
  },
  {
    number: '03',
    title: 'Visual Storytelling',
    description:
      'Thoughtful shot flow, timing, and atmospheric mood built around narrative and rhythm.',
  },
  {
    number: '04',
    title: 'Compositing & Look Dev',
    description:
      'Multi-layer compositing, color finishing, lighting integration, and 3D visual craft.',
  },
] as const

const TOOLS = [
  { name: 'After Effects', role: 'Motion graphics & compositing' },
  { name: 'Premiere Pro', role: 'Editorial assembly & pacing' },
  { name: 'DaVinci Resolve', role: 'Color grading & finishing' },
  { name: 'Blender', role: '3D scenes & lighting' },
  { name: 'Photoshop', role: 'Key art & visual assets' },
  { name: 'Audition', role: 'Sound design & mixing' },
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
  const maskRadius = useTransform(smoothMix, [0, 1], [40, 172])

  const maskImage = useMotionTemplate`radial-gradient(${maskRadius}px circle at ${smoothX}px ${smoothY}px, #000 0%, #000 46%, rgba(0, 0, 0, 0.6) 72%, transparent 100%)`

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
      // 384px = exact LCM of 24px, 96px, 192px & 384px hover drafting layers
      const mod = delta % 384
      tileLockY.set(mod > 0 ? mod - 384 : mod)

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
      {/* Ultra-calm resting vellum paper, matte grain & sticky pointer-revealed Optical Drafting Aperture */}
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
            {/* Left column on desktop: astronaut faces & waves "Hi!" toward the copy */}
            <div className="about-visual-col">
              <div className="about-mascot-stage">
                <div className="mascot-env-sky" aria-hidden="true" />
                <svg
                  className="mascot-env-contours"
                  viewBox="0 0 440 400"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M36 92C116 42 292 38 394 110"
                    stroke="rgba(166, 184, 248, 0.3)"
                    strokeWidth="1"
                  />
                  <path
                    d="M14 274C76 238 134 252 198 264C268 276 322 232 426 266V380H14V274Z"
                    fill="#cadcf9"
                    fillOpacity="0.22"
                  />
                  <path
                    d="M18 300C92 276 164 294 236 286C310 278 368 262 424 292V386H18V300Z"
                    fill="#b8cdf2"
                    fillOpacity="0.2"
                  />
                  <path
                    d="M44 218C92 198 148 206 206 218"
                    stroke="rgba(255, 255, 255, 0.65)"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M286 196C334 182 378 190 408 208"
                    stroke="rgba(255, 255, 255, 0.58)"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>

                <picture className="about-mascot-picture">
                  <source
                    media="(prefers-reduced-motion: reduce)"
                    srcSet={`${ASSETS}astronaut/astronaut-hi-static.webp`}
                  />
                  <img
                    src={`${ASSETS}astronaut/astronaut-hi.gif`}
                    alt="Chibi astronaut mascot smiling and waving Hi from a studio platform"
                    className="about-mascot-gif"
                    loading="lazy"
                  />
                </picture>

                <div className="mascot-env-mist-fg" aria-hidden="true" />
              </div>
            </div>

            <div className="about-story-col">
              <p className="studio-kicker">About</p>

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
                {HIGHLIGHTS.map((item) => (
                  <div key={item.label} className="about-highlight-item">
                    <dt className="about-highlight-label">{item.label}</dt>
                    <dd className="about-highlight-value">{item.value}</dd>
                  </div>
                ))}
              </dl>

              <p className="about-lead">
                Hi, I’m Prakash A, a video editor with a passion for motion graphics and visual
                storytelling. I’ve been editing{' '}
                <PencilHighlight variant="oval" delay={0.22}>
                  since 2020
                </PencilHighlight>
                , exploring creative techniques to turn raw footage into engaging visuals.
              </p>

              <p className="about-body">
                With hands-on experience in{' '}
                <PencilHighlight variant="underline" delay={0.32}>
                  After Effects
                </PencilHighlight>
                , I’m constantly refining my craft and pushing my creative boundaries.
              </p>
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
                Selected edits &amp; motion work
              </h2>
              <p className="studio-section-body">
                Showreel cuts, motion studies, and visual breakdowns are being compiled and will be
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
                    alt="Astronaut editing on a laptop atop a floating waterfall island"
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
        </div>
      </footer>
    </div>
  )
}
