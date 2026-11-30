import React from 'react'
import { motion } from 'motion/react'
import { PearlSpume } from './PearlSpume'

interface MoreEditsCardProps {
  layoutVariant: 'span2' | 'span1' | 'full'
  reducedMotion: boolean
  onAction: () => void
  actionLabel: string
}

export function MoreEditsCard({
  layoutVariant,
  reducedMotion,
  onAction,
  actionLabel,
}: MoreEditsCardProps) {
  return (
    <motion.div
      layout={!reducedMotion}
      initial={reducedMotion ? false : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reducedMotion ? undefined : { opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className={`work-card work-more-card work-more-card--${layoutVariant}`}
    >
      <div className="work-more-stage">
        <PearlSpume
          background="transparent"
          scale={layoutVariant === 'full' ? 84 : 74}
          count={1500}
          dissolve={45}
          hover={100}
          dragSens={89}
          speed={100}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            aspectRatio: 'auto',
          }}
        />

        <div className="work-more-overlay">
          <div className="work-more-pill-wrap">
            <button
              type="button"
              className="work-more-pill"
              onClick={onAction}
              aria-label={actionLabel}
            >
              <span className="work-more-pill-socket" aria-hidden="true">
                <svg className="work-more-spinner" viewBox="0 0 20 20" fill="none">
                  <circle
                    cx="10"
                    cy="10"
                    r="6.5"
                    stroke="rgba(255,255,255,0.32)"
                    strokeWidth="2.1"
                  />
                  <path
                    d="M10 3.5a6.5 6.5 0 0 1 6.12 4.3"
                    stroke="#FFFFFF"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              <span className="work-more-pill-text">More edits loading...</span>
            </button>

            <svg
              className="work-more-sparkles"
              viewBox="0 0 20 28"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M3 7 14 2M4 14h12M3 21l11 5"
                stroke="#C7D2FE"
                strokeWidth="1.9"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>
      </div>

      <div className="work-card-footer work-more-footer">
        <span className="work-card-badge work-card-badge--lavender" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none">
            <circle cx="9.2" cy="9.4" r="3.4" fill="url(#more-bead-a)" />
            <circle cx="16.2" cy="14.2" r="2.8" fill="url(#more-bead-b)" />
            <circle cx="8.6" cy="16.8" r="1.8" fill="#A5B4FC" />
            <defs>
              <linearGradient id="more-bead-a" x1="6" y1="6" x2="12.5" y2="12.5" gradientUnits="userSpaceOnUse">
                <stop stopColor="#A5B4FC" />
                <stop offset="1" stopColor="#6366F1" />
              </linearGradient>
              <linearGradient id="more-bead-b" x1="13.5" y1="11.5" x2="19" y2="17" gradientUnits="userSpaceOnUse">
                <stop stopColor="#67E8F9" />
                <stop offset="1" stopColor="#3B82F6" />
              </linearGradient>
            </defs>
          </svg>
        </span>
        <span className="work-card-title">Upcoming reels &amp; motion cuts</span>
        <span className="work-more-hint">Hover &amp; drag sphere</span>
      </div>
    </motion.div>
  )
}
