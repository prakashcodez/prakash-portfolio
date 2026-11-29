import type { CloudflareMediaSource, VideoOrientation } from '../types/video'

export interface CloudflareEnvConfig {
  streamDomain: string
  r2PublicUrl: string
  catalogUrl: string
  channelUrl: string
}

export interface ParsedYouTubeVideo {
  videoId: string
  isShort: boolean
  watchUrl: string
  embedUrl: string
  thumbnailUrl: string
}

export interface ResolvedPlayback {
  kind: 'youtube-iframe' | 'stream-iframe' | 'html5-video' | 'pending'
  src?: string
  embedUrl?: string
  watchUrl?: string
  poster: string
  orientation: VideoOrientation
  providerLabel: string
  isPlayable: boolean
}

function trimTrailingSlash(value: string): string {
  return value.replace(/\/+$/, '')
}

function normalizeHost(value: string): string {
  return trimTrailingSlash(value.replace(/^https?:\/\//i, ''))
}

/**
 * Extracts YouTube video ID and Shorts/orientation metadata from watch,
 * share (`youtu.be`), `/shorts/`, `/embed/`, or raw ID strings.
 */
export function parseYouTubeUrl(rawUrl: string): ParsedYouTubeVideo | null {
  const value = rawUrl.trim()
  if (!value) return null

  const idPattern = /^[a-zA-Z0-9_-]{11}$/
  let videoId = ''
  let isShort = false

  if (idPattern.test(value)) {
    videoId = value
  } else {
    try {
      const url = new URL(/^https?:\/\//i.test(value) ? value : `https://${value}`)
      const host = url.hostname.replace(/^www\./i, '').toLowerCase()

      if (host === 'youtu.be') {
        videoId = url.pathname.split('/').filter(Boolean)[0] ?? ''
      } else if (host.endsWith('youtube.com') || host.endsWith('youtube-nocookie.com')) {
        const parts = url.pathname.split('/').filter(Boolean)
        if (parts[0] === 'shorts' && parts[1]) {
          videoId = parts[1]
          isShort = true
        } else if ((parts[0] === 'embed' || parts[0] === 'live') && parts[1]) {
          videoId = parts[1]
        } else {
          videoId = url.searchParams.get('v') ?? ''
        }
      }
    } catch {
      return null
    }
  }

  if (!idPattern.test(videoId)) return null

  const embedParams = new URLSearchParams({
    autoplay: '1',
    rel: '0',
    modestbranding: '1',
    playsinline: '1',
  })

  return {
    videoId,
    isShort,
    watchUrl: isShort
      ? `https://www.youtube.com/shorts/${videoId}`
      : `https://www.youtube.com/watch?v=${videoId}`,
    embedUrl: `https://www.youtube-nocookie.com/embed/${videoId}?${embedParams.toString()}`,
    thumbnailUrl: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
  }
}

export function getCloudflareEnvConfig(): CloudflareEnvConfig {
  return {
    streamDomain: normalizeHost(import.meta.env.VITE_CLOUDFLARE_STREAM_DOMAIN ?? ''),
    r2PublicUrl: trimTrailingSlash(import.meta.env.VITE_CLOUDFLARE_R2_PUBLIC_URL ?? ''),
    catalogUrl: trimTrailingSlash(import.meta.env.VITE_VIDEO_CATALOG_URL ?? ''),
    channelUrl: trimTrailingSlash(import.meta.env.VITE_COSMIC_AE_CHANNEL_URL ?? ''),
  }
}

/**
 * Resolves a portfolio video item into a YouTube embed, Cloudflare Stream iframe,
 * Cloudflare R2 CDN HTML5 video, or an interactive poster/pending preview state,
 * preserving both landscape (16:9) and portrait/Shorts (9:16) orientations.
 */
export function resolveCloudflarePlayback(
  source: CloudflareMediaSource,
  fallbackAspectRatio: '16:9' | '9:16' = '16:9',
): ResolvedPlayback {
  const env = getCloudflareEnvConfig()
  const fallbackOrientation: VideoOrientation =
    source.orientation ?? (fallbackAspectRatio === '9:16' ? 'portrait' : 'landscape')

  if (source.provider === 'youtube' || source.youtubeUrl) {
    const parsed = source.youtubeUrl ? parseYouTubeUrl(source.youtubeUrl) : null
    if (parsed) {
      const orientation: VideoOrientation =
        source.orientation ?? (parsed.isShort ? 'portrait' : fallbackOrientation)
      return {
        kind: 'youtube-iframe',
        embedUrl: parsed.embedUrl,
        watchUrl: parsed.watchUrl,
        poster: source.posterUrl || parsed.thumbnailUrl,
        orientation,
        providerLabel: parsed.isShort ? 'YouTube Shorts' : 'YouTube',
        isPlayable: true,
      }
    }
  }

  const streamHost = normalizeHost(source.customerSubdomain || env.streamDomain)

  if (source.provider === 'stream' && source.streamUid) {
    const uid = encodeURIComponent(source.streamUid.trim())
    const poster =
      source.posterUrl ||
      (streamHost
        ? `https://${streamHost}/${uid}/thumbnails/thumbnail.jpg?time=2s&height=720`
        : '')

    const host = streamHost || 'iframe.videodelivery.net'
    const embedParams = new URLSearchParams({
      autoplay: 'true',
      preload: 'metadata',
      primaryColor: '2563eb',
    })
    if (poster && /^https?:\/\//i.test(poster)) {
      embedParams.set('poster', poster)
    }

    return {
      kind: 'stream-iframe',
      embedUrl: `https://${host}/${uid}/iframe?${embedParams.toString()}`,
      src: streamHost ? `https://${streamHost}/${uid}/manifest/video.m3u8` : undefined,
      poster,
      orientation: fallbackOrientation,
      providerLabel: 'Cloudflare Stream',
      isPlayable: true,
    }
  }

  if (source.provider === 'r2') {
    const direct =
      source.directUrl ||
      (env.r2PublicUrl && source.r2Key
        ? `${env.r2PublicUrl}/${source.r2Key.replace(/^\/+/, '')}`
        : '')

    if (direct) {
      return {
        kind: 'html5-video',
        src: direct,
        poster: source.posterUrl,
        orientation: fallbackOrientation,
        providerLabel: 'Cloudflare R2 CDN',
        isPlayable: true,
      }
    }
  }

  if (source.provider === 'external' && source.directUrl) {
    return {
      kind: 'html5-video',
      src: source.directUrl,
      poster: source.posterUrl,
      orientation: fallbackOrientation,
      providerLabel: 'External CDN Video',
      isPlayable: true,
    }
  }

  return {
    kind: 'pending',
    poster: source.posterUrl,
    orientation: fallbackOrientation,
    providerLabel:
      fallbackOrientation === 'portrait'
        ? 'YouTube / Cloudflare Ready · Portrait'
        : 'YouTube / Cloudflare Ready',
    isPlayable: false,
  }
}

export function formatTimecode(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds))
  const mins = Math.floor(safe / 60)
  const secs = safe % 60
  return `${mins}:${secs.toString().padStart(2, '0')}`
}
