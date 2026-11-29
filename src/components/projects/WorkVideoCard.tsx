import React, { useEffect, useMemo, useRef, useState } from 'react'
import { motion } from 'motion/react'
import { formatTimecode, resolveCloudflarePlayback } from '../../lib/cloudflareMedia'
import type { EditingWorkItem, WorkCategory } from '../../types/video'

interface WorkVideoCardProps {
  item: EditingWorkItem
  activeId: string | null
  onActivateInline: (id: string | null) => void
  onOpenTheater: (item: EditingWorkItem) => void
  reducedMotion: boolean
}

function CategoryBadgeIcon({ category }: { category: WorkCategory }) {
  switch (category) {
    case 'motion-graphics':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M4 8.2 19.2 4.8c.7-.15 1.4.28 1.55.98l.45 2.12L4.7 11.6l-.7-2.2a1 1 0 0 1 0-1.2Z"
            fill="#818CF8"
          />
          <path d="M8.5 7.2 10.3 10.4M13.4 6.1 15.2 9.3" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" opacity="0.9" />
          <rect x="3.5" y="10.8" width="17" height="9.4" rx="2.4" fill="url(#work-badge-motion)" />
          <path d="M10.4 13.4 14.8 15.5 10.4 17.6v-4.2Z" fill="#fff" />
          <defs>
            <linearGradient id="work-badge-motion" x1="3.5" y1="10.8" x2="20.5" y2="20.2" gradientUnits="userSpaceOnUse">
              <stop stopColor="#818CF8" />
              <stop offset="1" stopColor="#4F46E5" />
            </linearGradient>
          </defs>
        </svg>
      )

    case 'reels':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3.5" y="5" width="17" height="14" rx="3" fill="url(#work-badge-reels)" />
          <path
            d="M7.2 5v14M16.8 5v14M3.5 9.5h3.7M3.5 14.5h3.7M16.8 9.5h3.7M16.8 14.5h3.7"
            stroke="#E0F2FE"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <defs>
            <linearGradient id="work-badge-reels" x1="3.5" y1="5" x2="20.5" y2="19" gradientUnits="userSpaceOnUse">
              <stop stopColor="#38BDF8" />
              <stop offset="1" stopColor="#0284C7" />
            </linearGradient>
          </defs>
        </svg>
      )

    case 'talking-head':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3" y="6.8" width="12.6" height="10.4" rx="2.6" fill="url(#work-badge-talking)" />
          <path
            d="m15.6 10.1 4.4-2.6c.65-.38 1.5.08 1.5.84v7.32c0 .76-.85 1.22-1.5.84l-4.4-2.6v-3.8Z"
            fill="#A855F7"
          />
          <circle cx="7.2" cy="10.4" r="1.1" fill="#fff" opacity="0.9" />
          <defs>
            <linearGradient id="work-badge-talking" x1="3" y1="6.8" x2="15.6" y2="17.2" gradientUnits="userSpaceOnUse">
              <stop stopColor="#C084FC" />
              <stop offset="1" stopColor="#7C3AED" />
            </linearGradient>
          </defs>
        </svg>
      )
  }
}

export function WorkVideoCard({
  item,
  activeId,
  onActivateInline,
  onOpenTheater,
  reducedMotion,
}: WorkVideoCardProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(item.durationSeconds)
  const [previewProgress, setPreviewProgress] = useState(0)

  const playback = useMemo(
    () => resolveCloudflarePlayback(item.media, item.aspectRatio),
    [item.media, item.aspectRatio],
  )
  const isCardActive = activeId === item.id
  const isInlineIframeActive =
    isCardActive && (playback.kind === 'youtube-iframe' || playback.kind === 'stream-iframe')
  const isInlineVideoActive = isCardActive && playback.kind === 'html5-video'
  const isPendingPlaying = isCardActive && playback.kind === 'pending' && isPlaying
  const isPortrait = playback.orientation === 'portrait'

  // Pause video cleanly when another card becomes active
  useEffect(() => {
    if (!isCardActive) {
      if (videoRef.current && !videoRef.current.paused) {
        videoRef.current.pause()
      }
      setIsPlaying(false)
    }
  }, [isCardActive])

  // Simulated inline scrubber preview until a YouTube/Cloudflare video link is supplied
  useEffect(() => {
    if (!isPendingPlaying) return
    const total = Math.max(1, duration || item.durationSeconds)
    const tick = window.setInterval(() => {
      setPreviewProgress((prev) => {
        const next = prev + (0.25 / total) * 100
        if (next >= 100) {
          setIsPlaying(false)
          return 0
        }
        return next
      })
    }, 250)
    return () => window.clearInterval(tick)
  }, [isPendingPlaying, duration, item.durationSeconds])

  const progressPct =
    playback.kind === 'html5-video' && duration > 0
      ? Math.min(100, Math.max(0, (currentTime / duration) * 100))
      : previewProgress

  const displayTime =
    isInlineVideoActive && currentTime > 0
      ? formatTimecode(currentTime)
      : isPendingPlaying
        ? formatTimecode((previewProgress / 100) * (duration || item.durationSeconds))
        : formatTimecode(duration || item.durationSeconds)

  function handlePlayToggle() {
    if (playback.kind === 'pending') {
      if (isCardActive && isPlaying) {
        setIsPlaying(false)
        onActivateInline(null)
      } else {
        onActivateInline(item.id)
        setIsPlaying(true)
      }
      return
    }

    if (playback.kind === 'youtube-iframe' || playback.kind === 'stream-iframe') {
      onActivateInline(isInlineIframeActive ? null : item.id)
      setIsPlaying(!isInlineIframeActive)
      return
    }

    if (playback.kind === 'html5-video') {
      onActivateInline(item.id)
      requestAnimationFrame(() => {
        const video = videoRef.current
        if (!video) return
        if (video.paused) {
          void video.play()
          setIsPlaying(true)
        } else {
          video.pause()
          setIsPlaying(false)
        }
      })
    }
  }

  function handleSeek(e: React.ChangeEvent<HTMLInputElement>) {
    const pct = Number(e.target.value)
    if (playback.kind === 'html5-video' && videoRef.current && duration > 0) {
      const nextTime = (pct / 100) * duration
      videoRef.current.currentTime = nextTime
      setCurrentTime(nextTime)
      return
    }
    setPreviewProgress(pct)
  }

  function handleToggleMute() {
    const nextMuted = !isMuted
    setIsMuted(nextMuted)
    if (videoRef.current) {
      videoRef.current.muted = nextMuted
    }
  }

  const showCenterPlay =
    !isInlineIframeActive && !(isInlineVideoActive && isPlaying) && !isPendingPlaying

  return (
    <motion.article
      layout={!reducedMotion}
      initial={reducedMotion ? false : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reducedMotion ? undefined : { opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className={`work-card work-card--${item.accent}`}
    >
      <div className={`work-card-media${isInlineIframeActive && isPortrait ? ' is-portrait-backdrop' : ''}`}>
        {isInlineIframeActive && playback.embedUrl ? (
          <div className={isPortrait ? 'work-card-portrait-stage' : 'work-card-landscape-stage'}>
            <iframe
              src={playback.embedUrl}
              title={item.title}
              className="work-card-iframe"
              allow="accelerometer; gyroscope; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        ) : isInlineVideoActive && playback.src ? (
          <video
            ref={videoRef}
            src={playback.src}
            poster={playback.poster}
            muted={isMuted}
            playsInline
            preload="metadata"
            className={`work-card-video${isPortrait ? ' is-portrait-video' : ''}`}
            onLoadedMetadata={(e) => {
              const d = e.currentTarget.duration
              if (Number.isFinite(d) && d > 0) setDuration(d)
            }}
            onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
            onEnded={() => setIsPlaying(false)}
            onClick={handlePlayToggle}
          />
        ) : (
          <img
            src={playback.poster}
            alt={`${item.title} preview frame`}
            className={`work-card-poster${isPendingPlaying ? ' is-playing-preview' : ''}`}
            loading="lazy"
            decoding="async"
            onClick={handlePlayToggle}
          />
        )}

        {isInlineIframeActive && (
          <div className="work-iframe-actions">
            {playback.watchUrl && (
              <a
                href={playback.watchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="work-iframe-action-btn"
                title="Open in YouTube"
              >
                <span>YouTube</span>
                <svg viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4 10 10 4M5.2 4H10v4.8" />
                </svg>
              </a>
            )}
            <button
              type="button"
              className="work-iframe-action-btn"
              aria-label={`Open ${item.title} fullscreen view`}
              onClick={() => {
                onActivateInline(null)
                onOpenTheater(item)
              }}
            >
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M2.5 6V3.2A.7.7 0 0 1 3.2 2.5H6M10 2.5h2.8a.7.7 0 0 1 .7.7V6M13.5 10v2.8a.7.7 0 0 1-.7.7H10M6 13.5H3.2a.7.7 0 0 1-.7-.7V10" />
              </svg>
            </button>
          </div>
        )}

        {isPendingPlaying && (
          <div className="work-inline-ready-pill" aria-live="polite">
            <span className="work-inline-ready-dot" aria-hidden="true" />
            <span>
              {isPortrait
                ? 'Portrait (9:16) ready · add YouTube link'
                : 'Inline ready · add YouTube link'}
            </span>
          </div>
        )}

        {showCenterPlay && (
          <button
            type="button"
            className="work-play-btn"
            aria-label={`Play ${item.title}`}
            onClick={handlePlayToggle}
          >
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M8.5 6.4c0-.76.82-1.23 1.48-.85l9.1 5.26a.98.98 0 0 1 0 1.7l-9.1 5.26a.98.98 0 0 1-1.48-.85V6.4Z"
                fill="currentColor"
              />
            </svg>
          </button>
        )}

        {!isInlineIframeActive && (
          <div className="work-controls-bar">
            <button
              type="button"
              className="work-ctrl-btn"
              aria-label={
                isPlaying ? `Pause ${item.title}` : `Play ${item.title}`
              }
              onClick={handlePlayToggle}
            >
              {isPlaying ? (
                <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                  <rect x="3.5" y="2.5" width="3" height="11" rx="1" />
                  <rect x="9.5" y="2.5" width="3" height="11" rx="1" />
                </svg>
              ) : (
                <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                  <path d="M4.2 3.1a.6.6 0 0 1 .9-.52l7.9 4.55a.6.6 0 0 1 0 1.04L5.1 12.72a.6.6 0 0 1-.9-.52V3.1Z" />
                </svg>
              )}
            </button>

            <div className="work-scrubber-wrap">
              <input
                type="range"
                min={0}
                max={100}
                step={0.5}
                value={progressPct}
                onChange={handleSeek}
                aria-label={`Seek ${item.title}`}
                className="work-scrubber"
                style={{ '--seek-pct': `${progressPct}%` } as React.CSSProperties}
              />
            </div>

            <span className="work-timecode">{displayTime}</span>

            <button
              type="button"
              className="work-ctrl-btn"
              aria-label={isMuted ? 'Unmute video' : 'Mute video'}
              onClick={handleToggleMute}
            >
              {isMuted ? (
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M2.5 6h2.7L8.8 3.2v9.6L5.2 10H2.5V6Z" fill="currentColor" stroke="none" />
                  <path d="m11.5 6 3 4m0-4-3 4" />
                </svg>
              ) : (
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M2.5 6h2.7L8.8 3.2v9.6L5.2 10H2.5V6Z" fill="currentColor" stroke="none" />
                  <path d="M11.3 5.5a3.5 3.5 0 0 1 0 5M13.1 3.9a5.8 5.8 0 0 1 0 8.2" />
                </svg>
              )}
            </button>

            <button
              type="button"
              className="work-ctrl-btn"
              aria-label={`Open ${item.title} fullscreen view`}
              onClick={() => onOpenTheater(item)}
            >
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M2.5 6V3.2A.7.7 0 0 1 3.2 2.5H6M10 2.5h2.8a.7.7 0 0 1 .7.7V6M13.5 10v2.8a.7.7 0 0 1-.7.7H10M6 13.5H3.2a.7.7 0 0 1-.7-.7V10" />
              </svg>
            </button>
          </div>
        )}
      </div>

      <div className="work-card-footer">
        <span className={`work-card-badge work-card-badge--${item.accent}`} aria-hidden="true">
          <CategoryBadgeIcon category={item.category} />
        </span>

        <h3 className="work-card-title">{item.title}</h3>

        {playback.watchUrl && (
          <a
            href={playback.watchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="work-card-yt-link"
            aria-label={`Watch ${item.title} on YouTube`}
            title="Watch on YouTube"
          >
            <svg viewBox="0 0 20 14" fill="none" aria-hidden="true">
              <rect width="20" height="14" rx="4" fill="#FF0033" />
              <path d="M8.1 4.2 13.2 7l-5.1 2.8V4.2Z" fill="#fff" />
            </svg>
          </a>
        )}

        <button
          type="button"
          className="work-card-more"
          aria-label={`View breakdown and stream details for ${item.title}`}
          onClick={() => onOpenTheater(item)}
        >
          <span aria-hidden="true">•••</span>
        </button>
      </div>
    </motion.article>
  )
}
