import React, { useEffect, useRef, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react'
import { TextRepel } from '../about/TextRepel'

const CC_ASSETS = `${import.meta.env.BASE_URL}assets/cosmic-cutz/`

export type CosmicModuleId = 'captions' | 'auto-clip' | 'monitor' | 'export'

interface CosmicModule {
  id: CosmicModuleId
  title: string
  description: string
  popoutSrc: string
  popoutAlt: string
  accent: 'blue' | 'violet' | 'cyan' | 'amber'
}

const COSMIC_MODULES: CosmicModule[] = [
  {
    id: 'captions',
    title: 'Smart Captions',
    description: 'Auto-generate accurate, editable captions locally offline.',
    popoutSrc: `${CC_ASSETS}card-telemetry.webp`,
    popoutAlt: 'Cosmic Cutz local AI engine telemetry card',
    accent: 'blue',
  },
  {
    id: 'auto-clip',
    title: 'Auto Clip',
    description: 'Find and extract the best moments instantly.',
    popoutSrc: `${CC_ASSETS}card-autoclip.webp`,
    popoutAlt: 'Cosmic Cutz Auto-Clip quick start card',
    accent: 'violet',
  },
  {
    id: 'monitor',
    title: 'Live Monitor',
    description: 'Preview and monitor edits and streams in real time.',
    popoutSrc: `${CC_ASSETS}card-autoclip.webp`,
    popoutAlt: 'Cosmic Cutz Auto-Clip module card',
    accent: 'cyan',
  },
  {
    id: 'export',
    title: 'Export Workflow',
    description: 'Render crisp exports up to 4K locally in minutes.',
    popoutSrc: `${CC_ASSETS}card-export.webp`,
    popoutAlt: 'Cosmic Cutz 4K export card',
    accent: 'amber',
  },
]

function ModuleIcon({ id }: { id: CosmicModuleId }) {
  switch (id) {
    case 'captions':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="5" width="18" height="14" rx="3" />
          <path d="M10.2 9.8a2.3 2.3 0 0 0-3.2 2.2 2.3 2.3 0 0 0 3.2 2.2M17 9.8a2.3 2.3 0 0 0-3.2 2.2 2.3 2.3 0 0 0 3.2 2.2" />
        </svg>
      )
    case 'auto-clip':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="6.5" cy="7" r="2.5" />
          <circle cx="6.5" cy="17" r="2.5" />
          <path d="m19.5 6-11 8.4M8.5 9.6 19.5 18" />
        </svg>
      )
    case 'monitor':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="4.5" width="18" height="12.5" rx="2.5" />
          <path d="m10.5 8.8 4 2.2-4 2.2V8.8ZM8 20h8M12 17v3" />
        </svg>
      )
    case 'export':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 15.5V4.5M7.8 8.5 12 4.3l4.2 4.2" />
          <path d="M4.5 15.5v2.2a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-2.2" />
        </svg>
      )
  }
}

export function CosmicCutzSection() {
  const prefersReducedMotion = Boolean(useReducedMotion())
  const sectionRef = useRef<HTMLElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const [activeModule, setActiveModule] = useState<CosmicModuleId>('auto-clip')
  const [inspectOpen, setInspectOpen] = useState(false)

  // Normalized cursor [-1, 1] over the showcase stage
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const springX = useSpring(rawX, { stiffness: 105, damping: 22, mass: 0.6 })
  const springY = useSpring(rawY, { stiffness: 105, damping: 22, mass: 0.6 })

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start end', 'end start'],
  })

  // Layer 0 (Right-side tree landscape): deepest plane
  const treeX = useTransform(springX, [-1, 1], [-12, 12])
  const treePtrY = useTransform(springY, [-1, 1], [-8, 8])
  const treeScrollY = useTransform(scrollYProgress, [0, 1], [18, -18])
  const treeY = useTransform([treePtrY, treeScrollY], ([p, s]: number[]) =>
    prefersReducedMotion ? 0 : p + s,
  )

  // Layer 1 (Dashboard main frame): mid plane + gentle 3D perspective tilt
  const dashX = useTransform(springX, [-1, 1], [-18, 18])
  const dashPtrY = useTransform(springY, [-1, 1], [-11, 11])
  const dashScrollY = useTransform(scrollYProgress, [0, 1], [24, -24])
  const dashY = useTransform([dashPtrY, dashScrollY], ([p, s]: number[]) =>
    prefersReducedMotion ? 0 : p + s,
  )
  const dashRotateY = useTransform(springX, [-1, 1], [-3.2, 3.2])
  const dashRotateX = useTransform(springY, [-1, 1], [2.4, -2.4])

  // Layer 2 (Pop-out cards): foreground planes with higher parallax velocity
  const leftPopX = useTransform(springX, [-1, 1], [-30, 30])
  const leftPopPtrY = useTransform(springY, [-1, 1], [-18, 18])
  const leftPopScrollY = useTransform(scrollYProgress, [0, 1], [34, -34])
  const leftPopY = useTransform([leftPopPtrY, leftPopScrollY], ([p, s]: number[]) =>
    prefersReducedMotion ? 0 : p + s,
  )

  const rightPopX = useTransform(springX, [-1, 1], [-38, 38])
  const rightPopPtrY = useTransform(springY, [-1, 1], [-22, 22])
  const rightPopScrollY = useTransform(scrollYProgress, [0, 1], [42, -42])
  const rightPopY = useTransform([rightPopPtrY, rightPopScrollY], ([p, s]: number[]) =>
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

  useEffect(() => {
    if (!inspectOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setInspectOpen(false)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [inspectOpen])

  const revealProps = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.14 },
        transition: { duration: 0.52, ease: [0.22, 1, 0.36, 1] as const },
      }

  const currentMod =
    COSMIC_MODULES.find((m) => m.id === activeModule) ?? COSMIC_MODULES[1]

  return (
    <section
      ref={sectionRef}
      id="cosmic-cutz"
      className="cosmic-cutz-section"
      aria-labelledby="cosmic-cutz-heading"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      {/* Right-side only fading autumn tree landscape parallax layer */}
      <div className="cc-tree-backdrop" aria-hidden="true">
        <div className="cc-tree-portal">
          <motion.img
            src={`${CC_ASSETS}tree-landscape.webp`}
            alt=""
            className="cc-tree-img"
            loading="lazy"
            decoding="async"
            style={prefersReducedMotion ? undefined : { x: treeX, y: treeY }}
          />
        </div>
      </div>

      <div className="section-container cc-layout">
        {/* Left Column: Editorial intro, 2x2 capability cards, CTA */}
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

          <ul className="cc-feature-grid" aria-label="Cosmic Cutz capabilities">
            {COSMIC_MODULES.map((mod) => {
              const active = activeModule === mod.id
              return (
                <li key={mod.id}>
                  <button
                    type="button"
                    className={`cc-feature-card cc-feature-card--${mod.accent}${
                      active ? ' is-active' : ''
                    }`}
                    aria-pressed={active}
                    onClick={() => setActiveModule(mod.id)}
                    onMouseEnter={() => setActiveModule(mod.id)}
                  >
                    <span className={`cc-feature-icon cc-feature-icon--${mod.accent}`} aria-hidden="true">
                      <ModuleIcon id={mod.id} />
                    </span>
                    <span className="cc-feature-text">
                      <span className="cc-feature-title">{mod.title}</span>
                      <span className="cc-feature-desc">{mod.description}</span>
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>

          <div className="cc-actions-row">
            <button
              type="button"
              className="cc-explore-btn"
              onClick={() => setInspectOpen(true)}
            >
              <span className="cc-explore-play" aria-hidden="true">
                <svg viewBox="0 0 16 16" fill="currentColor">
                  <path d="M5 3.6c0-.46.5-.74.9-.5l7.2 4.4a.58.58 0 0 1 0 1l-7.2 4.4A.58.58 0 0 1 5 12.4V3.6Z" />
                </svg>
              </span>
              <span>Explore project</span>
              <span className="cc-explore-arrow" aria-hidden="true">
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3.5 8h9M8.8 4.2 12.6 8l-3.8 3.8" />
                </svg>
              </span>
            </button>
            <span className="cc-meta-tag">Local Engine · On-Device AI</span>
          </div>
        </motion.div>

        {/* Right Column: Layered interactive real UI dashboard & extracted parallax pop-outs */}
        <motion.div ref={stageRef} className="cc-stage" {...revealProps}>
          <motion.div
            className="cc-dashboard-tilt"
            style={
              prefersReducedMotion
                ? undefined
                : {
                    x: dashX,
                    y: dashY,
                    rotateX: dashRotateX,
                    rotateY: dashRotateY,
                  }
            }
          >
            <div
              className="cc-dashboard-frame"
              role="button"
              tabIndex={0}
              aria-label="Inspect full Cosmic Cutz 2.0 interface"
              onClick={() => setInspectOpen(true)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  setInspectOpen(true)
                }
              }}
            >
              <div className="cc-window-chrome" aria-hidden="true">
                <div className="cc-window-dots">
                  <span />
                  <span />
                  <span />
                </div>
                <span className="cc-window-title">Cosmic Cutz 2.0 · Local Studio</span>
                <span className="cc-window-status">
                  <span className="cc-status-dot" />
                  Online
                </span>
              </div>
              <img
                src={`${CC_ASSETS}cosmic-dashboard.webp`}
                alt="Cosmic Cutz 2.0 desktop AI video editing dashboard interface"
                className="cc-dashboard-img"
                width={994}
                height={493}
                loading="lazy"
                decoding="async"
              />
            </div>
          </motion.div>

          {/* Pop-Out 1 (Bottom-Left): Real cropped Recent Project card */}
          <motion.div
            className={`cc-popout cc-popout--left${
              activeModule === 'monitor' ? ' is-highlighted' : ''
            }`}
            aria-hidden="true"
            style={prefersReducedMotion ? undefined : { x: leftPopX, y: leftPopY }}
          >
            <img
              src={`${CC_ASSETS}card-recent-project.webp`}
              alt=""
              className="cc-popout-img"
              loading="lazy"
              decoding="async"
            />
          </motion.div>

          {/* Pop-Out 2 (Bottom-Right): Dynamically swaps between extracted authentic tiles */}
          <motion.div
            className="cc-popout cc-popout--right"
            aria-hidden="true"
            style={prefersReducedMotion ? undefined : { x: rightPopX, y: rightPopY }}
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={currentMod.popoutSrc}
                src={currentMod.popoutSrc}
                alt=""
                className="cc-popout-img"
                initial={prefersReducedMotion ? false : { opacity: 0.35, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0.35, scale: 0.96 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                loading="lazy"
                decoding="async"
              />
            </AnimatePresence>
          </motion.div>
        </motion.div>
      </div>

      {/* Interactive Full-Resolution Studio Inspector Modal */}
      {inspectOpen && (
        <div
          className="cc-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cc-modal-title"
          onClick={() => setInspectOpen(false)}
        >
          <div className="cc-modal-shell" onClick={(e) => e.stopPropagation()}>
            <div className="cc-modal-header">
              <div>
                <p className="cc-modal-kicker">Cosmic Cutz 2.0 · Local AI Studio</p>
                <h3 id="cc-modal-title" className="cc-modal-title">
                  Create. Clip. Edit. Share. — Desktop Architecture
                </h3>
              </div>
              <button
                type="button"
                className="cc-modal-close"
                aria-label="Close Cosmic Cutz preview"
                onClick={() => setInspectOpen(false)}
              >
                <svg viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                  <path d="M4.5 4.5 13.5 13.5M13.5 4.5 4.5 13.5" />
                </svg>
              </button>
            </div>

            <div className="cc-modal-frame">
              <img
                src={`${CC_ASSETS}cosmic-dashboard.webp`}
                alt="Full Cosmic Cutz 2.0 desktop dashboard showcase"
                className="cc-modal-img"
              />
            </div>

            <div className="cc-modal-footer">
              <p className="cc-modal-note">
                Built with on-device GPU telemetry, offline Parakeet TDT captioning, RTMP live
                ingest, auto-clipping, and 4K local export.
              </p>
              <a
                href="#projects"
                className="cc-modal-link"
                onClick={() => setInspectOpen(false)}
              >
                View teaser reel above
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
