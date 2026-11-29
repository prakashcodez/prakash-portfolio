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
    () => (item ? resolveCloudflarePlayback(item.media, item.aspectRatio) : null),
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

  const isPortrait = playback.orientation === 'portrait'

  return createPortal(
    <div
      className="work-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="work-modal-title"
      onClick={onClose}
    >
      <div
        className={`work-modal-shell${isPortrait ? ' work-modal-shell--portrait' : ''}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="work-modal-topbar">
          <div className="work-modal-badges">
            <span className="work-modal-category">{item.categoryLabel}</span>
            <span className="work-modal-provider">{playback.providerLabel}</span>
            <span className="work-modal-orientation">
              {isPortrait ? '9:16 Portrait' : '16:9 Landscape'}
            </span>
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

        <div className={`work-modal-body${isPortrait ? ' work-modal-body--portrait' : ''}`}>
          <div className={`work-modal-stage${isPortrait ? ' work-modal-stage--portrait' : ''}`}>
            {playback.kind === 'youtube-iframe' && playback.embedUrl ? (
              <iframe
                src={playback.embedUrl}
                title={item.title}
                className="work-modal-iframe"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            ) : playback.kind === 'stream-iframe' && playback.embedUrl ? (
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
                    {isPortrait
                      ? '9:16 portrait slot ready — paste YouTube Shorts or video link to stream'
                      : '16:9 landscape slot ready — paste YouTube or Cloudflare link to stream'}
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
              {playback.watchUrl && (
                <a
                  href={playback.watchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="work-modal-yt-btn"
                >
                  <svg viewBox="0 0 20 14" fill="none" aria-hidden="true">
                    <rect width="20" height="14" rx="4" fill="#FF0033" />
                    <path d="M8.1 4.2 13.2 7l-5.1 2.8V4.2Z" fill="#fff" />
                  </svg>
                  <span>Watch on YouTube</span>
                  <svg className="work-modal-yt-arrow" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M4 10 10 4M5.2 4H10v4.8" />
                  </svg>
                </a>
              )}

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
      </div>
    </div>,
    document.body,
  )
}
