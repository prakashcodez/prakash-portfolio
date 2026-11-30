import React, { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from 'motion/react'
import { DEFAULT_VIDEO_CATALOG, WORK_FILTERS } from '../../data/selectedWork'
import { loadVideoCatalog } from '../../lib/videoCatalog'
import type { EditingWorkItem, VideoCatalogPayload, WorkCategory } from '../../types/video'
import { WorkTheaterModal } from './WorkTheaterModal'
import { WorkVideoCard } from './WorkVideoCard'
import { MoreEditsCard } from './MoreEditsCard'

interface SelectedWorkSectionProps {
  onNavigateContact: () => void
}

export function SelectedWorkSection({ onNavigateContact }: SelectedWorkSectionProps) {
  const prefersReducedMotion = Boolean(useReducedMotion())
  const [catalog, setCatalog] = useState<VideoCatalogPayload>(DEFAULT_VIDEO_CATALOG)
  const [activeFilter, setActiveFilter] = useState<'all' | WorkCategory>('all')
  const [activeInlineId, setActiveInlineId] = useState<string | null>(null)
  const [modalItem, setModalItem] = useState<EditingWorkItem | null>(null)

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
    <section className="projects-section" id="projects" aria-labelledby="projects-heading">
      <div className="section-container">
        <motion.div className="projects-header-row" {...revealProps}>
          <div className="projects-heading-group">
            <span className="projects-kicker-dash" aria-hidden="true" />
            <h2 id="projects-heading" className="projects-heading">
              Selected{' '}
              <span className="projects-heading-accent">
                work.
                <svg
                  className="projects-heading-underline"
                  viewBox="0 0 128 14"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M3 9.4C36 4.2 84 2.8 124 5.8"
                    stroke="url(#projects-underline-grad)"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                  <defs>
                    <linearGradient
                      id="projects-underline-grad"
                      x1="3"
                      y1="8"
                      x2="124"
                      y2="5"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop stopColor="#60A5FA" />
                      <stop offset="1" stopColor="#2563EB" />
                    </linearGradient>
                  </defs>
                </svg>
                <svg
                  className="projects-heading-sparks"
                  viewBox="0 0 28 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M6 12 9 4M14 14l7-6M16 20l9-1"
                    stroke="#93C5FD"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h2>
            <p className="projects-subtitle">
              A selection of my edits and motion design work.
            </p>
          </div>

          <div className="projects-header-aside">
            <div className="projects-astronaut-stage" aria-hidden="true">
              <img
                src={`${import.meta.env.BASE_URL}assets/astronaut/${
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
                actionLabel={
                  catalog.channelUrl
                    ? 'More edits loading — visit Cosmic AE YouTube channel'
                    : 'More edits loading — jump to contact section'
                }
                onAction={() => {
                  if (catalog.channelUrl) {
                    window.open(catalog.channelUrl, '_blank', 'noopener,noreferrer')
                  } else {
                    onNavigateContact()
                  }
                }}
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
