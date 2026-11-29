import React, { useEffect, useMemo } from 'react'
import { createPortal } from 'react-dom'
import { formatTimecode, resolveCloudflarePlayback } from '../../lib/cloudflareMedia'
import type { EditingWorkItem } from '../../types/video'

interface WorkTheaterModalProps {
  item: EditingWorkItem | null
  onClose: () => void
  onContactClick: () => void
}

export function WorkTheaterModal({ item, onClose, onContactClick }: WorkTheaterModalProps) {
  const playback = useMemo(
    () => (item ? resolveCloudflarePlayback(item.media) : null),
    [item],
  )

  useEffect(() => {
    if (!item) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [item, onClose])

  if (!item || !playback) return null

  return createPortal(
    <div
      className="work-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="work-modal-title"
      onClick={onClose}
    >
      <div className="work-modal-shell" onClick={(e) => e.stopPropagation()}>
        <div className="work-modal-topbar">
          <div className="work-modal-badges">
            <span className="work-modal-category">{item.categoryLabel}</span>
            <span className="work-modal-provider">{playback.providerLabel}</span>
          </div>

          <button
            type="button"
            className="work-modal-close"
            aria-label="Close video preview"
            onClick={onClose}
          >
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" aria-hidden="true">
              <path d="M5 5l10 10M15 5 5 15" />
            </svg>
          </button>
        </div>

        <div className="work-modal-stage">
          {playback.kind === 'stream-iframe' && playback.embedUrl ? (
            <iframe
              src={playback.embedUrl}
              title={item.title}
              className="work-modal-iframe"
              allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
            />
          ) : playback.kind === 'html5-video' && playback.src ? (
            <video
              src={playback.src}
              poster={playback.poster}
              controls
              autoPlay
              playsInline
              className="work-modal-video"
            />
          ) : (
            <div className="work-modal-poster-wrap">
              <img src={playback.poster} alt={`${item.title} preview`} className="work-modal-poster" />
              <div className="work-modal-pending-pill">
                <span className="work-modal-pending-dot" aria-hidden="true" />
                <span>
                  Cloudflare video slot ready — connect Stream UID, R2 URL, or Admin API to stream
                </span>
              </div>
            </div>
          )}
        </div>

        <div className="work-modal-details">
          <div className="work-modal-copy">
            <h3 id="work-modal-title" className="work-modal-title">
              {item.title}
            </h3>
            <p className="work-modal-summary">{item.summary}</p>
          </div>

          <div className="work-modal-meta">
            <div className="work-modal-meta-row">
              <span className="work-modal-meta-label">Runtime</span>
              <span className="work-modal-meta-val">{formatTimecode(item.durationSeconds)}</span>
            </div>
            <div className="work-modal-meta-row">
              <span className="work-modal-meta-label">Tools</span>
              <div className="work-modal-tags">
                {item.software.map((tool) => (
                  <span key={tool} className="work-modal-tag">
                    {tool}
                  </span>
                ))}
              </div>
            </div>
            <div className="work-modal-meta-row">
              <span className="work-modal-meta-label">Focus</span>
              <div className="work-modal-tags">
                {item.deliverables.map((tag) => (
                  <span key={tag} className="work-modal-tag work-modal-tag--soft">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="work-modal-actions">
            <button
              type="button"
              className="work-modal-cta"
              onClick={() => {
                onClose()
                onContactClick()
              }}
            >
              <span>Request a similar edit</span>
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  )
}
