import type { CloudflareMediaSource } from '../types/video'

export interface CloudflareEnvConfig {
  streamDomain: string
  r2PublicUrl: string
  catalogUrl: string
  channelUrl: string
}

export interface ResolvedPlayback {
  kind: 'stream-iframe' | 'html5-video' | 'pending'
  src?: string
  embedUrl?: string
  poster: string
  providerLabel: string
  isPlayable: boolean
}

function trimTrailingSlash(value: string): string {
  return value.replace(/\/+$/, '')
}

function normalizeHost(value: string): string {
  return trimTrailingSlash(value.replace(/^https?:\/\//i, ''))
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
 * Resolves a portfolio video item into either a live Cloudflare Stream iframe,
 * a direct Cloudflare R2 CDN video URL, or an interactive poster/pending state.
 */
export function resolveCloudflarePlayback(source: CloudflareMediaSource): ResolvedPlayback {
  const env = getCloudflareEnvConfig()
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
      providerLabel: 'External CDN Video',
      isPlayable: true,
    }
  }

  return {
    kind: 'pending',
    poster: source.posterUrl,
    providerLabel: 'Cloudflare Ready · Upload Pending',
    isPlayable: false,
  }
}

export function formatTimecode(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds))
  const mins = Math.floor(safe / 60)
  const secs = safe % 60
  return `${mins}:${secs.toString().padStart(2, '0')}`
}
