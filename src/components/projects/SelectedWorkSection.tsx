import React, { useEffect, useMemo, useRef, useState } from 'react'
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react'
import { DEFAULT_VIDEO_CATALOG, WORK_FILTERS } from '../../data/selectedWork'
import { loadVideoCatalog } from '../../lib/videoCatalog'
import type { EditingWorkItem, VideoCatalogPayload, WorkCategory } from '../../types/video'
import { TextRepel } from '../about/TextRepel'
import { WorkTheaterModal } from './WorkTheaterModal'
import { WorkVideoCard } from './WorkVideoCard'
import { MoreEditsCard } from './MoreEditsCard'

const BASE_ASSETS = `${import.meta.env.BASE_URL}assets/`

interface SelectedWorkSectionProps {
  onNavigateContact: () => void
}

export function SelectedWorkSection({ onNavigateContact }: SelectedWorkSectionProps) {
  const prefersReducedMotion = Boolean(useReducedMotion())
  const sectionRef = useRef<HTMLElement>(null)
  const astroRef = useRef<HTMLDivElement>(null)
  const [catalog, setCatalog] = useState<VideoCatalogPayload>(DEFAULT_VIDEO_CATALOG)
  const [activeFilter, setActiveFilter] = useState<'all' | WorkCategory>('all')
  const [activeInlineId, setActiveInlineId] = useState<string | null>(null)
  const [modalItem, setModalItem] = useState<EditingWorkItem | null>(null)

  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const springX = useSpring(rawX, { stiffness: 105, damping: 20, mass: 0.55 })
  const springY = useSpring(rawY, { stiffness: 105, damping: 20, mass: 0.55 })

  const { scrollYProgress } = useScroll({
    target: astroRef,
    offset: ['start end', 'end start'],
  })

  const cloudBackX = useTransform(springX, [-1, 1], [-8, 8])
  const cloudBackPtrY = useTransform(springY, [-1, 1], [-5, 5])
  const cloudBackScrollY = useTransform(scrollYProgress, [0, 1], [8, -8])
  const cloudBackY = useTransform([cloudBackPtrY, cloudBackScrollY], ([p, s]: number[]) =>
    prefersReducedMotion ? 0 : p + s,
  )

  const astroX = useTransform(springX, [-1, 1], [-16, 16])
  const astroPtrY = useTransform(springY, [-1, 1], [-9, 9])
  const astroScrollY = useTransform(scrollYProgress, [0, 1], [15, -15])
  const astroY = useTransform([astroPtrY, astroScrollY], ([p, s]: number[]) =>
    prefersReducedMotion ? 0 : p + s,
  )

  const cloudFrontLeftX = useTransform(springX, [-1, 1], [-26, 26])
  const cloudFrontLeftPtrY = useTransform(springY, [-1, 1], [-13, 13])
  const cloudFrontLeftScrollY = useTransform(scrollYProgress, [0, 1], [22, -22])
  const cloudFrontLeftY = useTransform(
    [cloudFrontLeftPtrY, cloudFrontLeftScrollY],
    ([p, s]: number[]) => (prefersReducedMotion ? 0 : p + s),
  )

  const cloudFrontRightX = useTransform(springX, [-1, 1], [-32, 32])
  const cloudFrontRightPtrY = useTransform(springY, [-1, 1], [-16, 16])
  const cloudFrontRightScrollY = useTransform(scrollYProgress, [0, 1], [27, -27])
  const cloudFrontRightY = useTransform(
    [cloudFrontRightPtrY, cloudFrontRightScrollY],
    ([p, s]: number[]) => (prefersReducedMotion ? 0 : p + s),
  )

  const cloudFrontFloorX = useTransform(springX, [-1, 1], [-38, 38])
  const cloudFrontFloorPtrY = useTransform(springY, [-1, 1], [-18, 18])
  const cloudFrontFloorScrollY = useTransform(scrollYProgress, [0, 1], [32, -32])
  const cloudFrontFloorY = useTransform(
    [cloudFrontFloorPtrY, cloudFrontFloorScrollY],
    ([p, s]: number[]) => (prefersReducedMotion ? 0 : p + s),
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
    const controller = new AbortController()
    void loadVideoCatalog(controller.signal)
      .then((loaded) => setCatalog(loaded))
      .catch((err) => {
        if ((err as Error)?.name !== 'AbortError') {
          setCatalog(DEFAULT_VIDEO_CATALOG)
        }
      })
    return () => controller.abort()
  }, [])

  const visibleItems = useMemo(() => {
    if (activeFilter === 'all') return catalog.items
    return catalog.items.filter((item) => item.category === activeFilter)
  }, [activeFilter, catalog.items])

  const revealProps = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 18 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.14 },
        transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
      }

  function handleFilterChange(next: 'all' | WorkCategory) {
    setActiveFilter(next)
    setActiveInlineId(null)
  }

  return (
    <section
      ref={sectionRef}
      className="projects-section"
      id="projects"
      aria-labelledby="projects-heading"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div className="section-container">
        <motion.div className="projects-header-row" {...revealProps}>
          <div className="projects-heading-group">
            <span className="projects-kicker-dash" aria-hidden="true" />
            <TextRepel
              id="projects-heading"
              className="projects-heading"
              text="Selected work."
              highlightWord="work"
              stiffness={260}
              damping={22}
              mass={0.45}
              strength={15}
              demo={false}
            />
            <p className="projects-subtitle">
              A selection of my edits and motion design work.
            </p>
          </div>

          <div className="projects-header-aside">
            <div ref={astroRef} className="projects-astronaut-stage" aria-hidden="true">
              {/* Layer 1 (Backmost): Plush sunlit sky cloud bank behind the coding astronaut */}
              <motion.div
                className="projects-cloud-layer projects-cloud-layer--back-main"
                style={prefersReducedMotion ? undefined : { x: cloudBackX, y: cloudBackY }}
              >
                <img
                  src={`${BASE_ASSETS}clouds/cloud-03.webp`}
                  alt=""
                  className="projects-cloud-img projects-cloud-img--back"
                  loading="lazy"
                  decoding="async"
                />
              </motion.div>

              <motion.div
                className="projects-cloud-layer projects-cloud-layer--back-mist"
                style={prefersReducedMotion ? undefined : { x: cloudBackX, y: cloudBackY }}
              >
                <img
                  src={`${BASE_ASSETS}clouds/cloud-06.webp`}
                  alt=""
                  className="projects-cloud-img projects-cloud-img--back"
                  loading="lazy"
                  decoding="async"
                />
              </motion.div>

              {/* Layer 2 (Middle): Sharp, centered, unfaded coding astronaut island */}
              <motion.div
                className="projects-astronaut-float-wrap"
                style={prefersReducedMotion ? undefined : { x: astroX, y: astroY }}
              >
                <img
                  src={`${BASE_ASSETS}astronaut/${
                    prefersReducedMotion
                      ? 'astronaut-coding-static.webp'
                      : 'astronaut-coding.gif'
                  }`}
                  alt=""
                  className="projects-astronaut-img"
                  width={320}
                  height={320}
                  loading="lazy"
                  decoding="async"
                />
              </motion.div>

              {/* Layer 3 (Foreground): Three independent parallax clouds framing lower edges */}
              <motion.div
                className="projects-cloud-layer projects-cloud-layer--front-left"
                style={
                  prefersReducedMotion ? undefined : { x: cloudFrontLeftX, y: cloudFrontLeftY }
                }
              >
                <img
                  src={`${BASE_ASSETS}clouds/cloud-02.webp`}
                  alt=""
                  className="projects-cloud-img projects-cloud-img--front"
                  loading="lazy"
                  decoding="async"
                />
              </motion.div>

              <motion.div
                className="projects-cloud-layer projects-cloud-layer--front-right"
                style={
                  prefersReducedMotion ? undefined : { x: cloudFrontRightX, y: cloudFrontRightY }
                }
              >
                <img
                  src={`${BASE_ASSETS}clouds/cloud-01.webp`}
                  alt=""
                  className="projects-cloud-img projects-cloud-img--front"
                  loading="lazy"
                  decoding="async"
                />
              </motion.div>

              <motion.div
                className="projects-cloud-layer projects-cloud-layer--front-floor"
                style={
                  prefersReducedMotion ? undefined : { x: cloudFrontFloorX, y: cloudFrontFloorY }
                }
              >
                <img
                  src={`${BASE_ASSETS}clouds/bank-b.webp`}
                  alt=""
                  className="projects-cloud-img projects-cloud-img--front"
                  loading="lazy"
                  decoding="async"
                />
              </motion.div>
            </div>

            {catalog.channelUrl ? (
              <a
                href={catalog.channelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="projects-channel-pill"
              >
                <span className="projects-channel-yt" aria-hidden="true">
                  <svg viewBox="0 0 20 14" fill="none">
                    <rect width="20" height="14" rx="4" fill="#FF0033" />
                    <path d="M8.1 4.2 13.2 7l-5.1 2.8V4.2Z" fill="#fff" />
                  </svg>
                </span>
                <span>{catalog.channelLabel}</span>
                <span className="projects-channel-icon" aria-hidden="true">
                  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4.75 11.25 11.25 4.75" />
                    <path d="M6.25 4.75h5v5" />
                  </svg>
                </span>
              </a>
            ) : (
              <button
                type="button"
                className="projects-channel-pill"
                title="Set VITE_COSMIC_AE_CHANNEL_URL to open your YouTube channel directly"
                onClick={() => {
                  if (catalog.items[0]) setModalItem(catalog.items[0])
                }}
              >
                <span className="projects-channel-yt" aria-hidden="true">
                  <svg viewBox="0 0 20 14" fill="none">
                    <rect width="20" height="14" rx="4" fill="#FF0033" />
                    <path d="M8.1 4.2 13.2 7l-5.1 2.8V4.2Z" fill="#fff" />
                  </svg>
                </span>
                <span>{catalog.channelLabel}</span>
                <span className="projects-channel-icon" aria-hidden="true">
                  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4.75 11.25 11.25 4.75" />
                    <path d="M6.25 4.75h5v5" />
                  </svg>
                </span>
              </button>
            )}
          </div>
        </motion.div>

        <LayoutGroup>
          <div className="projects-filter-row">
            <div className="projects-filter-bar" role="tablist" aria-label="Filter editing work">
              {WORK_FILTERS.map((tab) => {
                const active = activeFilter === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    className={`projects-filter-tab${active ? ' is-active' : ''}`}
                    onClick={() => handleFilterChange(tab.id)}
                  >
                    {active && (
                      <motion.span
                        layoutId="projects-filter-pill"
                        className="projects-filter-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      />
                    )}
                    <span className="projects-filter-label">{tab.label}</span>
                  </button>
                )
              })}
            </div>
          </div>

          <div className="projects-grid">
            <AnimatePresence mode="popLayout">
              {visibleItems.map((item) => (
                <WorkVideoCard
                  key={item.id}
                  item={item}
                  activeId={activeInlineId}
                  onActivateInline={setActiveInlineId}
                  onOpenTheater={setModalItem}
                  reducedMotion={prefersReducedMotion}
                />
              ))}
              <MoreEditsCard
                key="more-edits-loading"
                layoutVariant={
                  visibleItems.length % 3 === 1
                    ? 'span2'
                    : visibleItems.length % 3 === 2
                      ? 'span1'
                      : 'full'
                }
                reducedMotion={prefersReducedMotion}
              />
            </AnimatePresence>
          </div>
        </LayoutGroup>
      </div>

      <WorkTheaterModal
        item={modalItem}
        onClose={() => setModalItem(null)}
        onContactClick={onNavigateContact}
      />
    </section>
  )
}
